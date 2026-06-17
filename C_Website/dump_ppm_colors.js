import fs from 'fs';

const buffer = fs.readFileSync("public/assets/video_last_frame_mobile.ppm");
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

// Let's print out the colors of some pixels at y=height/2, x from 0 to width
console.log("Colors at middle y:");
const centerY = Math.floor(height / 2);
for (let x = 0; x < width; x += 30) {
  const idx = dataOffset + (centerY * width + x) * 3;
  if (idx + 2 < buffer.length) {
    console.log(`x=${x}, y=${centerY} -> rgb(${buffer[idx]}, ${buffer[idx+1]}, ${buffer[idx+2]})`);
  }
}
