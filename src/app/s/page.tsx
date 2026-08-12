import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const BLOB_HOSTNAME = process.env.NEXT_PUBLIC_BLOB_HOSTNAME || "";

function toStr(value: unknown): string {
  if (Array.isArray(value)) return value[0] || "";
  return (value as string) || "";
}

function isValidBlobUrl(url: string): boolean {
  if (!url || !url.startsWith("https://")) return false;
  if (BLOB_HOSTNAME && !url.includes(BLOB_HOSTNAME)) return false;
  return true;
}

export function generateMetadata({
  searchParams,
}: {
  searchParams: { img?: string | string[]; caption?: string | string[] };
}): Metadata {
  const img = toStr(searchParams.img);
  const caption = toStr(searchParams.caption);

  const validImg = isValidBlobUrl(img) ? img : "/og-default.png";
  const isCard = validImg.includes("builder-id") || caption.toLowerCase().includes("builder id");
  const height = isCard ? 1440 : 1080;

  return {
    title: caption ? `${caption} — HH Goa 2026` : "HH Goa 2026 Frame / Builder ID Generator",
    description: caption || "Upload your photo, get a branded HH Goa 2026 X profile frame or Builder ID card in seconds.",
    openGraph: {
      title: caption ? `${caption} — HH Goa 2026` : "HH Goa 2026 Frame / Builder ID Generator",
      description: caption || "Upload your photo, get a branded HH Goa 2026 X profile frame or Builder ID card in seconds.",
      images: [
        {
          url: validImg,
          width: 1080,
          height,
          alt: caption || "HH Goa 2026 graphic",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: [validImg],
    },
  };
}

export default function SharePage({
  searchParams,
}: {
  searchParams: { img?: string | string[]; caption?: string | string[] };
}) {
  const img = toStr(searchParams.img);
  const caption = toStr(searchParams.caption);
  const validImg = isValidBlobUrl(img) ? img : "/og-default.png";
  const isCard = validImg.includes("builder-id") || caption.toLowerCase().includes("builder id");
  const height = isCard ? 1440 : 1080;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-hh-green-700 px-6 py-20">
      <div className="w-full max-w-md">
        <div className="overflow-hidden rounded-2xl bg-hh-green-900/50 shadow-stamp">
          <Image
            src={validImg}
            alt={caption || "HH Goa 2026 graphic"}
            width={1080}
            height={height}
            className="w-full"
            priority
          />
        </div>

        <p className="mt-6 text-center font-mono text-sm font-medium text-hh-cream/90">
          {caption}
        </p>

        <Link
          href="/"
          className="mt-8 flex w-full items-center justify-center rounded-full bg-hh-yellow px-8 py-4 font-mono text-sm font-bold uppercase tracking-wider text-hh-green-900 shadow-stamp transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_rgba(0,0,0,0.25)]"
        >
          Make your own →
        </Link>
      </div>
    </div>
  );
}
