"use client"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { InputGroupAddon } from "@/registry/default/ui/input-group"
import {
  PromptEditor,
  PromptEditorToken,
  type Token,
  type TriggerDefinition,
} from "@/registry/default/ui/prompt-editor"
import {
  PromptInput,
  PromptInputSubmit,
} from "@/registry/default/ui/prompt-input"

const triggers: TriggerDefinition[] = [
  {
    char: "@",
    type: "file",
    items: [
      {
        type: "group",
        label: "Files",
        items: [
          { value: "src/app.tsx", label: "app.tsx" },
          { value: "src/routes.ts", label: "routes.ts" },
        ],
      },
      {
        type: "group",
        label: "Docs",
        items: [{ value: "docs/routing.md", label: "routing.md" }],
      },
    ],
  },
  { char: "#", type: "issue", items: ["142", "158", "160"] },
]

function renderToken(token: Token) {
  return (
    <PromptEditorToken>
      {token.type === "file" ? (
        <IconPlaceholder
          lucide="FileIcon"
          tabler="IconFile"
          hugeicons="File01Icon"
          phosphor="FileIcon"
          remixicon="RiFileLine"
          aria-hidden="true"
        />
      ) : (
        "#"
      )}
      {token.label}
    </PromptEditorToken>
  )
}

export default function PromptEditorTokens() {
  return (
    <PromptInput
      className="w-full max-w-md"
      onSubmit={(event) => event.preventDefault()}
    >
      <PromptEditor
        triggers={triggers}
        renderToken={renderToken}
        defaultValue={[
          "Fix ",
          { type: "issue", value: "142", label: "142" },
          " in ",
          { type: "file", value: "src/routes.ts", label: "routes.ts" },
          " ",
        ]}
        aria-label="Message"
      />
      <InputGroupAddon align="block-end">
        <PromptInputSubmit />
      </InputGroupAddon>
    </PromptInput>
  )
}
