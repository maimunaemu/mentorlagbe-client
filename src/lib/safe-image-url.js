export function getSafeImageUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;

  const imageUrl = value.trim();
  if (imageUrl.startsWith("/") && !imageUrl.startsWith("//")) return imageUrl;

  try {
    const parsedUrl = new URL(imageUrl);
    return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:"
      ? imageUrl
      : null;
  } catch {
    return null;
  }
}
