"""Ögonblicksbild av kalkylen: räknar varje modell, årsmodell och motor med appens egen kod och sparar siffrorna.

Används för att se exakt vad en ändring gör med siffrorna:

    python3 verktyg/ogonblicksbild.py fore.json          # före ändringen
    python3 verktyg/ogonblicksbild.py efter.json         # efter ändringen
    python3 verktyg/ogonblicksbild.py --jamfor fore.json efter.json

Standardfallet är detsamma som på modellsidorna: 5 års ägande, 1 250 mil per år, dagens bränslepriser.
"""
import json, pathlib, shutil, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from sajt import data as D  # noqa: E402
import sammanfoga  # noqa: E402

SNAP = r"""
function __snap(){
 var I={years:5,mil:1250,pr:{B:FUEL_SNAPSHOT.pB,D:FUEL_SNAPSHOT.pD,E:FUEL_SNAPSHOT.pE},type:"Alla",cond:"alla",minYear:OLDEST,minGrade:"E",lux:1,sport:1,maxP:0,maxM:0};
 var out={now:NOW,rows:{}},r2=function(x){return Math.round(x*100)/100};
 MODELS.forEach(function(m){
  S.userMotor.add(m.id);
  allYears(m).forEach(function(y){
   m.g[0].o.forEach(function(o,ei){
    if(!availIn(o,y))return;
    var sel=m.g.map(function(){return 0});sel[0]=ei;
    var s=build(m,sel,y,true),k=costs(s,I.years,I.mil,I.pr),g=gradeOf(s,k,I);
    out.rows[m.id+"|"+y+"|"+o.n]={p:s.p,pNew:s.pNew,mil:s.mil,month:r2(k.month),dep:r2(k.dep/k.mo),fuel:r2(k.fuel/k.mo),svc:r2(k.svc/k.mo),
      ins:r2(k.ins/k.mo),tax:r2(k.tax/k.mo),resid:Math.round(k.resid),grade:g.letter,score:g.score,co2:r2(s.co2),cr:r2(s.cr),er:r2(s.er),r:s.r||0};
   });
  });
  S.userMotor.delete(m.id);
  var lc=leaseCmp(m,I.mil,I.pr,LEASE_RATE);
  if(lc)out.rows[m.id+"|lease"]={buy:r2(lc.buy.month),lease:r2(lc.lease.month),resid:Math.round(lc.resid)};
 });
 return JSON.stringify(out);
}
"""


def snapshot():
    html = sammanfoga.skriv()
    runner = ["node"] if shutil.which("node") else ["osascript", "-l", "JavaScript"]
    js = D.STUB + "var __OUT=(function(){\n" + D.main_script(html) + "\n;return __snap();\n" + SNAP + "})();\n" + (
        "console.log(__OUT);" if runner[0] == "node" else "__OUT;")
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as f:
        f.write(js)
    try:
        r = subprocess.run(runner + [f.name], capture_output=True, text=True, timeout=600)
    finally:
        pathlib.Path(f.name).unlink(missing_ok=True)
    if r.returncode != 0 or not r.stdout.strip().startswith("{"):
        raise SystemExit("kalkylen gick inte att köra: " + (r.stderr or r.stdout)[:800])
    return json.loads(r.stdout)


def compare(a, b, tol=0.005):
    A, B = a["rows"], b["rows"]
    gone, new = sorted(set(A) - set(B)), sorted(set(B) - set(A))
    diff = []
    for k in sorted(set(A) & set(B)):
        for f in A[k]:
            x, y = A[k][f], B[k].get(f)
            if x != y and not (isinstance(x, (int, float)) and isinstance(y, (int, float)) and abs(x - y) <= tol):
                diff.append((k, f, x, y))
    print(f"rader före {len(A)}, efter {len(B)}: {len(gone)} borttagna, {len(new)} nya, {len(diff)} ändrade värden i {len(set(d[0] for d in diff))} rader")
    for k in gone[:15]:
        print("  borttagen:", k)
    for k in new[:15]:
        print("  ny:", k)
    by = {}
    for k, f, x, y in diff:
        by.setdefault(f, []).append((k, x, y))
    for f, rows in sorted(by.items(), key=lambda kv: -len(kv[1])):
        num = [(k, x, y) for k, x, y in rows if isinstance(x, (int, float)) and isinstance(y, (int, float))]
        if num:
            d = sorted(y - x for _, x, y in num)
            print(f"  {f}: {len(rows)} ändrade, median {d[len(d)//2]:+.2f}, min {d[0]:+.2f}, max {d[-1]:+.2f}")
            for k, x, y in sorted(num, key=lambda r: -abs(r[2] - r[1]))[:4]:
                print(f"      {k}: {x} → {y}")
        else:
            print(f"  {f}: {len(rows)} ändrade, t.ex. {rows[0]}")
    return not (gone or new or diff)


if __name__ == "__main__":
    if len(sys.argv) >= 4 and sys.argv[1] == "--jamfor":
        same = compare(json.loads(pathlib.Path(sys.argv[2]).read_text()), json.loads(pathlib.Path(sys.argv[3]).read_text()))
        print("identiska" if same else "skiljer sig")
    else:
        snap = snapshot()
        out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "ogonblicksbild.json")
        out.write_text(json.dumps(snap, ensure_ascii=False, sort_keys=True), encoding="utf-8")
        print(f"{len(snap['rows'])} rader → {out}")
