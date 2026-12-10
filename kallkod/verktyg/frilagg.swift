// Friläggning av bilfoton med macOS inbyggda Vision (macOS 14+), utan nedladdade modeller.
// Användning: swift frilagg.swift in.jpg ut.png
// Skriver en PNG med bara motivet (bilen) och genomskinlig bakgrund. Markskuggor och omgivning försvinner.
import Foundation
import Vision
import CoreImage
import CoreImage.CIFilterBuiltins

let args = CommandLine.arguments
guard args.count == 3 else { print("usage: frilagg in out.png"); exit(2) }
let url = URL(fileURLWithPath: args[1])
guard let img = CIImage(contentsOf: url, options: [.applyOrientationProperty: true]) else { print("cannot read"); exit(1) }
let req = VNGenerateForegroundInstanceMaskRequest()
let h = VNImageRequestHandler(ciImage: img)
do { try h.perform([req]) } catch { print("vision error \(error)"); exit(1) }
guard let r = req.results?.first, !r.allInstances.isEmpty else { print("no subject"); exit(3) }
// Välj den största instansen (bilen i förgrunden).
var best = r.allInstances.first!
var bestArea = -1
for i in r.allInstances {
    if let m = try? r.generateScaledMaskForImage(forInstances: [i], from: h) {
        let w = CVPixelBufferGetWidth(m), hh = CVPixelBufferGetHeight(m)
        CVPixelBufferLockBaseAddress(m, .readOnly)
        let base = CVPixelBufferGetBaseAddress(m)!.assumingMemoryBound(to: Float32.self)
        let stride = CVPixelBufferGetBytesPerRow(m) / 4
        var n = 0
        for y in Swift.stride(from: 0, to: hh, by: 4) { for x in Swift.stride(from: 0, to: w, by: 4) { if base[y * stride + x] > 0.5 { n += 1 } } }
        CVPixelBufferUnlockBaseAddress(m, .readOnly)
        if n > bestArea { bestArea = n; best = i }
    }
}
let mask = try! r.generateScaledMaskForImage(forInstances: [best], from: h)
let maskImg = CIImage(cvPixelBuffer: mask)
let blend = CIFilter.blendWithMask()
blend.inputImage = img
blend.backgroundImage = CIImage.empty()
blend.maskImage = maskImg
let ctx = CIContext()
let out = blend.outputImage!.cropped(to: img.extent)
try! ctx.writePNGRepresentation(of: out, to: URL(fileURLWithPath: args[2]), format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
print("ok \(r.allInstances.count)")
