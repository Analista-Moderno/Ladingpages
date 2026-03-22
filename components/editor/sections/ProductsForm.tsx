"use client"
import { ProductsSection } from "@/lib/schemas/page.schema"
import { useEditor } from "../EditorProvider"
import { TextField } from "../fields/TextField"
import { ButtonField } from "../fields/ButtonField"

export function ProductsForm({ section }: { section: ProductsSection }) {
  const { dispatch } = useEditor()
  const update = (patch: Partial<ProductsSection>) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    dispatch({ type: "UPDATE_SECTION", sectionId: section.id, patch: patch as any })

  return (
    <div className="space-y-4">
      <TextField label="Título" value={section.headline} onChange={(v) => update({ headline: v })} />
      <TextField label="Subtítulo" value={section.subheadline ?? ""} onChange={(v) => update({ subheadline: v })} multiline />

      <div className="space-y-4">
        <p className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Produtos</p>
        {section.products.map((product, i) => (
          <div key={product.id} className="p-3 bg-slate-50 rounded-lg border space-y-2">
            <p className="text-xs font-medium text-slate-500">Produto {i + 1}</p>
            <TextField label="Nome" value={product.name} onChange={(v) => {
              const products = section.products.map((p) => p.id === product.id ? { ...p, name: v } : p)
              update({ products })
            }} />
            <TextField label="Descrição" value={product.description} onChange={(v) => {
              const products = section.products.map((p) => p.id === product.id ? { ...p, description: v } : p)
              update({ products })
            }} multiline />
            <div className="grid grid-cols-2 gap-2">
              <TextField label="Preço (R$)" value={String(product.price)} onChange={(v) => {
                const products = section.products.map((p) => p.id === product.id ? { ...p, price: parseFloat(v) || 0 } : p)
                update({ products })
              }} />
              <TextField label="Preço anterior" value={String(product.comparePrice ?? "")} onChange={(v) => {
                const products = section.products.map((p) => p.id === product.id ? { ...p, comparePrice: parseFloat(v) || undefined } : p)
                update({ products })
              }} placeholder="Opcional" />
            </div>
            <TextField label="Badge (opcional)" value={product.badge ?? ""} onChange={(v) => {
              const products = section.products.map((p) => p.id === product.id ? { ...p, badge: v } : p)
              update({ products })
            }} placeholder="Ex: Mais vendida" />
            <TextField label="URL da imagem" value={product.images[0]?.src ?? ""} onChange={(v) => {
              const products = section.products.map((p) => p.id === product.id ? { ...p, images: [{ src: v, alt: p.name }] } : p)
              update({ products })
            }} />
            <ButtonField label="Botão" value={product.ctaButton} onChange={(v) => {
              const products = section.products.map((p) => p.id === product.id ? { ...p, ctaButton: v } : p)
              update({ products })
            }} />
          </div>
        ))}
      </div>
    </div>
  )
}
