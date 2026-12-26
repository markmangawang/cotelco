// Cuts the main subject out of a picture (macOS 14 or later): swift lift.swift in.png out.png
import CoreImage
import Foundation
import Vision

let files = CommandLine.arguments
let picture = CIImage(contentsOf: URL(fileURLWithPath: files[1]))!
let handler = VNImageRequestHandler(ciImage: picture)
let request = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([request])
guard let subject = request.results?.first else {
	fputs("No subject found in the picture.\n", stderr)
	exit(1)
}
let cut = try subject.generateMaskedImage(ofInstances: subject.allInstances, from: handler, croppedToInstancesExtent: false)
try CIContext().writePNGRepresentation(
	of: CIImage(cvPixelBuffer: cut), to: URL(fileURLWithPath: files[2]), format: .RGBA8,
	colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
