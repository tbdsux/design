import assert from "node:assert/strict"
import { test } from "node:test"

import { sanitizeEditorHtml } from "../registry/editor/lib/sanitize-editor-html.ts"

test("removes what could run code or restyle the page", () => {
  for (const [html, expected] of [
    ["<script>alert(1)</script><style>p{}</style>", ""],
    ['<img src="https://a.b/c" onerror="x()">', '<img src="https://a.b/c" />'],
    ['<img src="blob:https://a.b/c" alt="a">', '<img alt="a" />'],
    ['<a href="javascript:x()" onclick="x()">a</a>', "<a>a</a>"],
    ['<a href="java&#10;script:x()">a</a>', "<a>a</a>"],
    ["<svg><script>x()</script></svg>", ""],
    ['<iframe src="https://a.b"></iframe>', ""],
    ['<form action="/x">a</form>', "a"],
    [
      '<input type="text" name="password" autofocus>',
      '<input type="checkbox" disabled aria-label="Done" />',
    ],
    [
      '<p class="fixed" id="a" style="position:fixed;background:url(https://a.b)">a</p>',
      "<p>a</p>",
    ],
  ])
    assert.equal(sanitizeEditorHtml(html), expected)
})

test("wraps only real tables", () => {
  assert.doesNotMatch(
    sanitizeEditorHtml('<p>&lt;table&gt;</p><img src="/a" alt="<table>">'),
    /tableWrapper/
  )
  assert.equal(
    sanitizeEditorHtml("<table><tbody><tr><td>a"),
    '<div class="tableWrapper"><table><tbody><tr><td>a</td></tr></tbody></table></div>'
  )
})

test("keeps what the editor writes", () => {
  for (const html of [
    '<h2 style="text-align:center">a</h2>',
    "<p><strong>a</strong><em>b</em><u>c</u><s>d</s><mark>e</mark><code>f</code></p>",
    '<a target="_blank" rel="noopener noreferrer nofollow" href="https://a.b">a</a>',
    '<img src="https://a.b/c.png" alt="A chart" />',
    '<img src="https://a.b/c.png" alt="" />',
    '<img src="https://a.b/c.png" alt="" data-align="center" width="300" height="200" />',
    '<div data-type="gallery" data-columns="2"><img src="https://a.b/c.png" alt="A chart" /><img src="https://a.b/d.png" alt="" /></div>',
    '<p><span data-color="red">a</span></p>',
    '<ol start="3"><li><p>a</p></li></ol>',
    "<pre><code>&lt;b&gt;</code></pre>",
    '<ul data-type="taskList"><li data-checked="true" data-type="taskItem"><label><input type="checkbox" disabled aria-label="Done" checked /><span></span></label><div><p>a</p></div></li></ul>',
    '<div class="tableWrapper"><table style="min-width:75px"><colgroup><col style="width:50px" /></colgroup><tbody><tr><td colspan="2" rowspan="1"><p>a</p></td></tr></tbody></table></div>',
  ])
    assert.equal(
      sanitizeEditorHtml(
        html
          .replace('<div class="tableWrapper">', "")
          .replace("</table></div>", "</table>")
      ),
      html
    )
})
