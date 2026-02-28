import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session as any).uid as string;

  const form = await req.formData();
  const file = form.get("file") as File | null;

  if (!file) return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
  if (!file.type.startsWith("image/")) return NextResponse.json({ error: "Only images allowed" }, { status: 400 });

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadsDir = process.env.UPLOADS_DIR || "public/uploads";
  const absDir = path.join(process.cwd(), uploadsDir);
  fs.mkdirSync(absDir, { recursive: true });

  const ext = (file.name.split(".").pop() || "png").toLowerCase();
  const safeExt = ext.match(/^[a-z0-9]+$/) ? ext : "png";
  const filename = `${crypto.randomUUID()}.${safeExt}`;
  const absPath = path.join(absDir, filename);

  fs.writeFileSync(absPath, buffer);

  const publicUrl = `/${uploadsDir.replace(/^public\//, "")}/${filename}`;

  // Save to business record (create business if missing)
  await prisma.business.upsert({
    where: { userId },
    update: { logoUrl: publicUrl },
    create: {
      userId,
      username: `user-${userId.slice(0, 8)}`,
      businessName: "My Business",
      logoUrl: publicUrl
    }
  });

  return NextResponse.json({ url: publicUrl });
}
