"use server";

export async function uploadFile(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_OBJ_API}${process.env.NEXT_PUBLIC_OBJ_BUCKET}/user/${file.name}`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!res.ok) {
    throw new Error("Upload failed");
  }

  return await res.json(); // SeaweedFS will return file info
}
