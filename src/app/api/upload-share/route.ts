import { put } from "@vercel/blob";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return NextResponse.json(
        { error: "Missing file in form data" },
        { status: 400 }
      );
    }

    if (file.type !== "image/png") {
      return NextResponse.json(
        { error: "Only PNG files are allowed" },
        { status: 400 }
      );
    }

    if (file.size > 8 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File is too large (max 8MB)" },
        { status: 400 }
      );
    }

    const blob = await put(`shares/${crypto.randomUUID()}.png`, file, {
      access: "public",
      addRandomSuffix: false,
    });

    return NextResponse.json({ url: blob.url });
  } catch (error) {
    console.error("Upload failed:", error);
    return NextResponse.json(
      { error: "Failed to upload image. Please try again." },
      { status: 500 }
    );
  }
}

// NOTE: This route requires a BLOB_READ_WRITE_TOKEN env var configured in the Vercel
// project settings. It is created automatically when a Blob store is attached to the project.
// Run `vercel blob store add` or attach via the Vercel dashboard before this route works in
// production. Locally, run `vercel env pull` to get the token.
