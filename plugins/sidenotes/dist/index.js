// Turns Obsidian Side-Notes HTML spans into single-line spans Quartz can parse,
// and adds a numbered reference marker before each numbered sidenote.
// Multi-line content (e.g. "- item" lists) would otherwise break out of the span.
const SPAN = /<span class="(sidenote|marginnote)((?: [\w-]+)*)">([\s\S]*?)<\/span>/g

export function collapse(src) {
  return src.replace(SPAN, (_, kind, extra, inner) => {
    const body = inner
      // display math inside a sidenote -> one-line inline display-style math
      .replace(/\$\$([\s\S]*?)\$\$/g, (_m, m) => `$\\displaystyle ${m.trim().replace(/\s*\n\s*/g, " ")}$`)
      .trim()
      .split(/\r?\n/)
      .map((l) => l.trim().replace(/^[-*+] /, "• "))
      .filter(Boolean)
      .join("<br>")
    const ref = kind === "sidenote" ? '<sup class="sidenote-ref"></sup>' : ""
    return `${ref}<span class="${kind}${extra}">${body}</span>`
  })
}

// Obsidian tolerates a "> $$" math block inside a callout whose following lines
// lack the "> " prefix; CommonMark ends the quote there and the math breaks.
// Re-prefix those lines until the closing $$.
export function quoteMath(src) {
  const out = []
  let prefix = null
  for (const line of src.split("\n")) {
    if (prefix === null) {
      const m = line.match(/^((?:>\s*)+)\$\$\s*$/)
      if (m) prefix = m[1].replace(/\s*$/, " ")
      out.push(line)
      continue
    }
    const fixed = line.startsWith(">") ? line : prefix + line
    out.push(fixed)
    if (/^(?:>\s*)*\$\$\s*$/.test(fixed)) prefix = null
  }
  return out.join("\n")
}

// A sidenote in a callout title ("> [!def] Title<span class=sidenote>…</span>") would sit
// inside the title's flex row. Keep the number in the title, move the note itself to the
// next line of the callout so it can float into the margin.
export function calloutTitleNotes(src) {
  return src.replace(
    /^((?:>[ \t]*)+)(\[![^\]]+\][+-]?.*?)((?:<span class="(?:sidenote|marginnote)[^"]*">.*?<\/span>)+)(.*)$/gm,
    (_, prefix, head, spans, tail) => `${prefix}${head}${tail}\n${prefix.trimEnd()} ${spans}`,
  )
}

// Equations: like Obsidian, only $$ blocks with \label{...} get a number, in order.
// \label{x} -> \tag{n} plus an anchor; $\ref{x}$ / $\eqref{x}$ -> a "(n)" link to it.
const eqId = (label) => "eq-" + label.replace(/[^\w-]+/g, "-")
export function numberEquations(src) {
  const nums = new Map()
  src = src.replace(/\$\$([\s\S]*?)\$\$/g, (block, inner) => {
    const labels = [...inner.matchAll(/\\label\{([^}]*)\}/g)].map((m) => m[1])
    if (!labels.length) return block
    const n = nums.size + 1
    for (const l of labels) if (!nums.has(l)) nums.set(l, n)
    const body = inner
      .replace(/\r?\n[ \t>]*\\label\{[^}]*\}[ \t]*(?=\r?\n)/g, "") // label alone on a line: drop the line
      .replace(/\\label\{[^}]*\}/g, "")
    // \htmlId gives the anchor (needs KaTeX trust); \tag prints the number at the right.
    const tagged = body.replace(/(\s*(?:>[ \t]*)*)$/, ` \\tag{${n}}$1`)
    return `$$\\htmlId{${eqId(labels[0])}}{}${tagged}$$`
  })
  const ref = (label) => (nums.has(label) ? [nums.get(label), eqId(label)] : null)
  // whole inline math that is just a reference -> markdown link
  src = src.replace(/\$\s*\\(?:eq)?ref\{([^}]*)\}\s*\$/g, (m, l) => {
    const r = ref(l)
    return r ? `[(${r[0]})](#${r[1]})` : m
  })
  // references inside bigger formulas -> KaTeX link
  src = src.replace(/\\(?:eq)?ref\{([^}]*)\}/g, (m, l) => {
    const r = ref(l)
    return r ? `\\href{#${r[1]}}{(${r[0]})}` : m
  })
  return src
}

// Floats in different blocks (a <li> vs a <p>) can overlap; push later ones down.
const layoutScript = `
function snLayout() {
  const prev = {}
  for (const e of document.querySelectorAll("article .sidenote, article .marginnote")) {
    e.style.marginTop = ""
    const side = getComputedStyle(e).float
    if (side === "none" || !e.getClientRects().length) continue // hidden, e.g. folded callout
    const top = e.getBoundingClientRect().top + scrollY
    const min = (prev[side] ?? -Infinity) + 8
    if (top < min) e.style.marginTop = min - top + "px"
    prev[side] = e.getBoundingClientRect().bottom + scrollY
  }
}
// Re-run whenever layout shifts (fonts, KaTeX CSS loading late, resizes, SPA nav).
let snQueued = false
new ResizeObserver(() => {
  if (snQueued) return
  snQueued = true
  requestAnimationFrame(() => { snQueued = false; snLayout() })
}).observe(document.body)
document.addEventListener("nav", snLayout)
`

// The table of contents uses a heading's raw text, so a sidenote in a heading showed up
// as HTML there. Drop sidenotes and any leftover tags from TOC entries.
export function cleanTocText(text) {
  return text
    .replace(/<span class="(?:sidenote|marginnote)[^"]*">[\s\S]*?<\/span>/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim()
}

export const Sidenotes = () => ({
  name: "Sidenotes",
  externalResources() {
    return { js: [{ loadTime: "afterDOMReady", contentType: "inline", script: layoutScript }] }
  },
  htmlPlugins() {
    return [() => (_tree, file) => {
      for (const e of file.data.toc ?? []) e.text = cleanTocText(e.text)
    }]
  },
  textTransform(_ctx, src) {
    if (src.includes("$$")) src = quoteMath(src)
    src = numberEquations(src)
    return src.includes('class="sidenote') || src.includes('class="marginnote')
      ? calloutTitleNotes(collapse(src))
      : src
  },
})
