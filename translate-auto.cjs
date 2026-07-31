// Translate all extracted Arabic strings to English -> src/i18n/auto-en.json
const fs = require('fs')
const https = require('https')

const strings = JSON.parse(fs.readFileSync('arabic-strings.json', 'utf8'))
const outFile = 'src/i18n/auto-en.json'
const existing = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : {}

function translate(q) {
  return new Promise((resolve, reject) => {
    const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=en&dt=t&q=' + encodeURIComponent(q)
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      let data = ''
      res.on('data', c => (data += c))
      res.on('end', () => {
        if (res.statusCode !== 200) return reject(new Error('HTTP ' + res.statusCode))
        try {
          const j = JSON.parse(data)
          const text = (j[0] || []).map(seg => seg[0]).join('')
          resolve(text)
        } catch (e) { reject(e) }
      })
    }).on('error', reject)
  })
}

const sleep = ms => new Promise(r => setTimeout(r, ms))

;(async () => {
  const todo = strings.filter(s => !existing[s])
  console.log(`total ${strings.length}, already done ${strings.length - todo.length}, to translate ${todo.length}`)
  let done = 0, fails = 0
  const workers = Array.from({ length: 6 }, async (_, w) => {
    while (todo.length) {
      const s = todo.shift()
      if (!s) break
      try {
        const en = await translate(s)
        if (en) existing[s] = en
        done++
      } catch (e) {
        fails++
        todo.push(s) // retry later
        await sleep(2000)
      }
      if (done % 50 === 0) {
        fs.writeFileSync(outFile, JSON.stringify(existing, null, 1), 'utf8')
        process.stdout.write(`\rdone ${done} fails ${fails}   `)
      }
      await sleep(60)
      if (fails > 300) { console.log('\ntoo many failures, aborting'); process.exit(1) }
    }
  })
  await Promise.all(workers)
  fs.writeFileSync(outFile, JSON.stringify(existing, null, 1), 'utf8')
  console.log(`\nfinished. dictionary size: ${Object.keys(existing).length}`)
})()
