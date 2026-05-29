import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const editsFilePath = path.join(process.cwd(), "data", "profiles", "edits.json");

export async function POST(req: NextRequest) {
  try {
    const { key, value } = await req.json();

    if (!key || typeof value !== "string") {
      return NextResponse.json({ error: "Invalid key or value" }, { status: 400 });
    }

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

    // Ensure texts object exists
    if (!edits.texts) {
      edits.texts = {};
    }

    // Update text value
    (edits.texts as Record<string, string>)[key] = value;

    // Write back to file
    fs.writeFileSync(editsFilePath, JSON.stringify(edits, null, 2), "utf8");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in save-text route:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
