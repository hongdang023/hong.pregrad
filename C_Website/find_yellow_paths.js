import fs from 'fs';

const yellowColors = ['#e9b50a', '#ffde59', '#fdc203', '#ffbf00', '#f7bf3e'];

function findYellowPaths(svgPath) {
  if (!fs.existsSync(svgPath)) {
    console.log(`File ${svgPath} does not exist!`);
    return;
  }
  
  console.log(`=== Scanning ${svgPath} ===`);
  const content = fs.readFileSync(svgPath, 'utf8');
  
  // Find all path or rect tags
  const tagRegex = /<(path|rect|ellipse|circle|g)\b[^>]*>/gi;
  let match;
  
  while ((match = tagRegex.exec(content)) !== null) {
    const tag = match[0];
    // Check if tag contains any of the yellow colors
    const hasYellow = yellowColors.some(color => tag.toLowerCase().includes(color.toLowerCase()));
    
    if (hasYellow) {
      const id = tag.match(/id="([^"]+)"/);
      const fill = tag.match(/fill="([^"]+)"/);
      const d = tag.match(/d="([^"]+)"/);
      const transform = tag.match(/transform="([^"]+)"/);
      
      console.log(`Tag: <${match[1]}>`);
      if (id) console.log(`  id: ${id[1]}`);
      if (fill) console.log(`  fill: ${fill[1]}`);
      if (transform) console.log(`  transform: ${transform[1]}`);
      if (d) console.log(`  d: ${d[1].slice(0, 50)}...`);
      console.log();
    }
  }
}

findYellowPaths("public/assets/laptop_1.svg");
findYellowPaths("public/assets/mobile_4.svg");
