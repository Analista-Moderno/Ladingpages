"use client"
import { CtaSection } from "@/lib/schemas/page.schema"
import { useEditor } from "../EditorProvider"
import { TextField } from "../fields/TextField"
import { SelectField } from "../fields/SelectField"
import { ButtonField } from "../fields/ButtonField"

export function CtaForm({ section }: { section: CtaSection }) {
  const { dispatch } = useEditor()
  const update = (patch: Partial<CtaSection>) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    dispatch({ type: "UPDATE_SECTION", sectionId: section.id, patch: patch as any })

  return (
    <div className="space-y-4">
      <TextField label="Título" value={section.headline} onChange={(v) => update({ headline: v })} multiline />
      <TextField label="Subtítulo" value={section.subheadline ?? ""} onChange={(v) => update({ subheadline: v })} multiline />
      <SelectField
        label="Estilo de fundo"
        value={section.backgroundVariant}
        onChange={(v) => update({ backgroundVariant: v as CtaSection["backgroundVariant"] })}
        options={[
          { value: "gradient", label: "Gradiente" },
          { value: "brand", label: "Cor primária" },
          { value: "dark", label: "Escuro" },
          { value: "light", label: "Claro" },
        ]}
      />
      <ButtonField label="Botão" value={section.ctaButton} onChange={(v) => update({ ctaButton: v })} />
    </div>
  )
}
