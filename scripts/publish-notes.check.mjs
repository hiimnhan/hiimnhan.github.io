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
