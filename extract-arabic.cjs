// Extract every unique hardcoded Arabic string from src/ (literals + JSX text)
const fs = require('fs')
const path = require('path')

const strings = new Map() // str -> count
function add(s) {
  s = s.replace(/\s+/g, ' ').trim()
  if (!s || !/[\u0600-\u06FF]/.test(s)) return
  strings.set(s, (strings.get(s) || 0) + 1)
}

function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f)
    if (fs.statSync(p).isDirectory()) walk(p)
    else if (/\.tsx?$/.test(f)) {
      const src = fs.readFileSync(p, 'utf8')
      // single/double-quoted literals containing Arabic
      for (const m of src.matchAll(/'([^'\\\n]*[\u0600-\u06FF][^'\\\n]*)'/g)) add(m[1])
      for (const m of src.matchAll(/"([^"\\\n]*[\u0600-\u06FF][^"\\\n]*)"/g)) add(m[1])
      // template literal segments containing Arabic
      for (const m of src.matchAll(/`([^`$\\\n]*[\u0600-\u06FF][^`$\\\n]*)`/g)) add(m[1])
      // JSX text nodes containing Arabic (incl. multiline)
      for (const m of src.matchAll(/>([^<>{}\n]*[\u0600-\u06FF][^<>{}\n]*)</g)) add(m[1])
      for (const m of src.matchAll(/>([^<>{}]*[\u0600-\u06FF][^<>{}]*)</g)) add(m[1])
      // JSX text fragments split by {expr}
      for (const m of src.matchAll(/>([^<>{}\n]*[\u0600-\u06FF][^<>{}\n]*)\{/g)) add(m[1])
      for (const m of src.matchAll(/\}([^<>{}\n]*[\u0600-\u06FF][^<>{}\n]*)</g)) add(m[1])
      for (const m of src.matchAll(/\}([^<>{}\n]*[\u0600-\u06FF][^<>{}\n]*)\{/g)) add(m[1])
    }
  }
}
walk(path.join(__dirname, 'src'))

const sorted = [...strings.keys()].sort()
fs.writeFileSync('arabic-strings.json', JSON.stringify(sorted, null, 1), 'utf8')
console.log('unique strings:', sorted.length)
