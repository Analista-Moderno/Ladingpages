"use client"

import { FaqSection } from "@/lib/schemas/page.schema"
import { useState } from "react"
import { ChevronDown } from "lucide-react"

const paddingMap = { sm: "py-12", md: "py-16", lg: "py-20", xl: "py-28" }

export function FaqSectionComponent({ section }: { section: FaqSection }) {
  const py = paddingMap[section.paddingY]
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <section
      className={`${py}`}
      style={{ background: section.background || "var(--color-background)" }}
      data-section-id={section.id}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          className="text-3xl sm:text-4xl font-bold text-center mb-12"
          style={{ color: "var(--color-text)" }}
        >
          {section.headline}
        </h2>
        <div className="space-y-3">
          {section.items.map((item) => {
            const isOpen = openId === item.id
            return (
              <div
                key={item.id}
                className="border rounded-[var(--radius)] overflow-hidden"
                style={{ borderColor: `color-mix(in srgb, var(--color-text) 10%, transparent)` }}
              >
                <button
                  className="w-full flex items-center justify-between p-5 text-left font-semibold"
                  style={{ color: "var(--color-text)" }}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    style={{ color: "var(--color-primary)" }}
                  />
                </button>
                {isOpen && (
                  <div
                    className="px-5 pb-5 text-sm leading-relaxed"
                    style={{ color: `color-mix(in srgb, var(--color-text) 70%, transparent)` }}
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
