import assert from "node:assert"
import { isPublished, embeds, kebab, withPermalink, describeChange, stripPrivate } from "./publish-notes.mjs"
assert.equal(isPublished("---\ntags: [a]\npublish: true\n---\nx"), true)
assert.equal(isPublished("---\npublish: false\n---\n"), false)
assert.equal(isPublished("no frontmatter\npublish: true"), false)
assert.deepEqual(embeds("![[fig.png|200]] ![[Other note]] ![](img/a%20b.jpg) ![](https://x/y.png)"), ["fig.png", "img/a b.jpg"])
console.log("ok")
assert.equal(isPublished('---\npublish: "true"\n---\n'), true)
assert.equal(isPublished("---\npublish: 'true'\n---\n"), true)
assert.equal(isPublished('---\npublish: "true\n---\n'), false)
console.log("ok2")
assert.equal(kebab("Mechanisms of (mis)allocating Scientific Credit.md"), "mechanisms-of-mis-allocating-scientific-credit")
assert.equal(kebab("Café & Nash Equilibrium.md"), "cafe-nash-equilibrium")
assert.equal(withPermalink("---\npublish: true\n---\nx", "A B.md"), "---\npermalink: notes/a-b\npublish: true\n---\nx")
assert.equal(withPermalink("---\npermalink: notes/mine\n---\nx", "A B.md"), "---\npermalink: notes/mine\n---\nx")
console.log("ok3")
assert.equal(
  describeChange("---\ntags:\n  - a\n---\nx\ny\n", "---\nhighlight: true\ntags:\n  - a\n  - b\n---\nx\nz\nw\n"),
  "text +2/-1 lines; highlight on; tags +b",
)
assert.equal(describeChange("---\npublish: true\n---\nx", "---\npublish: \"true\"\n---\nx"), "properties changed")
console.log("ok4")
{
  const r = stripPrivate("a\n<!-- private -->\nsecret ![[img.png]]\n<!-- /private -->\nb\n> [!private] Draft\n> hidden\n> more\nc\n<!--private-->tail")
  assert.equal(r.src, "a\n\nb\nc\n")
  assert.equal(r.removed, 3)
  assert.deepEqual(embeds(r.src), [])
  assert.deepEqual(stripPrivate("> [!note] Keep\n> yes").src, "> [!note] Keep\n> yes")
}
console.log("ok5")
{
  const { linkReferences } = await import("./publish-notes.mjs")
  const r = linkReferences("A [1] and [2, 3] but $x[1]$ `a[1]` [[1]] ![1] [9] [1](u)\n<span class=\"sidenote\">see [3]</span>\n\n## References\n[1] P. Kitcher, _Div_.\n[2] B.\n[3] C, doi: [10.1/x](https://doi.org/10.1/x).\n")
  assert.equal(r.linked, 3)
  assert.ok(r.src.startsWith('A [<a class="citation" href="#ref-1">1</a>] and [<a class="citation" href="#ref-2">2</a>, <a class="citation" href="#ref-3">3</a>] but $x[1]$ `a[1]` [[1]] ![1] [9] [1](u)\n<span class="sidenote">see [<a class="citation" href="#ref-3">3</a>]</span>'))
  assert.match(r.src, /## References\n\n<span id="ref-1" class="ref-anchor"><\/span>\[1\] P\. Kitcher, _Div_\.\n\n<span id="ref-2"/)
  assert.equal(linkReferences("no list [1]").src, "no list [1]")
}
console.log("ok6")
{
  const { withModified } = await import("./publish-notes.mjs")
  const d = new Date("2026-12-04T15:00:00Z")
  assert.equal(withModified("---\npublish: true\n---\nx", d), "---\nmodified: 2026-12-04\npublish: true\n---\nx")
  assert.equal(withModified("---\nmodified: 2025-01-01\n---\nx", d), "---\nmodified: 2025-01-01\n---\nx")
  assert.equal(withModified("x", d), "---\nmodified: 2026-12-04\n---\nx")
}
console.log("ok7")
