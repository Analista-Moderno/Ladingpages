"use client"
import { HeroSection } from "@/lib/schemas/page.schema"
import { useEditor } from "../EditorProvider"
import { TextField } from "../fields/TextField"
import { SelectField } from "../fields/SelectField"
import { ButtonField } from "../fields/ButtonField"

export function HeroForm({ section }: { section: HeroSection }) {
  const { dispatch } = useEditor()
  const update = (patch: Partial<HeroSection>) =>
    dispatch({ type: "UPDATE_SECTION", sectionId: section.id, patch: patch as Partial<typeof section> })

  return (
    <div className="space-y-4">
      <TextField label="Badge (opcional)" value={section.badge ?? ""} onChange={(v) => update({ badge: v })} placeholder="Ex: Novo · Edição Limitada" />
      <TextField label="Headline principal" value={section.headline} onChange={(v) => update({ headline: v })} multiline />
      <TextField label="Subtítulo" value={section.subheadline} onChange={(v) => update({ subheadline: v })} multiline />
      <SelectField
        label="Layout"
        value={section.layout}
        onChange={(v) => update({ layout: v as HeroSection["layout"] })}
        options={[
          { value: "image-right", label: "Imagem à direita" },
          { value: "image-left", label: "Imagem à esquerda" },
          { value: "centered", label: "Centralizado" },
          { value: "full-bleed", label: "Full Bleed" },
        ]}
      />
      <TextField label="URL da imagem" value={section.image.src} onChange={(v) => update({ image: { ...section.image, src: v } })} placeholder="https://..." />
      <TextField label="Texto alternativo da imagem" value={section.image.alt} onChange={(v) => update({ image: { ...section.image, alt: v } })} />
      <ButtonField label="Botão principal" value={section.ctaButton} onChange={(v) => update({ ctaButton: v })} />
      {section.secondaryButton && (
        <ButtonField label="Botão secundário" value={section.secondaryButton} onChange={(v) => update({ secondaryButton: v })} />
      )}
    </div>
  )
}
