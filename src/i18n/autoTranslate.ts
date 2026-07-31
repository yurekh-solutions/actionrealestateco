// Runtime auto-translation layer: when the user switches to English, every
// hardcoded Arabic text node / attribute is swapped using the generated
// dictionary (auto-en.json). Switching back to Arabic restores the originals.
import dict from './auto-en.json'

const map = dict as Record<string, string>

// strong maps so we can iterate & restore when switching back to Arabic
const translatedTexts = new Map<Text, string>()
const translatedAttrs = new Map<Element, Record<string, string>>()
let observer: MutationObserver | null = null
let enabled = false

const AR = /[\u0600-\u06FF]/
const ATTRS = ['placeholder', 'alt', 'title', 'aria-label', 'content']

function lookup(raw: string): string | undefined {
  return map[raw.replace(/\s+/g, ' ').trim()]
}

function translateText(node: Text) {
  const raw = node.nodeValue
  if (!raw || !AR.test(raw)) return
  if (node.parentElement?.closest('[data-no-translate]')) return
  const en = lookup(raw)
  if (en) {
    if (!translatedTexts.has(node)) translatedTexts.set(node, raw)
    const lead = raw.match(/^\s*/)![0]
    const trail = raw.match(/\s*$/)![0]
    node.nodeValue = lead + en + trail
  }
}

function translateAttrs(el: Element) {
  if (el.closest('[data-no-translate]')) return
  for (const attr of ATTRS) {
    const v = el.getAttribute(attr)
    if (!v || !AR.test(v)) continue
    const en = lookup(v)
    if (en) {
      const saved = translatedAttrs.get(el) || {}
      if (!(attr in saved)) { saved[attr] = v; translatedAttrs.set(el, saved) }
      el.setAttribute(attr, en)
    }
  }
}

function walk(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) { translateText(root as Text); return }
  if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_FRAGMENT_NODE) return
  if (root.nodeType === Node.ELEMENT_NODE) translateAttrs(root as Element)
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT)
  let n: Node | null
  while ((n = tw.nextNode())) {
    if (n.nodeType === Node.TEXT_NODE) translateText(n as Text)
    else translateAttrs(n as Element)
  }
}

export function enableAutoTranslate() {
  if (enabled) return
  enabled = true
  walk(document.body)
  if (document.title && AR.test(document.title)) {
    const en = lookup(document.title)
    if (en) document.title = en
  }
  observer = new MutationObserver(muts => {
    for (const m of muts) {
      if (m.type === 'childList') m.addedNodes.forEach(n => walk(n))
      // React may rewrite a text node back to Arabic on re-render — re-translate.
      // English replacements contain no Arabic chars, so this never loops.
      else if (m.type === 'characterData' && m.target.nodeType === Node.TEXT_NODE) translateText(m.target as Text)
    }
  })
  observer.observe(document.body, { childList: true, subtree: true, characterData: true })
}

export function disableAutoTranslate() {
  if (!enabled) return
  enabled = false
  observer?.disconnect()
  observer = null
  for (const [node, original] of translatedTexts) {
    if (node.isConnected) node.nodeValue = original
  }
  translatedTexts.clear()
  for (const [el, attrs] of translatedAttrs) {
    if (el.isConnected) for (const [attr, v] of Object.entries(attrs)) el.setAttribute(attr, v)
  }
  translatedAttrs.clear()
}
