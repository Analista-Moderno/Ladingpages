"use client"
import { TestimonialsSection } from "@/lib/schemas/page.schema"
import { useEditor } from "../EditorProvider"
import { TextField } from "../fields/TextField"

export function TestimonialsForm({ section }: { section: TestimonialsSection }) {
  const { dispatch } = useEditor()
  const update = (patch: Partial<TestimonialsSection>) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    dispatch({ type: "UPDATE_SECTION", sectionId: section.id, patch: patch as any })

  return (
    <div className="space-y-4">
      <TextField label="Título" value={section.headline} onChange={(v) => update({ headline: v })} />
      <TextField label="Subtítulo" value={section.subheadline ?? ""} onChange={(v) => update({ subheadline: v })} multiline />

      <div className="space-y-4">
        <p className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Depoimentos</p>
        {section.testimonials.map((t, i) => (
          <div key={t.id} className="p-3 bg-slate-50 rounded-lg border space-y-2">
            <p className="text-xs font-medium text-slate-500">Depoimento {i + 1}</p>
            <TextField label="Nome" value={t.author} onChange={(v) => {
              const testimonials = section.testimonials.map((x) => x.id === t.id ? { ...x, author: v } : x)
              update({ testimonials })
            }} />
            <TextField label="Cargo/Função" value={t.role ?? ""} onChange={(v) => {
              const testimonials = section.testimonials.map((x) => x.id === t.id ? { ...x, role: v } : x)
              update({ testimonials })
            }} />
            <TextField label="Depoimento" value={t.text} onChange={(v) => {
              const testimonials = section.testimonials.map((x) => x.id === t.id ? { ...x, text: v } : x)
              update({ testimonials })
            }} multiline />
            <TextField label="Nota (1-5)" value={String(t.rating ?? 5)} onChange={(v) => {
              const testimonials = section.testimonials.map((x) => x.id === t.id ? { ...x, rating: parseInt(v) as 1|2|3|4|5 } : x)
              update({ testimonials })
            }} />
          </div>
        ))}
      </div>
    </div>
  )
}
