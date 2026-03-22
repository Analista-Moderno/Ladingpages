"use client"
import { useState, useRef, useEffect } from "react"
import { useEditor } from "./EditorProvider"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send, Bot, User, Loader2, Sparkles } from "lucide-react"

interface Message {
  role: "user" | "assistant"
  content: string
}

export function AiChatPanel() {
  const { state, dispatch } = useEditor()
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Olá! Sou seu assistente de edição. Posso ajudar a criar, editar ou ajustar seções da sua página. Exemplos:\n\n• \"Mude o título do hero para...\"\n• \"Adicione uma seção de FAQ com 3 perguntas sobre entrega\"\n• \"Deixe o tema mais escuro\"\n• \"Mude a cor primária para verde\""
    }
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  async function sendMessage() {
    if (!input.trim() || isLoading) return

    const userMsg: Message = { role: "user", content: input }
    setMessages((m) => [...m, userMsg])
    setInput("")
    setIsLoading(true)

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          page: state.page,
          history: messages.slice(-6),
        }),
      })

      const data = await res.json()

      if (data.patch) {
        if (data.patch.sections) {
          dispatch({ type: "UPDATE_PAGE_FIELD", field: "sections", value: data.patch.sections })
        }
        if (data.patch.theme) {
          dispatch({ type: "UPDATE_THEME", patch: data.patch.theme })
        }
        if (data.patch.sectionUpdates) {
          for (const update of data.patch.sectionUpdates) {
            dispatch({ type: "UPDATE_SECTION", sectionId: update.id, patch: update.patch })
          }
        }
      }

      setMessages((m) => [
        ...m,
        { role: "assistant", content: data.message || "Alteração aplicada!" },
      ])
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Ocorreu um erro. Tente novamente." },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b bg-gradient-to-r from-indigo-500 to-purple-600">
        <Sparkles className="w-4 h-4 text-white" />
        <span className="text-sm font-semibold text-white">Editor IA</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === "assistant"
                  ? "bg-indigo-100 text-indigo-600"
                  : "bg-slate-200 text-slate-600"
              }`}
            >
              {msg.role === "assistant" ? (
                <Bot className="w-4 h-4" />
              ) : (
                <User className="w-4 h-4" />
              )}
            </div>
            <div
              className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === "assistant"
                  ? "bg-slate-100 text-slate-800"
                  : "bg-indigo-600 text-white"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center">
              <Bot className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="bg-slate-100 rounded-xl px-4 py-3">
              <Loader2 className="w-4 h-4 animate-spin text-slate-500" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t bg-slate-50">
        <div className="flex gap-2">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Peça uma alteração ou crie algo novo..."
            className="text-sm resize-none min-h-[60px] max-h-[120px]"
            rows={2}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                sendMessage()
              }
            }}
          />
          <Button
            onClick={sendMessage}
            disabled={!input.trim() || isLoading}
            size="icon"
            className="h-auto self-end mb-0.5"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-[10px] text-slate-400 mt-1">Enter para enviar · Shift+Enter para nova linha</p>
      </div>
    </div>
  )
}
