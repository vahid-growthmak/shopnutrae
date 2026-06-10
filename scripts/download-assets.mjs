import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const ROOT = process.cwd();
const PUB = join(ROOT, 'public');

const assets = [
  // Logos
  ['https://gero.ae/wp-content/uploads/2023/06/1313-Geroprotect-White-Logo.png', 'brand/geroprotect-logo-white.png'],
  ['https://gero.ae/wp-content/uploads/2023/07/1313-Geroprotect-e1690278754868.png', 'brand/geroprotect-logo-mark.png'],
  // Product renders
  ['https://gero.ae/wp-content/uploads/2024/05/Resized-Geroprotect-1-768x1024.webp', 'products/essentials-one.webp'],
  ['https://gero.ae/wp-content/uploads/2024/05/Resized-Geroprotect-2-768x1024.webp', 'products/essentials-two.webp'],
  ['https://gero.ae/wp-content/uploads/2023/07/Pills.png', 'products/pills.png'],
  // Science / benefit icons
  ['https://gero.ae/wp-content/uploads/2023/08/Icon-01.webp', 'icons/icon-01.webp'],
  ['https://gero.ae/wp-content/uploads/2023/08/Icon-02.webp', 'icons/icon-02.webp'],
  ['https://gero.ae/wp-content/uploads/2023/08/Icon-03.webp', 'icons/icon-03.webp'],
  ['https://gero.ae/wp-content/uploads/2023/08/Icon-04.webp', 'icons/icon-04.webp'],
  ['https://gero.ae/wp-content/uploads/2023/08/red-blood-cells-1.png', 'science/red-blood-cells.png'],
  ['https://gero.ae/wp-content/uploads/2023/08/dna-1.png', 'science/dna.png'],
  ['https://gero.ae/wp-content/uploads/2024/05/DNA.png', 'science/dna-large.png'],
  ['https://gero.ae/wp-content/uploads/2023/08/metabolism-1.png', 'science/metabolism.png'],
  ['https://gero.ae/wp-content/uploads/2023/08/trembling-1.png', 'science/cellular.png'],
  ['https://gero.ae/wp-content/uploads/2023/08/HALLMARKS-01.png', 'science/hallmark-01.png'],
  ['https://gero.ae/wp-content/uploads/2023/08/HALLMARKS-02.png', 'science/hallmark-02.png'],
  ['https://gero.ae/wp-content/uploads/2023/08/HALLMARKS-03.png', 'science/hallmark-03.png'],
  ['https://gero.ae/wp-content/uploads/2023/08/HALLMARKS-04.png', 'science/hallmark-04.png'],
  // Favicons
  ['https://gero.ae/wp-content/uploads/2023/07/cropped-Favicon-192x192.jpg', 'seo/favicon-192.jpg'],
  ['https://gero.ae/wp-content/uploads/2023/07/cropped-Favicon-180x180.jpg', 'seo/apple-touch-icon.jpg'],
  ['https://gero.ae/wp-content/uploads/2023/07/cropped-Favicon-32x32.jpg', 'seo/favicon-32.jpg'],
];

async function dl([url, rel]) {
  try {
    const res = await fetch(url);
    if (!res.ok) { console.error('FAIL', res.status, url); return; }
    const buf = Buffer.from(await res.arrayBuffer());
    const dest = join(PUB, rel);
    await mkdir(dirname(dest), { recursive: true });
    await writeFile(dest, buf);
    console.log('OK', rel, (buf.length/1024).toFixed(0)+'KB');
  } catch (e) { console.error('ERR', url, e.message); }
}

// batch 4 at a time
for (let i = 0; i < assets.length; i += 4) {
  await Promise.all(assets.slice(i, i+4).map(dl));
}
console.log('Done.');
