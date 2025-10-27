import {
  PutObjectCommand,
  PutObjectCommandInput,
  S3Client,
} from "@aws-sdk/client-s3";
import { NextRequest, NextResponse } from "next/server";

const region = "sgp1";
const endpoint = `https://${region}.digitaloceanspaces.com`;

const s3 = new S3Client({
  endpoint,
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID as string,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY as string,
  },
});

export const config = {
  api: {
    bodyParser: false,
  },
};

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png"];
const ALLOWED_VIDEO_TYPES = ["video/mp4"];
const MAX_IMAGE_SIZE = 15 * 1024 * 1024; // 15MB
const MAX_VIDEO_SIZE = 20 * 1024 * 1024; // 20MB

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const category = formData.get("category") as string;

    if (!file) {
      return NextResponse.json(
        { message: "No file provided" },
        { status: 400 }
      );
    }

    if (!(file instanceof File)) {
      return NextResponse.json(
        { message: "Invalid file format" },
        { status: 400 }
      );
    }

    // File type validation
    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");

    if (!isImage && !isVideo) {
      return NextResponse.json(
        { message: "Only image and video files are allowed" },
        { status: 400 }
      );
    }

    // Specific format validation
    if (isImage && !ALLOWED_IMAGE_TYPES.includes(file.type)) {
      return NextResponse.json(
        { message: "Image must be JPEG, JPG, or PNG format" },
        { status: 400 }
      );
    }

    if (isVideo && !ALLOWED_VIDEO_TYPES.includes(file.type)) {
      return NextResponse.json(
        { message: "Video must be MP4 format" },
        { status: 400 }
      );
    }

    // File size validation
    if (isImage && file.size > MAX_IMAGE_SIZE) {
      return NextResponse.json(
        {
          message: `Image too large. Maximum size is ${
            MAX_IMAGE_SIZE / 1024 / 1024
          }MB`,
        },
        { status: 400 }
      );
    }

    if (isVideo && file.size > MAX_VIDEO_SIZE) {
      return NextResponse.json(
        {
          message: `Video too large. Maximum size is ${
            MAX_VIDEO_SIZE / 1024 / 1024
          }MB`,
        },
        { status: 400 }
      );
    }

    const sanitizedCategory = category
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "");

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const timestamp = Date.now();
    const uniqueFilename = `${timestamp}-${file.name}`;
    const key = `uploads/${sanitizedCategory}/${uniqueFilename}`;

    const uploadParams = {
      Bucket: process.env.AWS_S3_BUCKET_NAME,
      Key: key,
      Body: buffer,
      ACL: "public-read",
      ContentType: file.type || "application/octet-stream",
    };

    await s3.send(new PutObjectCommand(uploadParams as PutObjectCommandInput));

    const fileUrl = `https://${process.env.AWS_S3_BUCKET_NAME}.${region}.digitaloceanspaces.com/${key}`;

    return NextResponse.json({
      success: true,
      url: fileUrl,
      key: key,
      category: sanitizedCategory,
      filename: file.name,
      size: file.size,
      type: file.type,
      fileType: isImage ? "image" : "video",
    });
  } catch (error) {
    console.error("❌ Upload error:", error);

    return NextResponse.json(
      { message: "Upload failed: " + (error as Error).message },
      { status: 500 }
    );
  }
}
