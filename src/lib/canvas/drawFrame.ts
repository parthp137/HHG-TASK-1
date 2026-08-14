import { RingTheme, FrameOptions } from "../store";

const RING_THEMES: Record<string, {
  name: string;
  outer: string;
  inner: string;
  accent: string;
  textColor: string;
}> = {
  classic: {
    name: "Classic",
    outer: "#F4D35E",
    inner: "#E63888",
    accent: "#1C4735",
    textColor: "#0D2820",
  },
  night: {
    name: "Night",
    outer: "#F5EFDF",
    inner: "#1C4735",
    accent: "#0D2820",
    textColor: "#F5EFDF",
  },
  punch: {
    name: "Punch",
    outer: "#E63888",
    inner: "#F4D35E",
    accent: "#1C4735",
    textColor: "#F5EFDF",
  },
  sunburst: {
    name: "HH Goa Sunburst",
    outer: "#F4D35E",
    inner: "#E63888",
    accent: "#0D2820",
    textColor: "#F4D35E",
  },
  cyber: {
    name: "Cyber Beach",
    outer: "#00F5D4",
    inner: "#FF007F",
    accent: "#053027",
    textColor: "#00F5D4",
  },
  arambol: {
    name: "Arambol Sunset",
    outer: "#FF758F",
    inner: "#800F2F",
    accent: "#FFF0F3",
    textColor: "#FF758F",
  },
  heritage: {
    name: "Portuguese Coast",
    outer: "#457B9D",
    inner: "#E63946",
    accent: "#1D3557",
    textColor: "#457B9D",
  },
  anjuna: {
    name: "Anjuna Midnight",
    outer: "#FFB703",
    inner: "#FB8500",
    accent: "#122E23",
    textColor: "#FFB703",
  },
};

