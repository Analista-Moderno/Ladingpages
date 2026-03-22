import { HowItWorksSection } from "@/lib/schemas/page.schema"
import { ShoppingBag, Smartphone, RefreshCw, QrCode, Star, Heart, Zap, Globe, Share2, Link2 } from "lucide-react"

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  ShoppingBag, Smartphone, RefreshCw, QrCode, Star, Heart, Zap, Globe, Share2, Link2,
}

const paddingMap = { sm: "py-12", md: "py-16", lg: "py-20", xl: "py-28" }

export function HowItWorksSectionComponent({ section }: { section: HowItWorksSection }) {
  const py = paddingMap[section.paddingY]

  return (
    <section
      className={`${py}`}
      style={{ background: section.background || "var(--color-surface)" }}
      data-section-id={section.id}
      id="como-funciona"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            className="text-3xl sm:text-4xl font-bold"
            style={{ color: "var(--color-text)" }}
          >
            {section.headline}
          </h2>
          {section.subheadline && (
            <p
              className="mt-4 text-lg max-w-2xl mx-auto"
              style={{ color: `color-mix(in srgb, var(--color-text) 65%, transparent)` }}
            >
              {section.subheadline}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {section.steps.map((step, index) => {
            const Icon = iconMap[step.icon] || QrCode
            return (
              <div
                key={step.id}
                className="relative flex flex-col items-center text-center p-8 rounded-[var(--radius)] bg-white shadow-sm border"
                style={{ borderColor: `color-mix(in srgb, var(--color-primary) 15%, transparent)` }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ background: `color-mix(in srgb, var(--color-primary) 12%, transparent)` }}
                >
                  <Icon className="w-7 h-7" style={{ color: "var(--color-primary)" }} />
                </div>
                <div
                  className="absolute -top-3 -left-3 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: "var(--color-primary)" }}
                >
                  {index + 1}
                </div>
                <h3
                  className="text-xl font-semibold mb-3"
                  style={{ color: "var(--color-text)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="leading-relaxed"
                  style={{ color: `color-mix(in srgb, var(--color-text) 65%, transparent)` }}
                >
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
