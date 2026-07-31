// One-off: optimize all Unsplash image URLs for fast loading
// - Caps widths (1920/1600 -> 1200, 1200+ -> 900)
// - Lowers quality to 70 (visually identical, much smaller)
// - Adds auto=format so Unsplash serves WebP/AVIF
const fs = require('fs')
const path = require('path')

let files = 0
let urls = 0

function optimize(src) {
  return src.replace(/images\.unsplash\.com\/([^"'\s?]+)\?([^"'\s]*)/g, (m, base, qs) => {
    const params = new URLSearchParams(qs)
    let w = parseInt(params.get('w') || '800', 10)
    if (w >= 1600) w = 1200
    else if (w >= 1200) w = 900
    else if (w >= 800) w = 700
    params.set('w', String(w))
    let q = parseInt(params.get('q') || '80', 10)
    if (q > 70) q = 70
    params.set('q', String(q))
    params.set('auto', 'format')
    urls++
    return `images.unsplash.com/${base}?${params.toString()}`
  })
}

function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f)
    const stat = fs.statSync(p)
    if (stat.isDirectory()) walk(p)
    else if (/\.(tsx|ts)$/.test(f)) {
      const before = fs.readFileSync(p, 'utf8')
      const after = optimize(before)
      if (after !== before) {
        fs.writeFileSync(p, after)
        files++
        console.log('optimized:', path.relative(process.cwd(), p))
      }
    }
  }
}

walk(path.join(__dirname, 'src'))
console.log(`\nDone. ${urls} image URLs optimized across ${files} files.`)
