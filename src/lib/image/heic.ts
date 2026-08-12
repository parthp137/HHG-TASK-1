export class HeicConversionError extends Error {
  constructor(message = "Couldn't read this HEIC photo — try exporting it as JPG first or take a new photo in JPEG mode.") {
    super(message);
    this.name = "HeicConversionError";
  }
}

export class InvalidFileError extends Error {
  constructor(message = "Please select a valid image file (JPEG, PNG, WebP, or HEIC).") {
    super(message);
    this.name = "InvalidFileError";
  }
}

export class FileTooLargeError extends Error {
  constructor(message = "This image is too large. Please choose a file under 25MB.") {
    super(message);
    this.name = "FileTooLargeError";
  }
}

const ALLOWED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".heic",
  ".heif",
]);

const MAX_SIZE_BYTES = 25 * 1024 * 1024;

function isHeicByExtension(name: string): boolean {
  const lower = name.toLowerCase();
  return lower.endsWith(".heic") || lower.endsWith(".heif");
}

function isHeicByMime(mime: string | null): boolean {
  if (!mime) return false;
  return (
    mime === "image/heic" ||
    mime === "image/heif" ||
    mime === "image/heic-sequence" ||
    mime === "image/heif-sequence"
  );
}

export async function normalizeImageFile(file: File): Promise<File> {
  if (file.size > MAX_SIZE_BYTES) {
    throw new FileTooLargeError();
  }

  if (isHeicByMime(file.type) || isHeicByExtension(file.name)) {
    try {
      const heic2any = (await import("heic2any")).default;
      const blob = (await heic2any({
        blob: file,
        toType: "image/jpeg",
        quality: 0.92,
      })) as Blob;
      const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
      return new File([blob], name, { type: "image/jpeg" });
    } catch {
      throw new HeicConversionError();
    }
  }

  if (!file.type.startsWith("image/")) {
    throw new InvalidFileError();
  }

  if (!ALLOWED_EXTENSIONS.has(file.name.toLowerCase().slice(file.name.lastIndexOf(".")))) {
    throw new InvalidFileError();
  }

  return file;
}
