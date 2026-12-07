import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import QRCode from 'qrcode'

const __dirname = dirname(fileURLToPath(import.meta.url))
const brandDir = join(__dirname, '../public/brand')
const url = 'https://djrhue.com'

const webPath = join(brandDir, 'qr.png')
const printPath = join(brandDir, 'qr-print.png')
const svgPath = join(brandDir, 'qr.svg')

const colors = { dark: '#0d0d0d', light: '#ffffff' }

await QRCode.toFile(webPath, url, {
  type: 'png',
  width: 1024,
  margin: 2,
  errorCorrectionLevel: 'H',
  color: colors,
})

await QRCode.toFile(printPath, url, {
  type: 'png',
  width: 2400,
  margin: 4,
  errorCorrectionLevel: 'H',
  color: colors,
})

const svg = await QRCode.toString(url, {
  type: 'svg',
  margin: 4,
  errorCorrectionLevel: 'H',
  color: colors,
})
writeFileSync(svgPath, svg)

console.log(`QR → ${url}`)
console.log(`  web   ${webPath}`)
console.log(`  print ${printPath}`)
console.log(`  svg   ${svgPath}`)
