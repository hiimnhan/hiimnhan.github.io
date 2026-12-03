import assert from "node:assert"
import { collapse, quoteMath } from "./index.js"
assert.equal(
  collapse('x<span class="sidenote">\n- a $q$\n- b</span>\n$$y$$'),
  'x<sup class="sidenote-ref"></sup><span class="sidenote">• a $q$<br>• b</span>\n$$y$$',
)
assert.equal(collapse('<span class="marginnote left">m</span>'), '<span class="marginnote left">m</span>')
console.log("ok")
assert.equal(
  collapse('<span class="sidenote">so\n$$\na \\\\\nb\n$$\nend</span>'),
  '<sup class="sidenote-ref"></sup><span class="sidenote">so<br>$\\displaystyle a \\\\ b$<br>end</span>',
)
console.log("ok2")
assert.equal(quoteMath("> t\n> $$\nU = Q\n$$\nafter"), "> t\n> $$\n> U = Q\n> $$\nafter")
assert.equal(quoteMath("$$\nx\n$$"), "$$\nx\n$$")
console.log("ok3")
const { Sidenotes } = await import("./index.js")
assert.equal(Sidenotes().textTransform(null, "$$\nx\n\\label{eq:ir}\n$$\n$$y \\label{a}$$"), "$$\\htmlId{eq-eq-ir}{}\nx \\tag{1}\n$$\n$$\\htmlId{eq-a}{}y \\tag{2} $$")
console.log("ok4")
const { numberEquations, calloutTitleNotes } = await import("./index.js")
// only labelled blocks numbered; label line dropped; refs become links
assert.equal(
  numberEquations("$$\na\n$$\n$$\nb\n\\label{eq:u}\n$$\nsee $\\ref{eq:u}$ and $x=\\eqref{eq:u}$"),
  "$$\na\n$$\n$$\\htmlId{eq-eq-u}{}\nb \\tag{1}\n$$\nsee [(1)](#eq-eq-u) and $x=\\href{#eq-eq-u}{(1)}$",
)
// callout block with inline label
assert.equal(
  numberEquations("> $$\n> t = 1 \\label{eq:g}\n> $$"),
  "> $$\\htmlId{eq-eq-g}{}\n> t = 1 \\tag{1} \n> $$",
)
assert.equal(numberEquations("$\\ref{nope}$"), "$\\ref{nope}$")
assert.equal(
  calloutTitleNotes('>[!definition] Groves<sup class="sidenote-ref"></sup><span class="sidenote">Ref</span>\n> body'),
  '>[!definition] Groves<sup class="sidenote-ref"></sup>\n> <span class="sidenote">Ref</span>\n> body',
)
console.log("ok-eq")
{
  const { cleanTocText } = await import("./index.js")
  assert.equal(
    cleanTocText('...To the society<sup class="sidenote-ref"></sup><span class="sidenote">I define [<a class="citation" href="#ref-10">10</a>].</span>'),
    "...To the society",
  )
  assert.equal(cleanTocText("Plain heading"), "Plain heading")
  console.log("ok-toc")
}
