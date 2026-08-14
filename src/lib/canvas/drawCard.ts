export type CardTheme = "sunburst" | "arambol" | "cyber" | "heritage" | "anjuna";

const CARD_THEMES: Record<CardTheme, {
  name: string;
  posterBg: string;
  posterInk: string;
  posterAccent: string;
  posterPop: string;
  posterPaper: string;
  posterRingInner: string;
  posterRingOuter: string;
  posterBadgeInk: string;
}> = {
  sunburst: {
    name: "HH Goa Sunburst",
    posterBg: "#FFF8DC",
    posterInk: "#00683D",
    posterAccent: "#FFE000",
    posterPop: "#FF087F",
    posterPaper: "#FFFDF1",
    posterRingInner: "#007A46",
    posterRingOuter: "#FF087F",
    posterBadgeInk: "#007A46",
  },
  arambol: {
    name: "Arambol Sunset",
    posterBg: "#FFF0F3",
    posterInk: "#590D22",
    posterAccent: "#FF758F",
    posterPop: "#FF4D6D",
    posterPaper: "#FFFFFF",
    posterRingInner: "#800F2F",
    posterRingOuter: "#FF758F",
    posterBadgeInk: "#FFFFFF",
  },
  cyber: {
    name: "Cyber Beach",
    posterBg: "#053027",
    posterInk: "#00F5D4",
    posterAccent: "#FF007F",
    posterPop: "#00F5D4",
    posterPaper: "#084237",
    posterRingInner: "#00F5D4",
    posterRingOuter: "#FF007F",
    posterBadgeInk: "#FFFFFF",
  },
  heritage: {
    name: "Portuguese Coast",
    posterBg: "#FDFDFD",
    posterInk: "#1D3557",
    posterAccent: "#457B9D",
    posterPop: "#E63946",
    posterPaper: "#F1FAEE",
    posterRingInner: "#1D3557",
    posterRingOuter: "#E63946",
    posterBadgeInk: "#FFFFFF",
  },
  anjuna: {
    name: "Anjuna Midnight",
    posterBg: "#122E23",
    posterInk: "#FFB703",
    posterAccent: "#FB8500",
    posterPop: "#FFB703",
    posterPaper: "#18382C",
    posterRingInner: "#FFB703",
    posterRingOuter: "#FB8500",
    posterBadgeInk: "#051911",
  },
};

