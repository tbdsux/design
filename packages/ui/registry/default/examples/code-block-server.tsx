import { highlightCode } from "@/registry/default/lib/highlighter"
import {
  CodeBlock,
  CodeBlockContent,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/registry/default/ui/code-block"

const code = `export async function GET() {
  const posts = await db.post.findMany({ take: 10 })
  return Response.json(posts)
}`

// A Server Component: Shiki runs on the server and stays out of the client bundle.
export default async function CodeBlockServer() {
  const lines = (await highlightCode(code, "ts")) ?? code.split("\n")

  return (
    <div className="w-full max-w-md">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>app/api/posts/route.ts</CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent>
          {lines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </div>
  )
}
