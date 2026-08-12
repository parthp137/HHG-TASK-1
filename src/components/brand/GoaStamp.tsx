import { cn } from "@/lib/utils";

interface GoaStampProps {
  className?: string;
}

export function GoaStamp({ className }: GoaStampProps) {
  return (
    <span
      className={cn(
        "relative inline-block -rotate-8 transform font-baloo-2 text-hh-pink",
        className
      )}
      style={{ fontFamily: "var(--font-baloo-2), sans-serif" }}
    >
      <svg
        viewBox="0 0 120 60"
        className="absolute -inset-4 h-[calc(100%+2rem)] w-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M15 30 C 10 15, 25 5, 45 8 C 65 2, 85 10, 100 18 C 115 22, 118 35, 110 42 C 105 52, 90 55, 70 52 C 50 58, 30 55, 15 45 C 5 38, 8 32, 15 30 Z"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="relative z-10 px-2 text-2xl font-bold tracking-tight md:text-3xl">
        गोवा
      </span>
    </span>
  );
}
