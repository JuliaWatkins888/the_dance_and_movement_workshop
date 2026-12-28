// Phone photos routinely exceed the 5 MB upload cap. Rather than make staff compress them by hand,
// the browser downsizes them before upload. 2560px on the long edge stays sharp full-screen on a
// laptop and still fits the gallery lightbox; files already under both limits pass through untouched
// so a carefully exported image is never re-encoded.
const MAX_LONG_EDGE = 2560;
const ATTEMPTS: ReadonlyArray<{ readonly longEdge: number; readonly quality: number }> = [
  { longEdge: MAX_LONG_EDGE, quality: 0.88 },
  { longEdge: MAX_LONG_EDGE, quality: 0.8 },
  { longEdge: 2048, quality: 0.8 },
  { longEdge: 1600, quality: 0.78 },
];

// JPEG has no alpha channel, so PNG/WebP sources (logos) go to WebP to keep transparency.
const outputTypeFor = (file: File): 'image/jpeg' | 'image/webp' => (file.type === 'image/jpeg' ? 'image/jpeg' : 'image/webp');
const extensionFor = (type: string): string => (type === 'image/jpeg' ? 'jpg' : 'webp');

const renameTo = (name: string, extension: string): string => `${name.replace(/\.[^.]+$/, '') || 'image'}.${extension}`;

const encode = (bitmap: ImageBitmap, longEdge: number, type: string, quality: number): Promise<Blob | null> => {
  const scale = Math.min(1, longEdge / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) return Promise.resolve(null);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
};

// Returns the original file when it's already small enough, it's a GIF (re-encoding would drop the
// animation), or the browser can't decode it; the caller's size check then decides.
export const shrinkImageForUpload = async (file: File, maxBytes: number): Promise<File> => {
  if (file.type === 'image/gif') return file;

  let bitmap: ImageBitmap;
  try {
    // 'from-image' applies the EXIF rotation, so portrait phone photos don't come out sideways.
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    return file;
  }

  try {
    if (file.size <= maxBytes && Math.max(bitmap.width, bitmap.height) <= MAX_LONG_EDGE) return file;

    const type = outputTypeFor(file);
    for (const attempt of ATTEMPTS) {
      const blob = await encode(bitmap, attempt.longEdge, type, attempt.quality);
      if (blob && blob.size <= maxBytes) {
        return new File([blob], renameTo(file.name, extensionFor(type)), { type, lastModified: file.lastModified });
      }
    }
    return file;
  } finally {
    bitmap.close();
  }
};
