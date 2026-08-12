const RING_THEMES = {
  classic: { outer: "#F4D35E", inner: "#E63888" },
  night: { outer: "#F5EFDF", inner: "#1C4735" },
  punch: { outer: "#E63888", inner: "#F4D35E" },
};

export type RingTheme = keyof typeof RING_THEMES;

const FRAME_WIDTH_RATIO = 0.045;
const INNER_RING_RATIO = 0.01;
const BRAND_MARK_MAX_RATIO = 0.08;

export interface FrameOptions {
  stickers: string[];
  nameOnCollar: string;
  bgColor: "transparent" | "white" | "green";
}

export async function drawFrame(
  ctx: CanvasRenderingContext2D,
  photoDataUrl: string,
  size: number,
  ringTheme: RingTheme = "classic",
  options: FrameOptions = { stickers: ["palm", "sun"], nameOnCollar: "", bgColor: "transparent" }
): Promise<void> {
  const frameWidth = size * FRAME_WIDTH_RATIO;
  const innerRingWidth = size * INNER_RING_RATIO;
  const center = size / 2;
  const radius = size / 2 - frameWidth / 2;
  const innerRadius = radius - frameWidth / 2;

  const theme = RING_THEMES[ringTheme];

  const image = await loadImage(photoDataUrl);

  ctx.clearRect(0, 0, size, size);

  if (options.bgColor !== "transparent") {
    ctx.fillStyle = options.bgColor === "white" ? "#FFFFFF" : "#12332A";
    ctx.fillRect(0, 0, size, size);
  }

  ctx.save();
  ctx.beginPath();
  ctx.arc(center, center, innerRadius, 0, Math.PI * 2);
  ctx.clip();

  const cover = getCoverFit(image.width, image.height, size, size);
  ctx.drawImage(
    image,
    cover.sx,
    cover.sy,
    cover.sw,
    cover.sh,
    cover.dx,
    cover.dy,
    cover.dw,
    cover.dh
  );
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(center, center, radius, 0, Math.PI * 2);
  ctx.lineWidth = frameWidth;
  ctx.strokeStyle = theme.outer;
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(center, center, innerRadius + frameWidth / 2, 0, Math.PI * 2);
  ctx.lineWidth = innerRingWidth;
  ctx.strokeStyle = theme.inner;
  ctx.stroke();
  ctx.restore();

  const markSize = size * BRAND_MARK_MAX_RATIO;
  const markRadius = radius - frameWidth / 2;

  options.stickers.forEach((sticker, i) => {
    const angle = (i / options.stickers.length) * Math.PI * 2 - Math.PI / 2;
    const x = center + Math.cos(angle) * (markRadius - markSize * 0.3);
    const y = center + Math.sin(angle) * (markRadius - markSize * 0.3);

    if (sticker === "palm") {
      drawPalmLeaf(ctx, x, y, markSize, theme.inner, angle + Math.PI / 2);
    } else if (sticker === "sun") {
      drawSun(ctx, x, y, markSize * 0.6, theme.outer);
    } else if (sticker === "stamp") {
      drawGoaDot(ctx, x, y, markSize * 0.7, theme.inner);
    } else if (sticker === "starfish") {
      drawStarfish(ctx, x, y, markSize * 0.5, theme.outer);
    }
  });

  if (options.nameOnCollar) {
    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(Math.PI);
    ctx.translate(-center, -center);
    drawTextOnArc(
      ctx,
      options.nameOnCollar.toUpperCase(),
      center,
      center + frameWidth * 0.3,
      radius - frameWidth * 0.2,
      Math.PI * 0.15,
      Math.PI * 0.85,
      `bold ${size * 0.025}px "Space Mono", monospace`,
      theme.outer === "#F5EFDF" || theme.outer === "#F4D35E" ? "#12332A" : "#F5EFDF"
    );
    ctx.restore();
  }

  ctx.save();
  ctx.translate(center, center);
  ctx.rotate(Math.PI);
  ctx.translate(-center, -center);
  drawTextOnArc(
    ctx,
    "HH GOA 2026",
    center,
    center + frameWidth * 0.3,
    radius - frameWidth * 0.2,
    Math.PI * 0.15,
    Math.PI * 0.85,
    `bold ${size * 0.028}px "Space Mono", monospace`,
    theme.outer === "#F5EFDF" || theme.outer === "#F4D35E" ? "#12332A" : "#F5EFDF"
  );
  ctx.restore();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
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
  let sx = 0,
    sy = 0,
    sw = iw,
    sh = ih;
  const dx = 0,
    dy = 0,
    dw = cw,
    dh = ch;

  if (imageRatio > canvasRatio) {
    sw = ih * canvasRatio;
    sx = (iw - sw) / 2;
  } else if (imageRatio < canvasRatio) {
    sh = iw / canvasRatio;
    sy = (ih - sh) / 2;
  }

  return { sx, sy, sw, sh, dx, dy, dw, dh };
}

function drawTextOnArc(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  centerY: number,
  radius: number,
  startAngle: number,
  endAngle: number,
  font: string,
  color: string
): void {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";

  const chars = text.split("");
  const totalAngle = endAngle - startAngle;
  const anglePerChar = totalAngle / chars.length;

  chars.forEach((char, i) => {
    const angle = startAngle + anglePerChar * i + anglePerChar / 2;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle + Math.PI / 2);
    ctx.fillText(char, 0, 0);
    ctx.restore();
  });
}

function drawPalmLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string,
  rotation: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -size / 2);
  ctx.bezierCurveTo(size * 0.3, -size * 0.3, size * 0.3, size * 0.1, 0, size / 2);
  ctx.bezierCurveTo(-size * 0.3, size * 0.1, -size * 0.3, -size * 0.3, 0, -size / 2);
  ctx.fill();
  ctx.restore();
}

function drawSun(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const innerR = size / 2;
    const outerR = size * 0.8;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * innerR, Math.sin(angle) * innerR);
    ctx.lineTo(Math.cos(angle) * outerR, Math.sin(angle) * outerR);
    ctx.strokeStyle = color;
    ctx.lineWidth = size * 0.08;
    ctx.stroke();
  }
  ctx.restore();
}

function drawGoaDot(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStarfish(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
    const outerX = Math.cos(angle) * size / 2;
    const outerY = Math.sin(angle) * size / 2;
    const innerAngle = angle + Math.PI / 5;
    const innerX = Math.cos(innerAngle) * size / 4;
    const innerY = Math.sin(innerAngle) * size / 4;
    if (i === 0) ctx.moveTo(outerX, outerY);
    else ctx.lineTo(outerX, outerY);
    ctx.lineTo(innerX, innerY);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
