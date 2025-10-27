"use client";

export const uploadFile = async (file: File, category = "all") => {
  try {
    const data = new FormData();
    data.append("file", file);
    data.append("category", category);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: data,
    });

    if (!res.ok) {
      const errorData = await res.json();
      console.error("Upload failed:", errorData);
      throw new Error(
        errorData.message || `Upload failed with status: ${res.status}`
      );
    }

    const result = await res.json();

    return result.url;
  } catch (error) {
    console.error("Upload process failed:", error);
    throw error;
  }
};
