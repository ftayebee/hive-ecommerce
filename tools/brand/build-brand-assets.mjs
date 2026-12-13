// Regenerates the site's and the admin's logo and favicon files from the brand masters.
// Usage: node tools/brand/build-brand-assets.mjs <folder with HiveEcommerce-Logo.png and Hive-Favicon.png>
import { mkdir } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('usage: node tools/brand/build-brand-assets.mjs <brand folder>')
  process.exit(1)
}
const LOGO = join(src, 'HiveEcommerce-Logo.png')
const MARK = join(src, 'Hive-Favicon.png')
const root = resolve(import.meta.dirname, '../..')
const site = join(root, 'public')
const admin = join(root, 'admin/public')
const LIGHT = [244, 247, 242] // --color-paper; replaces the dark "Hive" lettering on dark backgrounds

const png = s => s.png({ compressionLevel: 9, palette: false })

async function lightVariant(height, out) {
  const { data, info } = await sharp(LOGO).resize({ height }).raw().ensureAlpha().toBuffer({ resolveWithObject: true })
  for (let i = 0; i < data.length; i += 4) {
    if (data[i] < 90 && data[i + 1] < 90 && data[i + 2] < 90) {
      data[i] = LIGHT[0]; data[i + 1] = LIGHT[1]; data[i + 2] = LIGHT[2]
    }
  }
  await png(sharp(data, { raw: info })).toFile(out)
}

await mkdir(join(site, 'brand'), { recursive: true })
// Header/footer logo at 2x for a 40px display height.
await png(sharp(LOGO).resize({ height: 80 })).toFile(join(site, 'brand/hive-ecommerce-logo.png'))
await lightVariant(80, join(site, 'brand/hive-ecommerce-logo-light.png'))
// Organization logo for structured data (Google wants >= 112px, a plain image).
await png(sharp(LOGO).resize({ width: 600 })).toFile(join(site, 'logo.png'))

for (const dir of [site, admin]) {
  await png(sharp(MARK).resize(48, 48)).toFile(join(dir, 'favicon.png'))
  await png(sharp(MARK).resize(192, 192)).toFile(join(dir, 'icon-192.png'))
}
// iOS ignores transparency (shows black), so the touch icon sits on white with a margin.
await png(
  sharp({ create: { width: 180, height: 180, channels: 4, background: '#ffffff' } })
    .composite([{ input: await sharp(MARK).resize(150, 150).png().toBuffer(), gravity: 'centre' }]),
).toFile(join(site, 'apple-touch-icon.png'))
// Admin sidebar/login mark (2x for 28px).
await png(sharp(MARK).resize(64, 64)).toFile(join(admin, 'hive-mark.png'))
console.log('brand assets written')
