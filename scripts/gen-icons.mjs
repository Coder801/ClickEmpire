/**
 * Generates solid-color PNG icons for the PWA manifest.
 * Uses only Node.js built-ins — no extra dependencies.
 */
import { deflateSync } from 'node:zlib'
import { writeFileSync, mkdirSync } from 'node:fs'

const CRC_TABLE = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c
  }
  return t
})()

function crc32(buf) {
  let c = 0xffffffff
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const typeBytes = Buffer.from(type, 'ascii')
  const len = Buffer.allocUnsafe(4)
  len.writeUInt32BE(data.length)
  const crcVal = Buffer.allocUnsafe(4)
  crcVal.writeUInt32BE(crc32(Buffer.concat([typeBytes, data])))
  return Buffer.concat([len, typeBytes, data, crcVal])
}

function createPng(size, bg, fg, fgMarginRatio = 0.22) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 2 // colour type: RGB

  const margin = Math.round(size * fgMarginRatio)
  const rowLen = 1 + size * 3
  const raw = Buffer.allocUnsafe(rowLen * size)

  for (let y = 0; y < size; y++) {
    raw[y * rowLen] = 0 // filter: None
    for (let x = 0; x < size; x++) {
      const inFg =
        x >= margin && x < size - margin && y >= margin && y < size - margin
      const [r, g, b] = inFg ? fg : bg
      const i = y * rowLen + 1 + x * 3
      raw[i] = r
      raw[i + 1] = g
      raw[i + 2] = b
    }
  }

  const idat = deflateSync(raw, { level: 1 })

  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

// dark bg #0d0e14, accent purple #aa3bff
const BG = [13, 14, 20]
const ACCENT = [170, 59, 255]

mkdirSync('public', { recursive: true })
writeFileSync('public/pwa-192x192.png', createPng(192, BG, ACCENT))
writeFileSync('public/pwa-512x512.png', createPng(512, BG, ACCENT))
writeFileSync('public/apple-touch-icon.png', createPng(180, BG, ACCENT))

console.log('PWA icons generated → public/')
