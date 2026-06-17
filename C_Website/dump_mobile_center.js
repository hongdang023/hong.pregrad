import fs from 'fs';

const buffer = fs.readFileSync("public/assets/video_frame_4.ppm");
let offset = 0;
function readLine() {
  let line = '';
  while (offset < buffer.length) {
    const char = String.fromCharCode(buffer[offset++]);
    if (char === '\n') break;
    line += char;
  }
  return line.trim();
}

const format = readLine();
let sizeLine = readLine();
while (sizeLine.startsWith('#')) sizeLine = readLine();
const [widthStr, heightStr] = sizeLine.split(/\s+/);
const width = parseInt(widthStr, 10);
const height = parseInt(heightStr, 10);
let maxValLine = readLine();
while (maxValLine.startsWith('#')) maxValLine = readLine();

const dataOffset = offset;
console.log(`Mobile PPM: ${width}x${height}`);

// Print colors at x = 180 (center), y from 450 to 580
console.log("Colors at x=180, y=450-580:");
for (let y = 450; y < 580; y += 10) {
  const idx = dataOffset + (y * width + 180) * 3;
  if (idx + 2 < buffer.length) {
    console.log(`y=${y} -> rgb(${buffer[idx]}, ${buffer[idx+1]}, ${buffer[idx+2]})`);
  }
}
