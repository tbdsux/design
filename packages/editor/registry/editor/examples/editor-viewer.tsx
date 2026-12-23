import { EditorViewer } from "@/registry/editor/ui/editor-viewer"

// Stands in for HTML you saved from the editor, such as from your database.
const post = `
<h2>Release notes</h2>
<p>The <mark>migration guide</mark> is out. Read it <a href="https://design.tbdh.dev">on our site</a>.</p>
<ul data-type="taskList">
  <li data-type="taskItem" data-checked="true"><label><input type="checkbox" checked="checked"><span></span></label><div><p>Ship the editor</p></div></li>
  <li data-type="taskItem" data-checked="false"><label><input type="checkbox"><span></span></label><div><p>Announce it</p></div></li>
</ul>
<table>
  <tbody>
    <tr><th><p>Plan</p></th><th><p>Seats</p></th></tr>
    <tr><td><p>Team</p></td><td><p>10</p></td></tr>
  </tbody>
</table>
`

export default function EditorViewerExample() {
  return <EditorViewer content={post} className="w-full max-w-md" />
}
