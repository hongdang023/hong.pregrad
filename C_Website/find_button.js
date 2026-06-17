import fs from 'fs';
import path from 'path';

function findYellowButton(ppmPath) {
  if (!fs.existsSync(ppmPath)) {
    console.log(`File ${ppmPath} does not exist!`);
    return;
  }

  const buffer = fs.readFileSync(ppmPath);
  
  // Parse PPM Header
  // The header looks like:
  // P6
  // [optional comments starting with #]
  // width height
  // max_val
  
  let offset = 0;
  
  function readLine() {
    let line = '';
    while (offset < buffer.length) {
      const char = String.fromCharCode(buffer[offset++]);
      if (char === '\n') {
        break;
      }
      line += char;
    }
    return line.trim();
  }
  
  const format = readLine();
  if (format !== 'P6') {
    console.log(`Unsupported PPM format: ${format}. Must be P6.`);
    return;
  }
  
  let sizeLine = readLine();
  while (sizeLine.startsWith('#')) {
    sizeLine = readLine();
  }
  
  const [widthStr, heightStr] = sizeLine.split(/\s+/);
  const width = parseInt(widthStr, 10);
  const height = parseInt(heightStr, 10);
  
  let maxValLine = readLine();
  while (maxValLine.startsWith('#')) {
    maxValLine = readLine();
  }
  
  const maxVal = parseInt(maxValLine, 10);
  
  // The rest is raw RGB bytes
  const dataOffset = offset;
  console.log(`PPM parsed: ${width}x${height}, max_val=${maxVal}, data starts at offset ${dataOffset}`);
  
  const matchingPixels = [];
  const startY = Math.floor(height * 0.7);
  
  for (let y = startY; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = dataOffset + (y * width + x) * 3;
      if (idx + 2 < buffer.length) {
        const r = buffer[idx];
        const g = buffer[idx + 1];
        const b = buffer[idx + 2];
        
        // Match condition for yellow color (very broad range)
        if (r > 200 && g > 150 && b < 120 && r > g && g > b) {
          matchingPixels.push({ x, y });
        }
      }
    }
  }
  
  // Debug mobile center colors
  if (ppmPath.includes('mobile')) {
    console.log("Analyzing all colors in bottom half of mobile:");
    const colors = [];
    for (let y = Math.floor(height * 0.5); y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = dataOffset + (y * width + x) * 3;
        if (idx + 2 < buffer.length) {
          const r = buffer[idx];
          const g = buffer[idx + 1];
          const b = buffer[idx + 2];
          // Look for yellow-ish colors: r > 180, g > 130, b < 150
          if (r > 180 && g > 130 && b < 150 && r > g) {
            colors.push({ x, y, r, g, b });
          }
        }
      }
    }
    console.log(`Found ${colors.length} yellow-ish pixels in mobile PPM.`);
    if (colors.length > 0) {
      const minX = Math.min(...colors.map(p => p.x));
      const maxX = Math.max(...colors.map(p => p.x));
      const minY = Math.min(...colors.map(p => p.y));
      const maxY = Math.max(...colors.map(p => p.y));
      console.log(`Yellow bounds in mobile: X [${minX}, ${maxX}], Y [${minY}, ${maxY}]`);
      console.log(`Center in mobile: X=${(minX + maxX)/2} (${((minX + maxX)/2/width*100).toFixed(2)}%), Y=${(minY + maxY)/2} (${((minY + maxY)/2/height*100).toFixed(2)}%)`);
    }
  }
  
  if (matchingPixels.length === 0) {
    console.log(`No yellow pixels found in ${ppmPath}!`);
    return;
  }
  
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of matchingPixels) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  
  const centerX = (minX + maxX) / 2;
  const centerY = (minY + maxY) / 2;
  
  const btnWidth = maxX - minX;
  const btnHeight = maxY - minY;
  
  console.log(`=== Image: ${ppmPath} (${width}x${height}) ===`);
  console.log(`Yellow Button Bounds: X [${minX}, ${maxX}], Y [${minY}, ${maxY}]`);
  console.log(`Center: X=${centerX} (${(centerX/width*100).toFixed(2)}%), Y=${centerY} (${(centerY/height*100).toFixed(2)}%)`);
  console.log(`Button Size: W=${btnWidth} (${(btnWidth/width*100).toFixed(2)}%), H=${btnHeight} (${(btnHeight/height*100).toFixed(2)}%)`);
  console.log(`CSS placement: left: ${(centerX/width*100).toFixed(2)}%; top: ${(centerY/height*100).toFixed(2)}%; width: ${(btnWidth/width*100).toFixed(2)}%; height: ${(btnHeight/height*100).toFixed(2)}%;`);
  console.log();
}

findYellowButton("public/assets/video_last_frame.ppm");
findYellowButton("public/assets/video_last_frame_mobile.ppm");
findYellowButton("public/assets/video_frame_4.ppm");
findYellowButton("public/assets/video_frame_2.ppm");
