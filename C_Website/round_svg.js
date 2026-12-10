import fs from 'fs';

function roundPaths(fileIn, fileOut) {
    console.log(`Processing ${fileIn}...`);
    let content = fs.readFileSync(fileIn, 'utf8');
    const out = content.replace(/\b(\d+)\.(\d+)\b/g, (match, p1, p2) => {
        // Round to 1 decimal place
        let rounded = Math.round(parseFloat(match) * 10) / 10;
        return rounded.toString();
    });
    fs.writeFileSync(fileOut, out, 'utf8');
    console.log(`Saved ${fileOut}`);
}

roundPaths('public/assets/laptop_1.svg', 'public/assets/laptop_1_min.svg');
roundPaths('public/assets/mobile_4.svg', 'public/assets/mobile_4_min.svg');
