"use client"
import { useEditor } from "./EditorProvider"
import { SectionFormPanel } from "./SectionFormPanel"
import { ColorField } from "./fields/ColorField"
import { SelectField } from "./fields/SelectField"
import { TextField } from "./fields/TextField"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronUp, ChevronDown, Eye, EyeOff, Trash2 } from "lucide-react"

const sectionLabels: Record<string, string> = {
  hero: "Hero",
  "how-it-works": "Como Funciona",
  products: "Produtos",
  testimonials: "Depoimentos",
  cta: "Call to Action",
  faq: "Perguntas Frequentes",
}

export function SuperForm() {
  const { state, dispatch } = useEditor()
  const { page, selectedSectionId } = state

  const selectedSection = page.sections.find((s) => s.id === selectedSectionId)

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white">
      <Tabs defaultValue="sections" className="flex flex-col h-full">
        <TabsList className="mx-4 mt-4 shrink-0">
          <TabsTrigger value="sections" className="flex-1 text-xs">Seções</TabsTrigger>
          <TabsTrigger value="theme" className="flex-1 text-xs">Tema</TabsTrigger>
          <TabsTrigger value="meta" className="flex-1 text-xs">SEO/Meta</TabsTrigger>
        </TabsList>

        {/* SECTIONS TAB */}
        <TabsContent value="sections" className="flex-1 overflow-hidden flex flex-col mt-0">
          {/* Section list */}
          <div className="overflow-y-auto border-b shrink-0 max-h-48">
            {page.sections.map((section) => (
              <div
                key={section.id}
                className={`flex items-center gap-2 px-3 py-2.5 cursor-pointer text-sm border-b transition-colors ${
                  selectedSectionId === section.id
                    ? "bg-indigo-50 text-indigo-700 font-medium"
                    : "hover:bg-slate-50 text-slate-700"
                } ${!section.visible ? "opacity-50" : ""}`}
                onClick={() => dispatch({ type: "SELECT_SECTION", sectionId: section.id })}
              >
                <span className="flex-1 truncate text-xs">{sectionLabels[section.type] || section.type}</span>
                {!section.visible && <EyeOff className="w-3 h-3 text-slate-400" />}
              </div>
            ))}
          </div>

          {/* Section actions + form */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {selectedSection ? (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm text-slate-800">
                    {sectionLabels[selectedSection.type]}
                  </h3>
                  <div className="flex items-center gap-1">
                    <button
                      className="p-1 hover:bg-slate-100 rounded"
                      title="Mover para cima"
                      onClick={() => dispatch({ type: "MOVE_SECTION", sectionId: selectedSection.id, direction: "up" })}
                    >
                      <ChevronUp className="w-4 h-4 text-slate-500" />
                    </button>
                    <button
                      className="p-1 hover:bg-slate-100 rounded"
                      title="Mover para baixo"
                      onClick={() => dispatch({ type: "MOVE_SECTION", sectionId: selectedSection.id, direction: "down" })}
                    >
                      <ChevronDown className="w-4 h-4 text-slate-500" />
                    </button>
                    <button
                      className="p-1 hover:bg-slate-100 rounded"
                      title={selectedSection.visible ? "Ocultar seção" : "Mostrar seção"}
                      onClick={() => dispatch({ type: "TOGGLE_SECTION_VISIBILITY", sectionId: selectedSection.id })}
                    >
                      {selectedSection.visible
                        ? <Eye className="w-4 h-4 text-slate-500" />
                        : <EyeOff className="w-4 h-4 text-slate-400" />}
                    </button>
                    <button
                      className="p-1 hover:bg-red-50 rounded"
                      title="Remover seção"
                      onClick={() => {
                        if (confirm("Remover esta seção?")) {
                          dispatch({ type: "REMOVE_SECTION", sectionId: selectedSection.id })
                        }
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </div>
                <SectionFormPanel section={selectedSection} />
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-40 text-slate-400 text-sm gap-2">
                <p>Selecione uma seção acima</p>
                <p className="text-xs">para editar seus detalhes</p>
              </div>
            )}
          </div>
        </TabsContent>

        {/* THEME TAB */}
        <TabsContent value="theme" className="flex-1 overflow-y-auto p-4 mt-0 space-y-4">
          <h3 className="font-semibold text-sm text-slate-800">Cores</h3>
          <ColorField label="Cor primária" value={page.theme.primaryColor} onChange={(v) => dispatch({ type: "UPDATE_THEME", patch: { primaryColor: v } })} />
          <ColorField label="Cor secundária" value={page.theme.secondaryColor} onChange={(v) => dispatch({ type: "UPDATE_THEME", patch: { secondaryColor: v } })} />
          <ColorField label="Cor de fundo" value={page.theme.backgroundColor} onChange={(v) => dispatch({ type: "UPDATE_THEME", patch: { backgroundColor: v } })} />
          <ColorField label="Superfície" value={page.theme.surfaceColor} onChange={(v) => dispatch({ type: "UPDATE_THEME", patch: { surfaceColor: v } })} />
          <ColorField label="Texto" value={page.theme.textColor} onChange={(v) => dispatch({ type: "UPDATE_THEME", patch: { textColor: v } })} />
          <ColorField label="Destaque (accent)" value={page.theme.accentColor} onChange={(v) => dispatch({ type: "UPDATE_THEME", patch: { accentColor: v } })} />

          <h3 className="font-semibold text-sm text-slate-800 pt-2">Tipografia e Layout</h3>
          <SelectField
            label="Fonte"
            value={page.theme.fontFamily}
            onChange={(v) => dispatch({ type: "UPDATE_THEME", patch: { fontFamily: v as "inter" | "poppins" | "satoshi" } })}
            options={[
              { value: "inter", label: "Inter" },
              { value: "poppins", label: "Poppins" },
              { value: "satoshi", label: "Satoshi" },
            ]}
          />
          <SelectField
            label="Arredondamento"
            value={page.theme.borderRadius}
            onChange={(v) => dispatch({ type: "UPDATE_THEME", patch: { borderRadius: v as "none" | "sm" | "md" | "lg" | "full" } })}
            options={[
              { value: "none", label: "Nenhum" },
              { value: "sm", label: "Pequeno" },
              { value: "md", label: "Médio" },
              { value: "lg", label: "Grande" },
              { value: "full", label: "Total" },
            ]}
          />
        </TabsContent>

        {/* META TAB */}
        <TabsContent value="meta" className="flex-1 overflow-y-auto p-4 mt-0 space-y-4">
          <h3 className="font-semibold text-sm text-slate-800">SEO e Metadados</h3>
          <TextField
            label="Nome da página"
            value={page.name}
            onChange={(v) => dispatch({ type: "UPDATE_PAGE_FIELD", field: "name", value: v })}
          />
          <TextField
            label="Slug (URL)"
            value={page.slug}
            onChange={(v) => dispatch({ type: "UPDATE_PAGE_FIELD", field: "slug", value: v })}
          />
          <SelectField
            label="Status"
            value={page.status}
            onChange={(v) => dispatch({ type: "UPDATE_PAGE_FIELD", field: "status", value: v })}
            options={[
              { value: "draft", label: "Rascunho" },
              { value: "active", label: "Ativa" },
              { value: "paused", label: "Pausada" },
            ]}
          />
          <TextField
            label="Título (title tag)"
            value={page.meta.title}
            onChange={(v) => dispatch({ type: "UPDATE_META", patch: { title: v } })}
          />
          <TextField
            label="Descrição (meta description)"
            value={page.meta.description}
            onChange={(v) => dispatch({ type: "UPDATE_META", patch: { description: v } })}
            multiline
          />
          <TextField
            label="Imagem OG"
            value={page.meta.ogImage ?? ""}
            onChange={(v) => dispatch({ type: "UPDATE_META", patch: { ogImage: v } })}
            placeholder="https://..."
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
