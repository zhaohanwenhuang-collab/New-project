import { getCloudflareContext } from "@opennextjs/cloudflare";
import { NextResponse } from "next/server";
import { auth } from "@/auth";

const allowedTypes = ["image/jpeg", "image/png", "image/webp", "video/mp4"];

function getExtension(file: File) {
  const fromName = file.name.match(/\.[a-z0-9]+$/i)?.[0];
  if (fromName) return fromName.toLowerCase();
  if (file.type === "video/mp4") return ".mp4";
  if (file.type === "image/png") return ".png";
  if (file.type === "image/webp") return ".webp";
  return ".jpg";
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file" }, { status: 400 });
  }

  if (!allowedTypes.includes(file.type)) {
    return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
  }

  const { env } = getCloudflareContext();
  const bucket = (env as CloudflareEnv).UPLOADS;

  if (!bucket) {
    return NextResponse.json({ error: "R2 bucket binding UPLOADS is not configured" }, { status: 500 });
  }

  const key = `uploads/${Date.now()}-${crypto.randomUUID()}${getExtension(file)}`;
  await bucket.put(key, await file.arrayBuffer(), {
    httpMetadata: {
      contentType: file.type
    }
  });

  const publicBaseUrl = (env as CloudflareEnv).R2_PUBLIC_URL || process.env.R2_PUBLIC_URL;
  const url = publicBaseUrl ? `${publicBaseUrl.replace(/\/$/, "")}/${key}` : `/${key}`;

  return NextResponse.json({ url });
}
