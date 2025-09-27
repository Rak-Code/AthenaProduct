import { NextRequest, NextResponse } from "next/server";
import cloudinary from "cloudinary";
import { getFirestore } from "@/lib/firebase/admin-init";

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// This endpoint expects a POST with { publicId, docId }
export async function POST(req: NextRequest) {
  try {
    const { publicId, docId } = await req.json();
    
    if (!publicId) {
      console.error("Delete image failed: publicId is required");
      return NextResponse.json({ success: false, message: "publicId is required" }, { status: 400 });
    }
    if (!docId) {
      console.error("Delete image failed: docId is required");
      return NextResponse.json({ success: false, message: "docId is required" }, { status: 400 });
    }

    console.log(`Attempting to delete image with publicId: ${publicId}, docId: ${docId}`);

    // Delete from Cloudinary
    const result = await cloudinary.v2.uploader.destroy(publicId);
    console.log(`Cloudinary delete result: ${result.result}`);
    
    if (result.result !== "ok" && result.result !== "not found") {
      console.error(`Cloudinary delete failed: ${result.result}`);
      return NextResponse.json({ success: false, message: result.result || "Cloudinary delete failed" }, { status: 500 });
    }

    // Delete from Firestore
    const firestore = getFirestore();
    await firestore.collection("products-images").doc(docId).delete();
    console.log(`Successfully deleted document from Firestore: ${docId}`);

    return NextResponse.json({ success: true, message: "Image deleted successfully" });
  } catch (err: any) {
    console.error("Delete image error:", err);
    console.error("Error stack:", err.stack);
    return NextResponse.json({ success: false, message: err.message || String(err) }, { status: 500 });
  }
}
