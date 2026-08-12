export type CardTheme = "sunset" | "beach" | "parchment" | "hhgoa24";

const CARD_THEMES: Record<CardTheme, {
  skyTop: string;
  skyBottom: string;
  cardBg: string;
  cardBgSubtle: string;
  cardBorder: string;
  headerBg: string;
  headerText: string;
  photoBorder: string;
  photoShadow: string;
  nameColor: string;
  roleColor: string;
  titleBg: string;
  titleText: string;
  titleBorder: string;
  handleColor: string;
  footerText: string;
  stampColor: string;
  waveR: number;
  waveG: number;
  waveB: number;
  palmColor: string;
  sunColor: string;
}> = {
  sunset: {
    skyTop: "#12332A",
    skyBottom: "#F4D35E",
    cardBg: "#F5EFDF",
    cardBgSubtle: "#FFF8E7",
    cardBorder: "#1C4735",
    headerBg: "#1C4735",
    headerText: "#F5EFDF",
    photoBorder: "#1C4735",
    photoShadow: "rgba(28, 71, 53, 0.25)",
    nameColor: "#0D2820",
    roleColor: "#1C4735",
    titleBg: "#F4D35E",
    titleText: "#12332A",
    titleBorder: "#1C4735",
    handleColor: "#1C4735",
    footerText: "#1C4735",
    stampColor: "#1C4735",
    waveR: 18,
    waveG: 51,
    waveB: 42,
    palmColor: "#0D2820",
    sunColor: "#F4D35E",
  },
  beach: {
    skyTop: "#1C4735",
    skyBottom: "#F4D35E",
    cardBg: "#F5EFDF",
    cardBgSubtle: "#FFF8E7",
    cardBorder: "#1C4735",
    headerBg: "#1C4735",
    headerText: "#F5EFDF",
    photoBorder: "#1C4735",
    photoShadow: "rgba(28, 71, 53, 0.25)",
    nameColor: "#0D2820",
    roleColor: "#1C4735",
    titleBg: "#F4D35E",
    titleText: "#12332A",
    titleBorder: "#1C4735",
    handleColor: "#1C4735",
    footerText: "#1C4735",
    stampColor: "#1C4735",
    waveR: 18,
    waveG: 51,
    waveB: 42,
    palmColor: "#0D2820",
    sunColor: "#F4D35E",
  },
  parchment: {
    skyTop: "#3E2723",
    skyBottom: "#8D6E63",
    cardBg: "#F5E6D3",
    cardBgSubtle: "#FDF3E7",
    cardBorder: "#5D4037",
    headerBg: "#5D4037",
    headerText: "#F5E6D3",
    photoBorder: "#5D4037",
    photoShadow: "rgba(93, 64, 55, 0.25)",
    nameColor: "#3E2723",
    roleColor: "#5D4037",
    titleBg: "#8D6E63",
    titleText: "#F5E6D3",
    titleBorder: "#5D4037",
    handleColor: "#5D4037",
    footerText: "#3E2723",
    stampColor: "#8D6E63",
    waveR: 62,
    waveG: 39,
    waveB: 35,
    palmColor: "#3E2723",
    sunColor: "#FFD166",
  },
  hhgoa24: {
    skyTop: "#12332A",
    skyBottom: "#F4D35E",
    cardBg: "#F5EFDF",
    cardBgSubtle: "#FFF8E7",
    cardBorder: "#1C4735",
    headerBg: "#1C4735",
    headerText: "#F5EFDF",
    photoBorder: "#1C4735",
    photoShadow: "rgba(28, 71, 53, 0.25)",
    nameColor: "#0D2820",
    roleColor: "#1C4735",
    titleBg: "#F4D35E",
    titleText: "#12332A",
    titleBorder: "#1C4735",
    handleColor: "#1C4735",
    footerText: "#1C4735",
    stampColor: "#1C4735",
    waveR: 18,
    waveG: 51,
    waveB: 42,
    palmColor: "#0D2820",
    sunColor: "#F4D35E",
  },
};