export async function drawCard(
  ctx: CanvasRenderingContext2D,
  photoDataUrl: string | null,
  details: {
    name: string;
    role: string;
    title: string;
    handle: string;
    motto?: string;
    squadName?: string;
    teammateName?: string;
    teammateRole?: string;
  },
  width: number,
  height: number,
  theme: CardTheme = "sunburst",
  mode: "solo" | "squad" = "solo"
): Promise<void> {
  const t = CARD_THEMES[theme] || CARD_THEMES.sunburst;
  const margin = width * 0.04;
  const cardX = margin;
  const cardY = margin + width * 0.03;
  const cardW = width - margin * 2;
  const cardH = height - margin * 2 - width * 0.03;
  const radius = width * 0.045;

  ctx.clearRect(0, 0, width, height);

  // Outer Canvas Backdrop Fills
  const skyGradient = ctx.createLinearGradient(0, 0, 0, height);
  skyGradient.addColorStop(0, "#0b3d2f");
  skyGradient.addColorStop(0.6, "#051f18");
  skyGradient.addColorStop(1, "#020d0a");
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, width, height);

  // Top Metallic Lanyard Slot Clip
  const clipW = width * 0.16;
  const clipH = width * 0.035;
  const clipX = (width - clipW) / 2;
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.6)";
  drawRoundedRect(ctx, clipX - 4, margin - 4, clipW + 8, clipH + 8, clipH / 2);
  ctx.fill();
  ctx.fillStyle = t.posterAccent;
  drawRoundedRect(ctx, clipX, margin, clipW, clipH, clipH / 2);
  ctx.fill();
  ctx.restore();

  // Card Outer Shadow & Base Fill
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.55)";
  ctx.shadowBlur = width * 0.06;
  ctx.shadowOffsetY = width * 0.03;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, radius);
  ctx.fillStyle = t.posterBg;
  ctx.fill();
  ctx.restore();

  // Card Border Ring
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, radius);
  ctx.lineWidth = width * 0.008;
  ctx.strokeStyle = t.posterRingInner;
  ctx.stroke();

  // Top Date & Coordinates Bar: "28—31 OCT · GOA" & "HH GOA · 2026"
  const topTextY = cardY + width * 0.06;
  ctx.font = `bold ${width * 0.024}px "Space Mono", monospace`;
  ctx.fillStyle = t.posterPop;
  ctx.textAlign = "left";
  ctx.fillText("28—31 OCT · GOA", cardX + width * 0.05, topTextY);
  ctx.textAlign = "right";
  ctx.fillText("HH GOA · 2026", cardX + cardW - width * 0.05, topTextY);

  // Card Header Display Title: "HACKER HOUSE" with rotated Hindi badge
  const titleY = topTextY + width * 0.08;
  ctx.font = `900 ${width * 0.076}px "Fraunces", serif`;
  ctx.fillStyle = t.posterInk;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("HACKER HOUSE", width / 2 - width * 0.03, titleY);

  // Rotated Hindi Badge next to House Title
  ctx.save();
  ctx.translate(width / 2 + width * 0.32, titleY - width * 0.01);
  ctx.rotate(-0.1);
  drawGoaBadgePill(ctx, 0, 0, width * 0.12, width * 0.055, t.posterPop, t.posterAccent);
  ctx.restore();

  // Tilted Badge Tag on Top Left: "LET'S BUILD!"
  ctx.save();
  ctx.translate(cardX + width * 0.04, titleY - width * 0.02);
  ctx.rotate(-0.2);
  const tagText = mode === "squad" ? "HH SQUAD" : "LET'S BUILD!";
  ctx.font = `900 ${width * 0.022}px "Space Mono", monospace`;
  const tagW = ctx.measureText(tagText).width + width * 0.04;
  const tagH = width * 0.042;
  
  ctx.fillStyle = t.posterAccent;
  drawRoundedRect(ctx, 0, 0, tagW, tagH, 6);
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = t.posterInk;
  ctx.stroke();

  ctx.fillStyle = t.posterBadgeInk;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(tagText, tagW / 2, tagH / 2);
  ctx.restore();

  // Photo Circular Frame
  const photoSize = cardW * (mode === "squad" ? 0.38 : 0.48);
  const photoX = cardX + (cardW - photoSize) / 2;
  const photoY = titleY + width * 0.07;

  // Outer Ring Rings
  ctx.save();
  ctx.beginPath();
  ctx.arc(width / 2, photoY + photoSize / 2, photoSize / 2 + width * 0.012, 0, Math.PI * 2);
  ctx.lineWidth = width * 0.012;
  ctx.strokeStyle = t.posterRingOuter;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(width / 2, photoY + photoSize / 2, photoSize / 2, 0, Math.PI * 2);
  ctx.lineWidth = width * 0.012;
  ctx.strokeStyle = t.posterRingInner;
  ctx.stroke();
  ctx.restore();

  // Photo Circle Clip & Draw
  ctx.save();
  ctx.beginPath();
  ctx.arc(width / 2, photoY + photoSize / 2, photoSize / 2, 0, Math.PI * 2);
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
    ctx.fillStyle = t.posterRingInner;
    ctx.fillRect(photoX, photoY, photoSize, photoSize);
    ctx.fillStyle = t.posterBg;
    ctx.font = `${width * 0.16}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("👤", width / 2, photoY + photoSize / 2 - 10);
    ctx.font = `bold ${width * 0.024}px "Space Mono", monospace`;
    ctx.fillText("UPLOAD PHOTO TO PREVIEW", width / 2, photoY + photoSize / 2 + photoSize * 0.3);
  }
  ctx.restore();

  // Details Paper Box
  const paperX = cardX + width * 0.05;
  const paperY = photoY + photoSize + width * 0.05;
  const paperW = cardW - width * 0.1;
  const paperH = cardY + cardH - paperY - width * 0.1;

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.15)";
  ctx.shadowBlur = width * 0.03;
  ctx.shadowOffsetY = width * 0.02;
  drawRoundedRect(ctx, paperX, paperY, paperW, paperH, width * 0.03);
  ctx.fillStyle = t.posterPaper;
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, paperX, paperY, paperW, paperH, width * 0.03);
  ctx.lineWidth = width * 0.003;
  ctx.strokeStyle = "rgba(0,0,0,0.15)";
  ctx.stroke();

  // NAME Section inside Details Box
  const nameLabelY = paperY + width * 0.04;
  ctx.font = `bold ${width * 0.022}px "Space Mono", monospace`;
  ctx.fillStyle = t.posterInk;
  ctx.textAlign = "left";
  ctx.fillText("NAME", paperX + width * 0.05, nameLabelY);

  const nameValY = nameLabelY + width * 0.045;
  const nameText = (details.name || "YOUR NAME").toUpperCase();
  ctx.font = `900 ${width * 0.048}px "Fraunces", serif`;
  const nameW = ctx.measureText(nameText).width + width * 0.06;
  const nameH = width * 0.065;
  const nameX = paperX + width * 0.04;

  // Name Highlight Pill
  ctx.save();
  ctx.shadowColor = t.posterAccent;
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 4;
  drawRoundedRect(ctx, nameX, nameValY - nameH / 2, nameW, nameH, 8);
  ctx.fillStyle = t.posterAccent;
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, nameX, nameValY - nameH / 2, nameW, nameH, 8);
  ctx.lineWidth = 2;
  ctx.strokeStyle = t.posterInk;
  ctx.stroke();

  ctx.fillStyle = t.posterInk;
  ctx.textBaseline = "middle";
  ctx.fillText(nameText, nameX + width * 0.03, nameValY);

  // STACK & TITLE Columns
  const stackLabelY = nameValY + nameH / 2 + width * 0.045;
  ctx.font = `bold ${width * 0.02}px "Space Mono", monospace`;
  ctx.fillStyle = t.posterInk;
  ctx.fillText("STACK / ROLE", paperX + width * 0.05, stackLabelY);
  ctx.fillText("BUILDER TITLE", paperX + paperW * 0.52, stackLabelY);

  const stackValY = stackLabelY + width * 0.04;
  ctx.font = `700 ${width * 0.028}px "Space Mono", monospace`;
  ctx.fillStyle = t.posterInk;
  ctx.fillText((details.role || "Frontend Engineer").toUpperCase(), paperX + width * 0.05, stackValY);
  ctx.fillText((details.title || "Goa Growth Hacker").toUpperCase(), paperX + paperW * 0.52, stackValY);

  // Card Footer: "BUILD · BEACH · BELONG" & Handle
  const footerY = cardY + cardH - width * 0.035;
  ctx.font = `bold ${width * 0.022}px "Space Mono", monospace`;
  ctx.fillStyle = t.posterInk;
  ctx.textAlign = "left";
  ctx.fillText("BUILD · BEACH · BELONG", cardX + width * 0.05, footerY);

  ctx.textAlign = "right";
  ctx.fillText(details.handle ? `@${details.handle.replace(/^@/, '')}` : "#FrameInGoa", cardX + cardW - width * 0.05, footerY);
}

function drawGoaBadgePill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  bgColor: string,
  textColor: string
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = "#A7004D";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 4;
  drawRoundedRect(ctx, 0, 0, w, h, 6);
  ctx.fillStyle = bgColor;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = textColor;
  ctx.font = `bold ${h * 0.6}px "Baloo 2", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("गोवा", w / 2, h / 2 + 2);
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
