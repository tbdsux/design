import sanitizeHtml from "sanitize-html"

const { allowedTags } = sanitizeHtml.defaults
const width = { width: [/^\d+px$/], "min-width": [/^\d+px$/] }

// What the editor writes. Anything else is dropped, such as scripts, event
// handlers and classes. Add the tags and attributes of extensions you add.
const sanitizeOptions: sanitizeHtml.IOptions = {
  allowedTags: [...allowedTags, "img", "del", "label", "input"],
  allowedAttributes: {
    "*": ["style"],
    a: ["href", "target", "rel"],
    img: ["src", "alt", "title", "width", "height", "data-align"],
    div: ["data-type", "data-columns"],
    span: ["data-color"],
    ol: ["start", "type"],
    ul: ["data-type"],
    li: ["data-type", "data-checked"],
    input: ["type", "checked", "disabled", "aria-label"],
    th: ["colspan", "rowspan", "align"],
    td: ["colspan", "rowspan", "align"],
  },
  allowedStyles: {
    "*": { "text-align": [/^(left|center|right|justify)$/] },
    table: width,
    col: width,
  },
  // The only input is a task's checkbox, which can't be changed here.
  transformTags: {
    input: (tagName, { checked }) => ({
      tagName,
      attribs: {
        type: "checkbox",
        disabled: "",
        "aria-label": "Done",
        ...(checked !== undefined && { checked: "" }),
      },
    }),
  },
}

/** Makes HTML saved from Editor safe to show, whoever wrote it. */
export function sanitizeEditorHtml(html: string) {
  return (
    sanitizeHtml(html, sanitizeOptions)
      // Wide tables scroll in the wrapper the editor also gives them. Sanitizing
      // closed every tag and escaped every other "<", so these are all tables.
      .replaceAll("<table", '<div class="tableWrapper"><table')
      .replaceAll("</table>", "</table></div>")
  )
}
