import sharp from 'sharp';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join, extname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

// 1. Download and convert client-bharat-grandeur-homes.webp -> client-bharat-grandeur-homes.webp
const srcUrl = 'https://ecomgrow.in/client-bharat-grandeur-homes.webp';
const destPath = join(__dirname, 'public', 'client-bharat-grandeur-homes.webp');

try {
  const res = await fetch(srcUrl);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  await sharp(buffer).webp({ quality: 90 }).toFile(destPath);
  console.log('Downloaded + converted: client-bharat-grandeur-homes.webp -> client-bharat-grandeur-homes.webp');
} catch (err) {
  // Fallback to local file
  try {
    await sharp(join(__dirname, 'public', 'client-bharat-grandeur-homes.webp'))
      .webp({ quality: 90 })
      .toFile(destPath);
    console.log('Converted (local): client-bharat-grandeur-homes.webp -> client-bharat-grandeur-homes.webp');
  } catch (localErr) {
    console.error('FAILED conversion:', err.message);
  }
}

// 2. Patch ClientsPage.tsx directly — remove bad entries, fix image reference
const clientsPagePath = join(__dirname, 'src', 'pages', 'ClientsPage.tsx');
let content = readFileSync(clientsPagePath, 'utf8');
const original = content;

// Remove the 3 bad client entries (those using BharatGrandeurHomes_(2), BharatGrandeurHomes_(3),
// the duplicate BeFunky-design-40-2-copy-150x150.png "Bharat Grandeur Homes", and fix (1).png reference)

// Entry: SoundSkins with BharatGrandeurHomes_(3).png
content = content.replace(
  /\s*\{\s*\n\s*name:\s*['"]SoundSkins['"]\s*,\s*\n\s*category:\s*\['Others'\]\s*,\s*\n\s*logoImg:\s*['"]\/BharatGrandeurHomes_\(3\)\.png['"]\s*,\s*\n\s*bgColor:\s*['"]#FFFFFF['"]\s*,\s*\n\s*\},/,
  ''
);

// Entry: Bharat Grandeur Homes with client-bharat-grandeur-homes.webp -> fix to client-bharat-grandeur-homes.webp
content = content.replace(
  '/client-bharat-grandeur-homes.webp',
  '/client-bharat-grandeur-homes.webp'
);

// Entry: GoHigh with BharatGrandeurHomes_(2).png
content = content.replace(
  /\s*\{\s*\n\s*name:\s*['"]GoHigh['"]\s*,\s*\n\s*category:\s*\['Others'\]\s*,\s*\n\s*logoImg:\s*['"]\/BharatGrandeurHomes_\(2\)\.png['"]\s*,\s*\n\s*bgColor:\s*['"]#FFFFFF['"]\s*,\s*\n\s*\},/,
  ''
);

// Entry: duplicate Bharat Grandeur Homes with BeFunky-design-40-2-copy-150x150.png
content = content.replace(
  /\s*\{\s*\n\s*name:\s*['"]Bharat Grandeur Homes['"]\s*,\s*\n\s*category:\s*\['Others'\]\s*,\s*\n\s*logoImg:\s*['"]\/BeFunky-design-40-2-copy-150x150\.png['"]\s*,\s*\n\s*bgColor:\s*['"]#FFFFFF['"]\s*,\s*\n\s*\},/,
  ''
);

if (content !== original) {
  writeFileSync(clientsPagePath, content, 'utf8');
  console.log('Updated: src/pages/ClientsPage.tsx');
} else {
  console.log('No changes needed in ClientsPage.tsx');
}

// 3. Replace remaining client-bharat-grandeur-homes.webp references in all other source files
const EXTS = new Set(['.html', '.js', '.jsx', '.ts', '.tsx', '.css']);

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === 'node_modules' || entry === 'dist') continue;
      files.push(...walk(full));
    } else if (EXTS.has(extname(entry))) {
      files.push(full);
    }
  }
  return files;
}

let totalReplacements = 0;
const updatedFiles = [];

for (const file of walk(__dirname)) {
  if (file === clientsPagePath) continue; // already handled above
  let fc = readFileSync(file, 'utf8');
  const count = fc.split('client-bharat-grandeur-homes.webp').length - 1;
  if (count > 0) {
    fc = fc.replaceAll('client-bharat-grandeur-homes.webp', 'client-bharat-grandeur-homes.webp');
    writeFileSync(file, fc, 'utf8');
    const rel = file.replace(__dirname + '/', '');
    console.log(`Updated: ${rel} (${count} replacement(s))`);
    updatedFiles.push(rel);
    totalReplacements += count;
  }
}

console.log(`\nDone. ${updatedFiles.length + 1} file(s) updated, ${totalReplacements + 1} total replacement(s).`);
