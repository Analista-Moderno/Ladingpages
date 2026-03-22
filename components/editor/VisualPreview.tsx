"use client"
import { useEditor } from "./EditorProvider"
import { LandingPageRenderer } from "@/components/landing/LandingPageRenderer"
import { useState } from "react"
import { Monitor, Smartphone, Tablet } from "lucide-react"

const viewports = {
  desktop: { width: "100%", label: "Desktop", icon: Monitor },
  tablet: { width: "768px", label: "Tablet", icon: Tablet },
  mobile: { width: "390px", label: "Mobile", icon: Smartphone },
} as const

type ViewportKey = keyof typeof viewports

export function VisualPreview() {
  const { state } = useEditor()
  const [viewport, setViewport] = useState<ViewportKey>("desktop")

  const vp = viewports[viewport]

  return (
    <div className="flex flex-col h-full bg-slate-200 overflow-hidden">
      {/* Viewport controls */}
      <div className="flex items-center justify-center gap-1 py-2 bg-slate-800 shrink-0">
        {(Object.keys(viewports) as ViewportKey[]).map((key) => {
          const v = viewports[key]
          const VIcon = v.icon
          return (
            <button
              key={key}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                viewport === key
                  ? "bg-white text-slate-800"
                  : "text-slate-400 hover:text-white"
              }`}
              onClick={() => setViewport(key)}
            >
              <VIcon className="w-3.5 h-3.5" />
              {v.label}
            </button>
          )
        })}
      </div>

      {/* Preview area */}
      <div className="flex-1 overflow-auto flex justify-center p-4">
        <div
          className="bg-white shadow-2xl transition-all duration-300 origin-top overflow-auto"
          style={{ width: vp.width, minHeight: "100%" }}
        >
          <LandingPageRenderer page={state.page} />
        </div>
      </div>
    </div>
  )
}
