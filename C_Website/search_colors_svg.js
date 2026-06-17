import fs from 'fs';

const content = fs.readFileSync("public/assets/laptop_1.svg", 'utf8');

// Find all color patterns like fill="#XXXXXX" or fill="rgb(...)" or stroke="..."
const hexRegex = /#([a-fA-F0-9]{6}|[a-fA-F0-9]{3})\b/g;
const rgbRegex = /rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)/g;

const uniqueHex = new Set();
let match;

while ((match = hexRegex.exec(content)) !== null) {
  uniqueHex.add(match[0].toLowerCase());
}

const uniqueRgb = new Set();
while ((match = rgbRegex.exec(content)) !== null) {
  uniqueRgb.add(match[0]);
}

console.log("Unique HEX Colors found:");
console.log(Array.from(uniqueHex).slice(0, 50));

console.log("\nUnique RGB Colors found:");
console.log(Array.from(uniqueRgb).slice(0, 50));
