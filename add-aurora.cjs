// Add animated aurora layer to every page hero (shared overlay pattern)
const fs = require('fs')
const path = require('path')

let count = 0
function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f)
    if (fs.statSync(p).isDirectory()) walk(p)
    else if (/\.tsx$/.test(f)) {
      let src = fs.readFileSync(p, 'utf8')
      if (src.includes('className="aurora"')) continue
      const before = src
      // hero overlay pattern used across all pages
      src = src.replace(
        /<div className="absolute inset-0 bg-slate-900\/25" \/>/g,
        '<div className="absolute inset-0 bg-slate-900/25" /><div className="aurora" />'
      )
      if (src !== before) {
        fs.writeFileSync(p, src)
        count++
        console.log('aurora:', path.relative(process.cwd(), p))
      }
    }
  }
}
walk(path.join(__dirname, 'src'))
console.log(`\nDone. ${count} files enhanced.`)
