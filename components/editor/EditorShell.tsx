"use client"
import { Page } from "@/lib/schemas/page.schema"
import { EditorProvider, useEditor } from "./EditorProvider"
import { SuperForm } from "./SuperForm"
import { VisualPreview } from "./VisualPreview"
import { AiChatPanel } from "./AiChatPanel"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Save, ExternalLink, MessageSquare, Loader2 } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

function EditorContent() {
  const { state, savePage } = useEditor()
  const { page, isDirty, isSaving } = state
  const [showAi, setShowAi] = useState(false)

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-2.5 bg-slate-900 text-white shrink-0 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <Link href="/admin" className="text-slate-400 hover:text-white text-sm">
            ← Páginas
          </Link>
          <span className="text-slate-600">|</span>
          <span className="text-sm font-medium truncate max-w-xs">{page.name}</span>
          <Badge
            variant="outline"
            className={`text-xs border-0 ${
              page.status === "active"
                ? "bg-green-900/50 text-green-400"
                : page.status === "paused"
                ? "bg-yellow-900/50 text-yellow-400"
                : "bg-slate-700 text-slate-400"
            }`}
          >
            {page.status === "active" ? "Ativa" : page.status === "paused" ? "Pausada" : "Rascunho"}
          </Badge>
          {isDirty && (
            <span className="text-xs text-amber-400">● Não salvo</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className={`text-sm gap-1.5 ${showAi ? "bg-indigo-700 text-white" : "text-slate-300 hover:text-white"}`}
            onClick={() => setShowAi(!showAi)}
          >
            <MessageSquare className="w-4 h-4" />
            IA
          </Button>
          <Link
            href={`/p/${page.slug}`}
            target="_blank"
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-slate-300 hover:text-white rounded transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Visualizar
          </Link>
          <Button
            size="sm"
            onClick={savePage}
            disabled={!isDirty || isSaving}
            className="gap-1.5 bg-indigo-600 hover:bg-indigo-700"
          >
            {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            Salvar
          </Button>
        </div>
      </header>

      {/* Main editor area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Super Form */}
        <div className="w-80 shrink-0 border-r overflow-hidden flex flex-col">
          <SuperForm />
        </div>

        {/* Center: Visual Preview */}
        <div className="flex-1 overflow-hidden">
          <VisualPreview />
        </div>

        {/* Right: AI Chat (collapsible) */}
        {showAi && (
          <div className="w-80 shrink-0 border-l overflow-hidden flex flex-col">
            <AiChatPanel />
          </div>
        )}
      </div>
    </div>
  )
}

export function EditorShell({ page }: { page: Page }) {
  return (
    <EditorProvider page={page}>
      <EditorContent />
    </EditorProvider>
  )
}
