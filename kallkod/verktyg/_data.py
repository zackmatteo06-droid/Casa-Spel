"""Läser kalkylatorns data med appens egen kod: modeller, annonsdata, leasing, foton och tabeller.

Appens skript (mallen + data/) körs i Node.js eller macOS inbyggda JavaScript, precis som när sajten byggs.
Används av kontrollera.py och marknad.py.
"""
import json, os, pathlib, shutil, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from sajt import data as D  # noqa: E402
import sammanfoga  # noqa: E402

UT = r"""
function __x(){
 var I={years:5,mil:1250,pr:{B:FUEL_SNAPSHOT.pB,D:FUEL_SNAPSHOT.pD,E:FUEL_SNAPSHOT.pE},type:"Alla",cond:"alla",minYear:OLDEST,minGrade:"E",lux:1,sport:1,maxP:0,maxM:0};
 var rows=[],err=[];
 MODELS.forEach(function(m){
  try{
   S.userMotor.add(m.id);
   allYears(m).forEach(function(y){
    m.g[0].o.forEach(function(o,ei){
     if(!availIn(o,y))return;
     var sel=m.g.map(function(){return 0});sel[0]=ei;
     var s=build(m,sel,y,true),k=costs(s,I.years,I.mil,I.pr);
     rows.push([m.id,y,o.n,s.used?1:0,s.p,s.pNew,Math.round(k.month),Math.round(k.dep/k.mo),Math.round(k.resid),Math.round(s.tax3),Math.round(s.tax),s.mil]);
    });
   });
   S.userMotor.delete(m.id);
  }catch(e){err.push(m.id+": "+e)}
 });
 return JSON.stringify({now:NOW,adYear:AD_YEAR,oldest:OLDEST,models:MODELS,mkt:MKT,lease:LEASE,photo:PHOTO,milAge:MIL_AGE,mktDef:MKT_DEF,
  brandRep:Object.keys(BRAND_REP),brandLux:Object.keys(BRAND_LUX),warMil:Object.keys(WAR_MIL),rows:rows,err:err});
}
"""


def _runner():
    if shutil.which("node"):
        return ["node"]
    lokal = pathlib.Path.home() / ".local/node/bin/node"
    if lokal.exists():
        return [str(lokal)]
    if shutil.which("osascript"):
        return ["osascript", "-l", "JavaScript"]
    raise SystemExit("varken Node.js eller osascript (macOS) finns")


def ladda():
    """Appens data som dict. Modellerna har kvar verktygens fält (skv, au)."""
    html = sammanfoga.text(med_kallor=True)
    runner = _runner()
    js = D.STUB + "var __OUT=(function(){\n" + D.main_script(html) + "\n;return __x();\n" + UT + "})();\n" + (
        "__OUT;" if runner[0] == "osascript" else "console.log(__OUT);")
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as f:
        f.write(js)
    try:
        r = subprocess.run(runner + [f.name], capture_output=True, text=True, timeout=600)
    finally:
        pathlib.Path(f.name).unlink(missing_ok=True)
    if r.returncode != 0 or not r.stdout.strip().startswith("{"):
        raise SystemExit("datafilerna gick inte att läsa (syntaxfel i data/ eller mallen?):\n" + (r.stderr or r.stdout)[:1500])
    return json.loads(r.stdout)


def markesfil(model_id):
    """Märkesfilens namn (utan .js) för en modell, t.ex. 'bmw'."""
    import re
    for f in sorted((ROOT / "data" / "modeller").glob("*.js")):
        if re.search(r'\{id:"' + re.escape(model_id) + '"', f.read_text(encoding="utf-8")):
            return f.stem
    raise SystemExit(f"modellen {model_id} finns inte i data/modeller/")
