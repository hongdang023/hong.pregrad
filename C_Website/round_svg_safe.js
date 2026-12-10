import fs from 'fs';

function roundPaths(fileIn, fileOut) {
    console.log(`Processing ${fileIn}...`);
    let content = fs.readFileSync(fileIn, 'utf8');
    
    // Only replace inside d="..."
    const out = content.replace(/d="([^"]+)"/g, (match, p1) => {
        // Now process the path string
        const roundedPath = p1.replace(/\b(\d+)\.(\d+)\b/g, (numMatch, intPart, decPart) => {
            // Keep at most 2 decimal places to be safe
            let dec = decPart.substring(0, 2);
            // If it ends up being .00 we can just omit it, but let's keep it simple
            if (dec === '00' || dec === '0') return intPart;
            return `${intPart}.${dec}`;
        });
        return `d="${roundedPath}"`;
    });
    
    fs.writeFileSync(fileOut, out, 'utf8');
    console.log(`Saved ${fileOut}`);
}

roundPaths('public/assets/laptop_1.svg', 'public/assets/laptop_1_min.svg');
roundPaths('public/assets/mobile_4.svg', 'public/assets/mobile_4_min.svg');
