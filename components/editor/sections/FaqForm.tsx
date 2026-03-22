"use client"
import { FaqSection } from "@/lib/schemas/page.schema"
import { useEditor } from "../EditorProvider"
import { TextField } from "../fields/TextField"

export function FaqForm({ section }: { section: FaqSection }) {
  const { dispatch } = useEditor()
  const update = (patch: Partial<FaqSection>) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    dispatch({ type: "UPDATE_SECTION", sectionId: section.id, patch: patch as any })

  return (
    <div className="space-y-4">
      <TextField label="Título" value={section.headline} onChange={(v) => update({ headline: v })} />

      <div className="space-y-3">
        <p className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Perguntas</p>
        {section.items.map((item, i) => (
          <div key={item.id} className="p-3 bg-slate-50 rounded-lg border space-y-2">
            <p className="text-xs font-medium text-slate-500">Item {i + 1}</p>
            <TextField label="Pergunta" value={item.question} onChange={(v) => {
              const items = section.items.map((x) => x.id === item.id ? { ...x, question: v } : x)
              update({ items })
            }} />
            <TextField label="Resposta" value={item.answer} onChange={(v) => {
              const items = section.items.map((x) => x.id === item.id ? { ...x, answer: v } : x)
              update({ items })
            }} multiline />
          </div>
        ))}
      </div>
    </div>
  )
}
