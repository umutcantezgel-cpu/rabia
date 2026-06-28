export function getCloudinaryUrl(publicId: string | undefined): string | null {
  if (!publicId) return null;
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  if (!cloudName) {
    console.warn("VITE_CLOUDINARY_CLOUD_NAME is not set. Cannot resolve image.");
    return null;
  }
  return `https://res.cloudinary.com/${cloudName}/image/upload/q_auto,f_auto/${publicId}`;
}
