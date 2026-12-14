#!/usr/bin/env node
// Copy only the vault notes marked `publish: true` into content/notes/.
// The vault itself never enters this repo; content/notes/ is regenerated each run.
//
//   npm run publish-notes            # vault defaults to ~/personal/brainrot
//   VAULT=/path/to/vault npm run publish-notes
//
// Embedded images/PDFs (![[x.png]], ![](x.png)) of published notes are copied too.
import fs from "node:fs"
import path from "node:path"
import os from "node:os"
import { execFileSync } from "node:child_process"

const VAULT = process.env.VAULT ?? path.join(os.homedir(), "personal/brainrot")
const OUT = path.resolve(import.meta.dirname, "../content/notes")
const SKIP_DIRS = new Set(["Templates", "node_modules"])

export function isPublished(src) {
  const fm = src.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  // Obsidian writes `publish: true` for a checkbox property, `publish: "true"` for a text one.
  return !!fm && /^publish:\s*(["']?)(true|yes)\1\s*$/im.test(fm[1])
}

export function embeds(src) {
  const out = new Set()
  for (const m of src.matchAll(/!\[\[([^\]|#]+)(?:[|#][^\]]*)?\]\]/g)) out.add(m[1].trim())
  for (const m of src.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g))
    if (!/^[a-z]+:/i.test(m[1])) out.add(decodeURIComponent(m[1]))
  // only files with a non-markdown extension (note embeds stay links)
  return [...out].filter((e) => path.extname(e) && path.extname(e) !== ".md")
}

// Remove private parts before anything is copied into the (public) repo:
//   <!-- private --> ... <!-- /private -->   (markers are invisible in Obsidian; unclosed = to end of note)
//   > [!private] ... callouts (the whole callout)
// Returns { src, removed } where removed counts the sections taken out.
export function stripPrivate(src) {
  let removed = 0
  src = src.replace(/<!--\s*private\s*-->[\s\S]*?(?:<!--\s*\/private\s*-->|$)/gi, () => (removed++, ""))
  const out = []
  let inCallout = false
  for (const line of src.split("\n")) {
    if (/^>\s*\[!private\][+-]?/i.test(line)) { inCallout = true; removed++; continue }
    if (inCallout && /^>/.test(line)) continue
    inCallout = false
    out.push(line)
  }
  return { src: out.join("\n"), removed }
}

// Manual citations: "[1]" / "[1, 3]" in the text link to the "[1] ..." line under a
// "References" (or "Bibliography") heading. Each entry gets its own paragraph and anchor.
export function linkReferences(src) {
  const h = src.match(/^(#{1,6})[ \t]+(?:references|bibliography)[ \t]*$/im)
  if (!h) return { src, linked: 0 }
  const head = src.slice(0, h.index), tail = src.slice(h.index)
  const nums = new Set()
  const refs = tail.replace(/^\[(\d+)\][ \t]+(.*)$/gm, (_, n, rest) => {
    nums.add(n)
    return `\n<span id="ref-${n}" class="ref-anchor"></span>[${n}] ${rest}\n`
  }).replace(/\n{3,}/g, "\n\n")
  let linked = 0
  // leave math, code and wikilinks alone
  const body = head.split(/(```[\s\S]*?```|\$\$[\s\S]*?\$\$|\$[^$\n]+\$|`[^`\n]*`|\[\[[^\]]*\]\])/).map((part, i) =>
    i % 2 ? part : part.replace(/(?<![\[!\]\\])\[(\d+(?:\s*[,–-]\s*\d+)*)\](?![\](:])/g, (m, inner) => {
      if (!inner.match(/\d+/g).every((n) => nums.has(n))) return m
      linked++
      return "[" + inner.replace(/\d+/g, (n) => `<a class="citation" href="#ref-${n}">${n}</a>`) + "]"
    }),
  ).join("")
  return { src: body + refs, linked }
}

// "Mechanisms of (mis)allocating Credit.md" -> "mechanisms-of-mis-allocating-credit"
export function kebab(name) {
  return name
    .replace(/\.md$/i, "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "") // strip accents
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

// Give the published copy a /notes/<kebab-name> address unless the note sets its own permalink.
export function withPermalink(src, name) {
  const fm = src.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (fm && /^permalink:/im.test(fm[1])) return src
  const line = `permalink: notes/${kebab(name)}`
  return fm ? src.replace(/^---\r?\n/, `---\n${line}\n`) : `---\n${line}\n---\n${src}`
}

// Record when the vault note was last edited (day precision) as `modified`, which Quartz
// shows as the page date. A `modified:` the note sets itself wins.
export function withModified(src, date) {
  const fm = src.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (fm && /^modified:/im.test(fm[1])) return src
  const line = `modified: ${date.toISOString().slice(0, 10)}`
  return fm ? src.replace(/^---\r?\n/, `---\n${line}\n`) : `---\n${line}\n---\n${src}`
}

// Short human summary of how a note changed, e.g. "+12/-3 lines; highlight on; tags +game-theory".
export function describeChange(oldSrc, newSrc) {
  const split = (s) => {
    const m = s.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
    return { fm: m?.[1] ?? "", body: m ? s.slice(m[0].length) : s }
  }
  const a = split(oldSrc), b = split(newSrc)
  const parts = []

  const oldLines = a.body.split("\n"), newLines = b.body.split("\n")
  const count = (xs) => xs.reduce((m, l) => m.set(l, (m.get(l) ?? 0) + 1), new Map())
  const oldC = count(oldLines), newC = count(newLines)
  let plus = 0, minus = 0
  for (const [l, n] of newC) plus += Math.max(0, n - (oldC.get(l) ?? 0))
  for (const [l, n] of oldC) minus += Math.max(0, n - (newC.get(l) ?? 0))
  if (plus || minus) parts.push(`text +${plus}/-${minus} lines`)

  const flag = (fm, k) => new RegExp(`^${k}:\\s*(["']?)(true|yes)\\1\\s*$`, "im").test(fm)
  if (flag(a.fm, "highlight") !== flag(b.fm, "highlight"))
    parts.push(`highlight ${flag(b.fm, "highlight") ? "on" : "off"}`)

  const tags = (fm) => new Set([...(fm.match(/^tags:\s*\n((?:\s+-\s*.+\n?)*)/m)?.[1] ?? "").matchAll(/-\s*(.+)/g)].map((m) => m[1].trim()))
  const ta = tags(a.fm), tb = tags(b.fm)
  const tagDiff = [...[...tb].filter((t) => !ta.has(t)).map((t) => "+" + t), ...[...ta].filter((t) => !tb.has(t)).map((t) => "-" + t)]
  if (tagDiff.length) parts.push(`tags ${tagDiff.join(" ")}`)

  const plink = (fm) => fm.match(/^permalink:\s*(.+)$/m)?.[1].trim()
  if (plink(a.fm) !== plink(b.fm)) parts.push(`address /${plink(a.fm)} -> /${plink(b.fm)}`)
  const mod = (fm) => fm.match(/^modified:\s*(.+)$/m)?.[1].trim()
  if (mod(a.fm) !== mod(b.fm)) parts.push(`updated date ${mod(b.fm) ?? "removed"}`)

  return parts.length ? parts.join("; ") : "properties changed"
}

// Notes as they are in the last commit (what the live site was built from).
function committedNotes() {
  const rel = path.relative(process.cwd(), OUT) || "."
  try {
    const names = execFileSync("git", ["ls-tree", "--name-only", "HEAD", rel + "/"], { encoding: "utf8" })
      .split("\n").filter(Boolean).map((p) => path.basename(p))
      .filter((n) => n.endsWith(".md") && n !== "index.md")
    return new Map(names.map((n) => [n, execFileSync("git", ["show", `HEAD:${rel}/${n}`], { encoding: "utf8" })]))
  } catch {
    return null // not a git checkout: fall back to the files on disk
  }
}

function walk(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith(".") || SKIP_DIRS.has(e.name)) continue // .obsidian, .trash, ...
    const p = path.join(dir, e.name)
    e.isDirectory() ? walk(p, files) : files.push(p)
  }
  return files
}

function main() {
  if (!fs.existsSync(VAULT)) throw new Error(`Vault not found: ${VAULT} (set VAULT=...)`)
  const files = walk(VAULT)
  const byName = new Map(files.map((f) => [path.basename(f), f]))

  // Baseline for the report: the last commit, i.e. what is live. Running twice still
  // shows the same changes until they are committed.
  fs.mkdirSync(OUT, { recursive: true })
  let before = committedNotes()
  if (!before) {
    before = new Map()
    for (const e of fs.readdirSync(OUT))
      if (e.endsWith(".md") && e !== "index.md") before.set(e, fs.readFileSync(path.join(OUT, e), "utf8"))
  }

  // Regenerate everything except the hand-written notes/index.md landing page.
  for (const e of fs.readdirSync(OUT)) if (e !== "index.md") fs.rmSync(path.join(OUT, e), { recursive: true })
  fs.mkdirSync(path.join(OUT, "attachments"), { recursive: true })

  const seen = new Map() // name -> { from, out, url, highlight }
  const missing = []
  const privateParts = []
  let assets = 0
  for (const f of files.filter((f) => f.endsWith(".md"))) {
    const raw = fs.readFileSync(f, "utf8")
    if (!isPublished(raw)) continue
    const { src: pub, removed: hidden } = stripPrivate(raw)
    const { src } = linkReferences(pub)
    if (hidden) privateParts.push(`${path.basename(f, ".md")}: ${hidden} section(s)`)
    const name = path.basename(f)
    if (name === "index.md") throw new Error(`Rename ${f}: "index.md" is reserved for the notes landing page`)
    if (seen.has(name)) throw new Error(`Two published notes named "${name}":\n  ${seen.get(name).from}\n  ${f}`)
    const out = withModified(withPermalink(src, name), fs.statSync(f).mtime)
    fs.writeFileSync(path.join(OUT, name), out)
    const fm = out.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ""
    seen.set(name, {
      from: path.relative(VAULT, f),
      out,
      url: fm.match(/^permalink:\s*(.+)$/m)?.[1].trim(),
      highlight: /^highlight:\s*(["']?)(true|yes)\1\s*$/im.test(fm),
    })
    for (const e of embeds(src)) {
      const file = byName.get(path.basename(e))
      if (!file) { missing.push(`${name}: ${e}`); continue }
      fs.copyFileSync(file, path.join(OUT, "attachments", path.basename(e)))
      assets++
    }
  }

  const added = [...seen.keys()].filter((n) => !before.has(n))
  const updated = [...seen.keys()].filter((n) => before.has(n) && before.get(n) !== seen.get(n).out)
  const removed = [...before.keys()].filter((n) => !seen.has(n))
  const unchanged = seen.size - added.length - updated.length
  const title = (n) => n.replace(/\.md$/, "")

  console.log(`\nVault: ${VAULT}\nCompared with: what is live (last commit)\n`)
  const section = (label, names, show) => {
    if (!names.length) return
    console.log(`${label} (${names.length})`)
    for (const n of names) console.log(`  ${show(n)}`)
    console.log()
  }
  section("+ New", added, (n) => `${title(n)}  ->  /${seen.get(n).url}`)
  section("~ Changed", updated, (n) => `${title(n)}: ${describeChange(before.get(n), seen.get(n).out)}`)
  section("- Removed", removed, title)
  section("! Missing embeds (not copied)", missing, (m) => m)
  section("# Private sections left out", privateParts, (m) => m)
  if (!added.length && !updated.length && !removed.length) console.log("Nothing to publish: matches what is live.\n")

  const highlighted = [...seen].filter(([, v]) => v.highlight).map(([n]) => title(n))
  console.log(
    `Published: ${seen.size} note(s) (${unchanged} unchanged), ${assets} attachment(s)` +
      (highlighted.length ? `\nHighlighted on home page: ${highlighted.join(", ")}` : ""),
  )
  if (added.length || updated.length || removed.length)
    console.log(`\nNext: preview, then  git add -A content/notes && git commit -m "Update notes" && git push`)
}

if (process.argv[1] === import.meta.filename) main()
