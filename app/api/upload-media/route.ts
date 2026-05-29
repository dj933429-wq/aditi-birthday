import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const editsFilePath = path.join(process.cwd(), "data", "profiles", "edits.json");
const uploadDir = path.join(process.cwd(), "public", "uploads");

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const key = formData.get("key") as string | null;
    const kind = formData.get("kind") as string | null;

    if (!file || !key) {
      return NextResponse.json({ error: "Missing file or key" }, { status: 400 });
    }

    // Clean key for safe filename (e.g. bestie:hero:media -> bestie_hero_media)
    const cleanKey = key.replace(/[^a-zA-Z0-9_-]/g, "_");
    
    // Get file extension
    const ext = path.extname(file.name) || (file.type.includes("video") ? ".mp4" : ".jpg");
    const filename = `${cleanKey}${ext}`;

    // Ensure uploads directory exists
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Convert file to Buffer and write to public/uploads
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const filePath = path.join(uploadDir, filename);
    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/${filename}`;
    const mediaKind = kind || (file.type.startsWith("video/") ? "video" : "image");

    // Read existing edits
    let edits = { texts: {}, media: {} };
    if (fs.existsSync(editsFilePath)) {
      const fileContent = fs.readFileSync(editsFilePath, "utf8");
      try {
        edits = JSON.parse(fileContent);
      } catch (e) {
        console.error("Failed to parse edits.json, resetting database", e);
      }
    }

    // Ensure media object exists
    if (!edits.media) {
      edits.media = {};
    }

    // Update media mapping
    (edits.media as Record<string, any>)[key] = {
      src: publicUrl,
      kind: mediaKind,
      poster: mediaKind === "video" ? publicUrl : undefined // Simplified poster mapping
    };

    // Write back to file
    fs.writeFileSync(editsFilePath, JSON.stringify(edits, null, 2), "utf8");

    return NextResponse.json({ success: true, src: publicUrl, kind: mediaKind });
  } catch (error) {
    console.error("Error in upload-media route:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
export const dynamic = "force-dynamic";