export async function drawCard(
  ctx: CanvasRenderingContext2D,
  photoDataUrl: string | null,
  details: { name: string; role: string; title: string; handle: string },
  width: number,
  height: number,
  theme: CardTheme = "sunset"
): Promise<void> {
  const t = CARD_THEMES[theme];
  const margin = width * 0.06;
  const cardX = margin;
  const cardY = margin;
  const cardW = width - margin * 2;
  const cardH = height - margin * 2;
  const radius = width * 0.055;

  await document.fonts.load(`900 ${width * 0.075}px "Fraunces"`);
  await document.fonts.load(`700 ${width * 0.03}px "Space Mono"`);
  await document.fonts.load(`400 ${width * 0.026}px "Space Mono"`);

  ctx.clearRect(0, 0, width, height);

  const skyGradient = ctx.createLinearGradient(0, 0, 0, height);
  skyGradient.addColorStop(0, t.skyTop);
  skyGradient.addColorStop(0.5, t.skyTop);
  skyGradient.addColorStop(0.8, t.skyBottom);
  skyGradient.addColorStop(1, t.skyBottom);
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, width, height);

  drawSun(ctx, width * 0.8, height * 0.15, width * 0.1, t.sunColor);
  drawPalmTree(ctx, width * 0.06, height * 0.42, width * 0.32, t.palmColor);
  drawPalmTree(ctx, width * 0.94, height * 0.48, width * 0.28, t.palmColor);
  drawWaves(ctx, width, height, cardY + cardH - width * 0.1, width * 0.1, t.waveR, t.waveG, t.waveB, 3);

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = width * 0.07;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = width * 0.05;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, radius);
  ctx.fillStyle = t.cardBg;
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, radius);
  ctx.lineWidth = width * 0.003;
  ctx.strokeStyle = t.cardBorder;
  ctx.stroke();

  const headerHeight = width * 0.11;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.12)";
  ctx.shadowBlur = width * 0.015;
  ctx.shadowOffsetY = width * 0.008;
  drawRoundedRect(ctx, cardX, cardY, cardW, headerHeight, radius);
  ctx.fillStyle = t.headerBg;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cardX, cardY + headerHeight);
  ctx.lineTo(cardX + cardW, cardY + headerHeight);
  ctx.strokeStyle = t.titleBorder;
  ctx.lineWidth = width * 0.002;
  ctx.stroke();
  ctx.restore();

  ctx.font = `bold ${width * 0.032}px "Space Mono", monospace`;
  ctx.fillStyle = t.headerText;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("HH GOA  ·  BUILDER ID  ·  2026", width / 2, cardY + headerHeight / 2);

  const photoSize = cardW * 0.42;
  const photoX = cardX + (cardW - photoSize) / 2;
  const photoY = cardY + headerHeight + 50;
  const photoRadius = width * 0.055;
  const borderWidth = width * 0.01;

  ctx.save();
  ctx.shadowColor = t.photoShadow;
  ctx.shadowBlur = width * 0.04;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = width * 0.03;
  drawRoundedRect(ctx, photoX, photoY, photoSize, photoSize, photoRadius);
  ctx.lineWidth = borderWidth;
  ctx.strokeStyle = t.photoBorder;
  ctx.stroke();
  ctx.restore();

  ctx.save();
  drawRoundedRect(ctx, photoX, photoY, photoSize, photoSize, photoRadius);
  ctx.lineWidth = borderWidth;
  ctx.strokeStyle = t.photoBorder;
  ctx.stroke();
  ctx.clip();

  if (photoDataUrl) {
    const img = await loadImage(photoDataUrl);
    const cover = getCoverFit(img.width, img.height, photoSize, photoSize);
    ctx.drawImage(
      img,
      cover.sx,
      cover.sy,
      cover.sw,
      cover.sh,
      photoX + cover.dx,
      photoY + cover.dy,
      cover.dw,
      cover.dh
    );
  } else {
    ctx.fillStyle = t.skyTop;
    ctx.fillRect(photoX, photoY, photoSize, photoSize);
    ctx.fillStyle = t.photoBorder;
    ctx.font = `${width * 0.18}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("👤", photoX + photoSize / 2, photoY + photoSize / 2);
  }
  ctx.restore();

  const nameY = photoY + photoSize + 55;
  let nameFontSize = width * 0.085;
  ctx.font = `900 ${nameFontSize}px "Fraunces", serif`;
  ctx.fillStyle = t.nameColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  while (nameFontSize > width * 0.04) {
    if (ctx.measureText(details.name || "YOUR NAME").width < cardW * 0.82) break;
    nameFontSize -= 2;
    ctx.font = `900 ${nameFontSize}px "Fraunces", serif`;
  }
  ctx.fillText(details.name || "YOUR NAME", width / 2, nameY);

  const roleY = nameY + nameFontSize * 1.8;
  ctx.font = `700 ${width * 0.03}px "Space Mono", monospace`;
  ctx.fillStyle = t.roleColor;
  ctx.fillText((details.role || "YOUR ROLE").toUpperCase(), width / 2, roleY);

  const dividerY = roleY + width * 0.04;
  const dividerW = cardW * 0.3;
  ctx.beginPath();
  ctx.moveTo((width - dividerW) / 2, dividerY);
  ctx.lineTo((width + dividerW) / 2, dividerY);
  ctx.strokeStyle = t.titleBorder;
  ctx.lineWidth = width * 0.002;
  ctx.stroke();

  const titleY = dividerY + width * 0.04;
  const titleText = details.title || "BUILDER";
  ctx.font = `bold ${width * 0.028}px "Space Mono", monospace`;

  const titleMetrics = ctx.measureText(titleText);
  const titlePadding = width * 0.05;
  const titleW = titleMetrics.width + titlePadding * 2;
  const titleH = width * 0.058;
  const titleX = (width - titleW) / 2;
  const titleRX = width * 0.03;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.18)";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 2;
  drawRoundedRect(ctx, titleX, titleY, titleW, titleH, titleRX);
  ctx.fillStyle = t.titleBg;
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, titleX, titleY, titleW, titleH, titleRX);
  ctx.lineWidth = width * 0.003;
  ctx.strokeStyle = t.titleBorder;
  ctx.stroke();

  ctx.fillStyle = t.titleText;
  ctx.textBaseline = "middle";
  ctx.fillText(titleText, width / 2, titleY + titleH / 2);

  if (details.handle) {
    ctx.font = `400 ${width * 0.026}px "Space Mono", monospace`;
    ctx.fillStyle = t.handleColor;
    ctx.textAlign = "left";
    ctx.fillText(`@${details.handle}`, cardX + 30, cardY + cardH - 45);
  }

  ctx.save();
  ctx.translate(width - 85, cardY + cardH - 85);
  ctx.rotate(-0.3);
  drawGoaStamp(ctx, 0, 0, width * 0.14, t.stampColor);
  ctx.restore();

  const footerHeight = width * 0.08;
  const footerGradient = ctx.createLinearGradient(0, cardY + cardH - footerHeight, 0, cardY + cardH);
  footerGradient.addColorStop(0, "transparent");
  footerGradient.addColorStop(1, t.headerBg);
  ctx.fillStyle = footerGradient;
  ctx.fillRect(cardX, cardY + cardH - footerHeight, cardW, footerHeight);

  ctx.font = `400 ${width * 0.024}px "Space Mono", monospace`;
  ctx.fillStyle = t.footerText;
  ctx.textAlign = "center";
  ctx.fillText("GOA, INDIA  ·  28–31 OCT 2026", width / 2, cardY + cardH - 24);
}

function drawSun(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string): void {
  const sunGradient = ctx.createRadialGradient(x, y, radius * 0.2, x, y, radius);
  sunGradient.addColorStop(0, color);
  sunGradient.addColorStop(0.5, color);
  sunGradient.addColorStop(1, "transparent");
  ctx.fillStyle = sunGradient;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function drawPalmTree(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = color;
  ctx.lineWidth = size * 0.07;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(size * 0.1, -size * 0.3, size * 0.05, -size * 0.5);
  ctx.stroke();

  const leafPositions = [
    { angle: -0.8, length: size * 0.42 },
    { angle: -0.4, length: size * 0.48 },
    { angle: 0, length: size * 0.45 },
    { angle: 0.4, length: size * 0.48 },
    { angle: 0.8, length: size * 0.42 },
  ];

  leafPositions.forEach((leaf) => {
    ctx.beginPath();
    ctx.moveTo(size * 0.05, -size * 0.5);
    const endX = Math.cos(leaf.angle) * leaf.length;
    const endY = -size * 0.5 + Math.sin(leaf.angle) * leaf.length * 0.6 - size * 0.1;
    ctx.quadraticCurveTo(
      size * 0.05 + endX * 0.5,
      -size * 0.5 + endY * 0.3,
      endX,
      endY
    );
    ctx.lineWidth = size * 0.025;
    ctx.stroke();
  });

  ctx.restore();
}

function drawWaves(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  baseY: number,
  amplitude: number,
  r: number,
  g: number,
  b: number,
  count: number
): void {
  for (let i = 0; i < count; i++) {
    const waveY = baseY + i * amplitude * 0.6;
    const alpha = 0.06 + (i * 0.03);

    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, waveY);

    const segments = 60;
    const segmentWidth = width / segments;
    for (let j = 0; j <= segments; j++) {
      const x = j * segmentWidth;
      const y = waveY + Math.sin((j / segments) * Math.PI * 2 + i * 0.5) * amplitude * 0.5;
      ctx.lineTo(x, y);
    }

    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
    ctx.fill();
  }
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

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawGoaStamp(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(size * 0.2, size * 0.3);
  ctx.bezierCurveTo(size * 0.1, size * 0.1, size * 0.3, -size * 0.1, size * 0.5, size * 0.1);
  ctx.bezierCurveTo(size * 0.7, size * 0.3, size * 0.9, size * 0.1, size * 0.8, size * 0.3);
  ctx.bezierCurveTo(size * 0.9, size * 0.5, size * 0.7, size * 0.7, size * 0.5, size * 0.6);
  ctx.bezierCurveTo(size * 0.3, size * 0.7, size * 0.1, size * 0.5, size * 0.2, size * 0.3);
  ctx.fill();
  ctx.restore();
}
