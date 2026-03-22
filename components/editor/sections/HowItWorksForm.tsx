"use client"
import { HowItWorksSection } from "@/lib/schemas/page.schema"
import { useEditor } from "../EditorProvider"
import { TextField } from "../fields/TextField"

export function HowItWorksForm({ section }: { section: HowItWorksSection }) {
  const { dispatch } = useEditor()
  const update = (patch: Partial<HowItWorksSection>) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    dispatch({ type: "UPDATE_SECTION", sectionId: section.id, patch: patch as any })

  return (
    <div className="space-y-4">
      <TextField label="Título" value={section.headline} onChange={(v) => update({ headline: v })} />
      <TextField label="Subtítulo" value={section.subheadline ?? ""} onChange={(v) => update({ subheadline: v })} multiline />

      <div className="space-y-4">
        <p className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Passos</p>
        {section.steps.map((step, i) => (
          <div key={step.id} className="p-3 bg-slate-50 rounded-lg border space-y-2">
            <p className="text-xs font-medium text-slate-500">Passo {i + 1}</p>
            <TextField
              label="Ícone (nome Lucide)"
              value={step.icon}
              onChange={(v) => {
                const steps = section.steps.map((s) => s.id === step.id ? { ...s, icon: v } : s)
                update({ steps })
              }}
              placeholder="ShoppingBag, Smartphone, etc."
            />
            <TextField
              label="Título"
              value={step.title}
              onChange={(v) => {
                const steps = section.steps.map((s) => s.id === step.id ? { ...s, title: v } : s)
                update({ steps })
              }}
            />
            <TextField
              label="Descrição"
              value={step.description}
              onChange={(v) => {
                const steps = section.steps.map((s) => s.id === step.id ? { ...s, description: v } : s)
                update({ steps })
              }}
              multiline
            />
          </div>
        ))}
      </div>
    </div>
  )
}
