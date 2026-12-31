// sends one image to our own upload route, which forwards it to ImgBB
export async function uploadImage(file: File) {
  const body = new FormData();
  body.append("image", file);

  const response = await fetch("/api/upload", { method: "POST", body });
  const result = await response.json().catch(() => null);

  if (!response.ok) throw new Error(result?.message ?? "The image could not be uploaded");
  return result.url as string;
}
