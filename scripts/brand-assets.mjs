// Draws the app icons and the logo downloads from src/lib/brand.ts.
// Run `bun run brand` after changing the mark or a colour, and commit the result.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import sharp from 'sharp'
import { COLORS, glyphSvg, MARK } from '../src/lib/brand.ts'

const { ink, paper, acid, acidDeep } = COLORS

/** The mark on an acid tile, like the GitHub avatar. `radius` 0 lets the system round it. */
const tile = (radius, scale) => {
  const offset = (100 - 100 * scale) / 2
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="${radius}" fill="${acid}"/><g transform="translate(${offset} ${offset}) scale(${scale})">${glyphSvg(MARK, ink, ink)}</g></svg>\n`
}
const mark = (fg, accent) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${glyphSvg(MARK, fg, accent)}</svg>\n`

const png = (svg, size) => sharp(Buffer.from(svg), { density: 72 * Math.ceil(size / 100) }).resize(size, size).png({ compressionLevel: 9 }).toBuffer()

/** An .ico that holds PNG images. */
const ico = (images) => {
  const header = Buffer.alloc(6 + images.length * 16)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = header.length
  images.forEach(({ size, data }, i) => {
    const at = 6 + i * 16
    header.writeUInt8(size, at)
    header.writeUInt8(size, at + 1)
    header.writeUInt16LE(1, at + 4)
    header.writeUInt16LE(32, at + 6)
    header.writeUInt32LE(data.length, at + 8)
    header.writeUInt32LE(offset, at + 12)
    offset += data.length
  })
  return Buffer.concat([header, ...images.map((i) => i.data)])
}

const write = (file, data) => {
  writeFileSync(file, data)
  console.log(file)
}

const APP = join('src', 'app')
const BRAND = join('public', 'brand')
mkdirSync(BRAND, { recursive: true })

const rounded = tile(22, 0.66)
const square = tile(0, 0.6)

write(join(APP, 'icon.svg'), rounded)
write(join(APP, 'apple-icon.png'), await png(square, 180))
write(
  join(APP, 'favicon.ico'),
  ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(tile(20, 0.74), size) })))),
)

write(join(BRAND, 'vitus-labs-icon.svg'), rounded)
write(join(BRAND, 'vitus-labs-icon.png'), await png(rounded, 512))
write(join(BRAND, 'vitus-labs-icon-192.png'), await png(rounded, 192))
write(join(BRAND, 'vitus-labs-icon-maskable.png'), await png(tile(0, 0.54), 512))
write(join(BRAND, 'vitus-labs-mark-dark.svg'), mark(paper, acid))
write(join(BRAND, 'vitus-labs-mark-light.svg'), mark(ink, acidDeep))
