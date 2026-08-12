import { cn } from "@/lib/utils";

interface HeroIllustrationProps {
  className?: string;
}

export function HeroIllustration({ className }: HeroIllustrationProps) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <svg
        viewBox="0 0 800 500"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        suppressHydrationWarning
      >
        <defs>
          <linearGradient id="sunGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F4D35E" />
            <stop offset="100%" stopColor="#E6BE3A" />
          </linearGradient>
          <linearGradient id="waveGradient1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1C4735" />
            <stop offset="100%" stopColor="#12332A" />
          </linearGradient>
          <linearGradient id="waveGradient2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#12332A" />
            <stop offset="100%" stopColor="#0D2820" />
          </linearGradient>
          <linearGradient id="waveGradient3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0D2820" />
            <stop offset="100%" stopColor="#05120F" />
          </linearGradient>
          <linearGradient id="sandGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F4D35E" />
            <stop offset="100%" stopColor="#E6BE3A" />
          </linearGradient>
        </defs>

        <circle cx="400" cy="160" r="75" fill="url(#sunGradient)" opacity="0.95">
          <animate attributeName="r" values="75;80;75" dur="4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.95;1;0.95" dur="4s" repeatCount="indefinite" />
        </circle>

        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const innerR = 85;
          const outerR = 85 + 20 + i * 5;
          const x1 = Math.round((400 + innerR * Math.cos(rad)) * 100) / 100;
          const y1 = Math.round((160 + innerR * Math.sin(rad)) * 100) / 100;
          const x2 = Math.round((400 + outerR * Math.cos(rad)) * 100) / 100;
          const y2 = Math.round((160 + outerR * Math.sin(rad)) * 100) / 100;
          return (
            <line
              key={angle}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#F4D35E"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.6"
            >
              <animate
                attributeName="stroke-opacity"
                values="0.6;1;0.6"
                dur={`${2.5 + i * 0.12}s`}
                repeatCount="indefinite"
              />
            </line>
          );
        })}

        <path
          d="M-20 500 C 140 370, 300 410, 500 340 C 640 290, 740 350, 820 500 Z"
          fill="url(#waveGradient1)"
        >
          <animate
            attributeName="d"
            values="M-20 500 C 140 370, 300 410, 500 340 C 640 290, 740 350, 820 500 Z;
                    M-20 500 C 140 375, 300 415, 500 345 C 640 295, 740 355, 820 500 Z;
                    M-20 500 C 140 370, 300 410, 500 340 C 640 290, 740 350, 820 500 Z"
            dur="6s"
            repeatCount="indefinite"
          />
        </path>

        <path
          d="M-20 500 C 120 400, 240 440, 420 380 C 580 320, 720 380, 820 500 Z"
          fill="url(#waveGradient2)"
        >
          <animate
            attributeName="d"
            values="M-20 500 C 120 400, 240 440, 420 380 C 580 320, 720 380, 820 500 Z;
                    M-20 500 C 120 405, 240 445, 420 385 C 580 325, 720 385, 820 500 Z;
                    M-20 500 C 120 400, 240 440, 420 380 C 580 320, 720 380, 820 500 Z"
            dur="5s"
            repeatCount="indefinite"
          />
        </path>

        <path
          d="M-20 500 C 100 430, 220 470, 400 410 C 560 350, 700 410, 820 500 Z"
          fill="url(#waveGradient3)"
          opacity="0.7"
        >
          <animate
            attributeName="d"
            values="M-20 500 C 100 430, 220 470, 400 410 C 560 350, 700 410, 820 500 Z;
                    M-20 500 C 100 435, 220 475, 400 415 C 560 355, 700 415, 820 500 Z;
                    M-20 500 C 100 430, 220 470, 400 410 C 560 350, 700 410, 820 500 Z"
            dur="4s"
            repeatCount="indefinite"
          />
        </path>

        <path
          d="M-20 500 C 80 450, 180 480, 350 450 C 500 420, 650 460, 820 500 Z"
          fill="url(#sandGradient)"
          opacity="0.3"
        >
          <animate
            attributeName="d"
            values="M-20 500 C 80 450, 180 480, 350 450 C 500 420, 650 460, 820 500 Z;
                    M-20 500 C 80 455, 180 485, 350 455 C 500 425, 650 465, 820 500 Z;
                    M-20 500 C 80 450, 180 480, 350 450 C 500 420, 650 460, 820 500 Z"
            dur="7s"
            repeatCount="indefinite"
          />
        </path>

        <g transform="translate(40, 220)" className="animate-float" style={{ animationDuration: "5s" }}>
          <path d="M20 0 C 22 30, 18 60, 20 90 C 22 120, 18 150, 20 180" stroke="#1C4735" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M20 30 C 8 25, -5 30, -15 15" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 50 C 8 45, -3 50, -12 35" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 70 C 4 65, -5 70, -15 55" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 90 C 8 85, -2 90, -10 75" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 110 C 12 105, 2 110, -8 95" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 130 C 15 125, 5 130, -5 115" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 40 C 35 35, 50 40, 60 25" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 60 C 38 55, 55 60, 65 45" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 80 C 35 75, 50 80, 58 65" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 100 C 35 95, 48 100, 55 85" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="-15" cy="15" r="3.5" fill="#0D2820" />
          <circle cx="-12" cy="35" r="3" fill="#0D2820" />
          <circle cx="-10" cy="75" r="3.5" fill="#0D2820" />
          <circle cx="60" cy="25" r="3" fill="#0D2820" />
          <circle cx="65" cy="45" r="3.5" fill="#0D2820" />
        </g>

        <g transform="translate(720, 210)" className="animate-float" style={{ animationDuration: "6s", animationDelay: "0.5s" }}>
          <path d="M20 0 C 22 30, 18 60, 20 90 C 22 120, 18 150, 20 180" stroke="#1C4735" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M20 30 C 8 25, -5 30, -15 15" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 50 C 8 45, -3 50, -12 35" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 70 C 4 65, -5 70, -15 55" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 90 C 8 85, -2 90, -10 75" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 110 C 12 105, 2 110, -8 95" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 130 C 15 125, 5 130, -5 115" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 40 C 35 35, 50 40, 60 25" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 60 C 38 55, 55 60, 65 45" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 80 C 35 75, 50 80, 58 65" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M20 100 C 35 95, 48 100, 55 85" stroke="#1C4735" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="-15" cy="15" r="3.5" fill="#0D2820" />
          <circle cx="-12" cy="35" r="3" fill="#0D2820" />
          <circle cx="-10" cy="75" r="3.5" fill="#0D2820" />
          <circle cx="60" cy="25" r="3" fill="#0D2820" />
          <circle cx="65" cy="45" r="3.5" fill="#0D2820" />
        </g>

        <g transform="translate(160, 260)" className="animate-float" style={{ animationDuration: "7s", animationDelay: "1s" }}>
          <path d="M15 0 C 17 25, 13 50, 15 75 C 17 100, 13 125, 15 150" stroke="#1C4735" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M15 25 C 6 22, -3 25, -10 12" stroke="#1C4735" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M15 40 C 6 37, -2 40, -8 27" stroke="#1C4735" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M15 55 C 3 52, -3 55, -10 42" stroke="#1C4735" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M15 70 C 6 67, -1 70, -7 57" stroke="#1C4735" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M15 30 C 28 27, 38 30, 45 18" stroke="#1C4735" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M15 45 C 30 42, 42 45, 50 32" stroke="#1C4735" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M15 60 C 28 57, 38 60, 45 47" stroke="#1C4735" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <circle cx="-10" cy="12" r="3" fill="#0D2820" />
          <circle cx="-8" cy="27" r="2.5" fill="#0D2820" />
          <circle cx="45" cy="18" r="3" fill="#0D2820" />
          <circle cx="50" cy="32" r="2.5" fill="#0D2820" />
        </g>

        <g transform="translate(620, 250)" className="animate-float" style={{ animationDuration: "6.5s", animationDelay: "0.8s" }}>
          <path d="M18 0 C 20 28, 16 56, 18 84 C 20 112, 16 140, 18 168" stroke="#1C4735" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M18 28 C 7 24, -4 28, -12 14" stroke="#1C4735" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M18 45 C 7 41, -2 45, -10 31" stroke="#1C4735" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M18 62 C 3 58, -3 62, -12 48" stroke="#1C4735" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M18 78 C 7 74, -1 78, -8 64" stroke="#1C4735" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M18 95 C 10 91, 2 95, -5 81" stroke="#1C4735" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M18 33 C 32 29, 45 33, 55 20" stroke="#1C4735" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M18 50 C 35 46, 50 50, 60 37" stroke="#1C4735" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M18 68 C 32 64, 45 68, 53 55" stroke="#1C4735" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="-12" cy="14" r="3.5" fill="#0D2820" />
          <circle cx="-10" cy="31" r="3" fill="#0D2820" />
          <circle cx="-8" cy="64" r="3.5" fill="#0D2820" />
          <circle cx="55" cy="20" r="3" fill="#0D2820" />
          <circle cx="60" cy="37" r="3.5" fill="#0D2820" />
        </g>
      </svg>
    </div>
  );
}
