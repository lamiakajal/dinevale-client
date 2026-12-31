import { NextResponse } from "next/server";

const MAX_SIZE = 2 * 1024 * 1024;

export async function POST(request: Request) {
  const apiKey = process.env.IMGBB_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ message: "Image upload is not configured" }, { status: 500 });
  }

  const form = await request.formData();
  const file = form.get("image");

  if (!(file instanceof File)) {
    return NextResponse.json({ message: "Choose an image to upload" }, { status: 400 });
  }
  if (!file.type.startsWith("image/")) {
    return NextResponse.json({ message: "Only image files are allowed" }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json({ message: "The image must be 2 MB or smaller" }, { status: 400 });
  }

  const body = new FormData();
  body.append("image", file);

  const response = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, { method: "POST", body });
  const result = await response.json().catch(() => null);

  if (!response.ok || !result?.success) {
    return NextResponse.json({ message: "The image could not be uploaded" }, { status: 502 });
  }

  return NextResponse.json({ url: result.data.url as string });
}