export async function drawFrame(
  ctx: CanvasRenderingContext2D,
  photoDataUrl: string | null,
  size: number = 1080,
  ringTheme: RingTheme = "sunburst",
  options: FrameOptions = { stickers: ["stamp"], nameOnCollar: "HH GOA 2026", bgColor: "transparent" }
): Promise<void> {
  const theme = RING_THEMES[ringTheme] || RING_THEMES.sunburst;
  const center = size / 2;
  const radius = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Background Fill Options
  if (options.bgColor === "white") {
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.fill();
  } else if (options.bgColor === "green") {
    ctx.fillStyle = "#0D2820";
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.fill();
  } else if (options.bgColor === "sunset") {
    const bgGrad = ctx.createLinearGradient(0, 0, size, size);
    bgGrad.addColorStop(0, "#0D2820");
    bgGrad.addColorStop(0.5, "#E63888");
    bgGrad.addColorStop(1, "#F4D35E");
    ctx.fillStyle = bgGrad;
    ctx.beginPath();
    ctx.arc(center, center, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  // Circular Photo Area Ring Radii
  const outerThickness = size * 0.045;
  const innerThickness = size * 0.035;
  const photoRadius = radius - outerThickness - innerThickness;

  // Clip and Draw Photo inside Frame Circle
  ctx.save();
  ctx.beginPath();
  ctx.arc(center, center, photoRadius, 0, Math.PI * 2);
  ctx.clip();

  let hasDrawnPhoto = false;
  if (photoDataUrl) {
    try {
      const img = await loadImage(photoDataUrl);
      const cover = getCoverFit(img.width, img.height, photoRadius * 2, photoRadius * 2);
      ctx.drawImage(
        img,
        cover.sx,
        cover.sy,
        cover.sw,
        cover.sh,
        center - photoRadius + cover.dx,
        center - photoRadius + cover.dy,
        cover.dw,
        cover.dh
      );
      hasDrawnPhoto = true;
    } catch {
      hasDrawnPhoto = false;
    }
  }

  if (!hasDrawnPhoto) {
    ctx.fillStyle = "#12332A";
    ctx.fillRect(center - photoRadius, center - photoRadius, photoRadius * 2, photoRadius * 2);
    ctx.fillStyle = theme.outer;
    ctx.font = `${size * 0.25}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("👤", center, center - 15);
  }
  ctx.restore();

  // Inner Ring
  ctx.beginPath();
  ctx.arc(center, center, photoRadius + innerThickness / 2, 0, Math.PI * 2);
  ctx.lineWidth = innerThickness;
  ctx.strokeStyle = theme.inner;
  ctx.stroke();

  // Outer Ring
  ctx.beginPath();
  ctx.arc(center, center, photoRadius + innerThickness + outerThickness / 2, 0, Math.PI * 2);
  ctx.lineWidth = outerThickness;
  ctx.strokeStyle = theme.outer;
  ctx.stroke();

  // Top Pin Mark Badge at 12 o'clock
  ctx.save();
  ctx.translate(center, center - photoRadius - innerThickness - outerThickness / 2);
  ctx.fillStyle = theme.inner;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.03, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = theme.outer;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.016, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Bottom Collar Arc Text ("YOUR NAME · HH GOA 2026")
  const collarText = (options.nameOnCollar || "HH GOA 2026").toUpperCase();
  if (collarText) {
    ctx.save();
    ctx.font = `900 ${size * 0.038}px "Space Mono", monospace`;
    ctx.fillStyle = theme.textColor;
    drawArcText(ctx, collarText, center, center, photoRadius + innerThickness + outerThickness * 0.3, Math.PI * 0.5);
    ctx.restore();
  }

  // Sticker Badges on Outer Ring Arc
  if (options.stickers && options.stickers.length > 0) {
    const stickerAngleStep = (Math.PI * 0.6) / Math.max(options.stickers.length, 1);
    const startAngle = Math.PI * 0.7;

    options.stickers.forEach((stickerId, index) => {
      const angle = startAngle + index * stickerAngleStep;
      const stickerR = photoRadius + innerThickness + outerThickness / 2;
      const sx = center + Math.cos(angle) * stickerR;
      const sy = center + Math.sin(angle) * stickerR;

      ctx.save();
      ctx.translate(sx, sy);
      drawStickerBadge(ctx, stickerId, size * 0.06, theme.outer, theme.inner);
      ctx.restore();
    });
  }
}

function drawStickerBadge(
  ctx: CanvasRenderingContext2D,
  id: string,
  badgeSize: number,
  bgColor: string,
  borderColor: string
): void {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.4)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 4;
  ctx.beginPath();
  ctx.arc(0, 0, badgeSize / 2, 0, Math.PI * 2);
  ctx.fillStyle = bgColor;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = borderColor;
  ctx.stroke();
  ctx.restore();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (id === "stamp") {
    ctx.fillStyle = "#E63888";
    ctx.font = `bold ${badgeSize * 0.45}px "Baloo 2", sans-serif`;
    ctx.fillText("गोवा", 0, 1);
  } else if (id === "palm") {
    ctx.font = `${badgeSize * 0.55}px sans-serif`;
    ctx.fillText("🌴", 0, 0);
  } else if (id === "sun") {
    ctx.font = `${badgeSize * 0.55}px sans-serif`;
    ctx.fillText("☀️", 0, 0);
  } else if (id === "starfish") {
    ctx.font = `${badgeSize * 0.55}px sans-serif`;
    ctx.fillText("⭐", 0, 0);
  } else if (id === "wave") {
    ctx.font = `${badgeSize * 0.55}px sans-serif`;
    ctx.fillText("🌊", 0, 0);
  }
}

function drawArcText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  centerAngle: number
): void {
  const chars = text.split("");
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const totalAngle = (chars.length * 14 * Math.PI) / 180;
  let startAngle = centerAngle - totalAngle / 2;

  chars.forEach((char, index) => {
    const charAngle = startAngle + (index * 14 * Math.PI) / 180;
    const x = cx + Math.cos(charAngle) * radius;
    const y = cy + Math.sin(charAngle) * radius;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(charAngle + Math.PI / 2);
    ctx.fillText(char, 0, 0);
    ctx.restore();
  });
  ctx.restore();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = src;
  });
}

function getCoverFit(
  iw: number,
  ih: number,
  cw: number,
  ch: number
): { sx: number; sy: number; sw: number; sh: number; dx: number; dy: number; dw: number; dh: number } {
  const imageRatio = iw / ih;
  const canvasRatio = cw / ch;
  let sx = 0, sy = 0, sw = iw, sh = ih;
  const dx = 0, dy = 0, dw = cw, dh = ch;

  if (imageRatio > canvasRatio) {
    sw = ih * canvasRatio;
    sx = (iw - sw) / 2;
  } else if (imageRatio < canvasRatio) {
    sh = iw / canvasRatio;
    sy = (ih - sh) / 2;
  }

  return { sx, sy, sw, sh, dx, dy, dw, dh };
}
