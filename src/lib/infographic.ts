import { BLOG_SITE } from './blog-site';

// Draws a blog infographic in the browser from checked text, so every word and number is exact.
// (Image models often misspell text and figures.) Costs nothing and takes no server time.
export interface InfographicData {
  title: string;
  kind: 'steps' | 'figures';
  points: { label: string; text: string }[];
  source: string;
  altText: string;
}

const WIDTH = 1080; // tall and large-lettered, so it stays readable when a phone shrinks it
const MARGIN = 64;
const FONT = '"Helvetica Neue", Arial, "Noto Sans", sans-serif';
const COLORS = BLOG_SITE.infographic;

export function drawInfographic(data: InfographicData): string {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('This browser cannot draw the infographic');

  const font = (size: number, weight = 400) => { ctx.font = `${weight} ${size}px ${FONT}`; };
  const wrap = (text: string, width: number) => {
    const lines: string[] = [];
    let line = '';
    for (const word of text.split(' ')) {
      const next = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(next).width > width) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    return line ? [...lines, line] : lines;
  };

  // Measure first, so the picture is exactly as tall as its content
  const isSteps = data.kind === 'steps';
  const leftColumn = isSteps ? 116 : 300;
  const textX = MARGIN + leftColumn;
  const textWidth = WIDTH - MARGIN - 36 - textX;

  font(62, 700);
  const titleLines = wrap(data.title, WIDTH - MARGIN * 2);
  const headerHeight = 96 + titleLines.length * 74;

  const rows = data.points.map(point => {
    font(40, 700);
    const labelLines = isSteps ? wrap(point.label, textWidth) : [];
    font(34);
    const textLines = wrap(point.text, textWidth);
    return { point, labelLines, textLines, height: 64 + labelLines.length * 50 + textLines.length * 46 };
  });
  const rowHeights = rows.map(r => Math.max(r.height, 150));
  font(26);
  const sourceLines = wrap(`Source: ${data.source}`, 560);
  const height = headerHeight + 50 + rowHeights.reduce((sum, h) => sum + h + 24, 0) + 60 + sourceLines.length * 36;
  canvas.height = height; // setting the size clears the canvas and resets the font

  ctx.textBaseline = 'middle';
  ctx.fillStyle = COLORS.page;
  ctx.fillRect(0, 0, WIDTH, height);

  ctx.fillStyle = COLORS.header;
  ctx.fillRect(0, 0, WIDTH, headerHeight);
  ctx.fillStyle = COLORS.accent;
  ctx.fillRect(0, headerHeight, WIDTH, 10);
  ctx.fillStyle = COLORS.headerText;
  font(62, 700);
  titleLines.forEach((line, i) => ctx.fillText(line, MARGIN, 48 + 37 + i * 74));

  let y = headerHeight + 50;
  rows.forEach(({ point, labelLines, textLines }, i) => {
    const h = rowHeights[i];
    ctx.beginPath();
    ctx.roundRect(MARGIN, y, WIDTH - MARGIN * 2, h, 20);
    ctx.fillStyle = COLORS.card;
    ctx.fill();
    ctx.strokeStyle = COLORS.line;
    ctx.lineWidth = 2;
    ctx.stroke();

    const middle = y + h / 2;
    if (isSteps) {
      ctx.beginPath();
      ctx.arc(MARGIN + 62, middle, 36, 0, Math.PI * 2);
      ctx.fillStyle = COLORS.accent;
      ctx.fill();
      ctx.fillStyle = COLORS.accentText;
      ctx.textAlign = 'center';
      font(40, 700);
      ctx.fillText(String(i + 1), MARGIN + 62, middle + 2);
    } else {
      // Shrink a long figure until it fits its column
      let size = 60;
      do font(size, 700); while (ctx.measureText(point.label).width > leftColumn - 50 && (size -= 2) > 24);
      ctx.fillStyle = COLORS.accentDark;
      ctx.textAlign = 'center';
      ctx.fillText(point.label, MARGIN + leftColumn / 2 - 6, middle);
    }
    ctx.textAlign = 'left';

    let lineY = middle - (labelLines.length * 50 + textLines.length * 46) / 2 + 25;
    ctx.fillStyle = COLORS.ink;
    font(40, 700);
    for (const line of labelLines) { ctx.fillText(line, textX, lineY); lineY += 50; }
    ctx.fillStyle = COLORS.body;
    font(34);
    for (const line of textLines) { ctx.fillText(line, textX, lineY); lineY += 46; }
    y += h + 24;
  });

  ctx.fillStyle = COLORS.body;
  font(26);
  sourceLines.forEach((line, i) => ctx.fillText(line, MARGIN, y + 34 + i * 36));
  ctx.textAlign = 'right';
  ctx.fillStyle = COLORS.accentDark;
  font(28, 700);
  ctx.fillText(BLOG_SITE.domain, WIDTH - MARGIN, y + 34);

  return canvas.toDataURL('image/png');
}
