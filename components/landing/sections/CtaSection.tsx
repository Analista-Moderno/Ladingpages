import { CtaSection } from "@/lib/schemas/page.schema"
import Link from "next/link"

const paddingMap = { sm: "py-12", md: "py-16", lg: "py-20", xl: "py-28" }

export function CtaSectionComponent({ section }: { section: CtaSection }) {
  const py = paddingMap[section.paddingY]

  const bgStyles: Record<string, React.CSSProperties> = {
    brand: { background: "var(--color-primary)" },
    dark: { background: "#0f172a" },
    light: { background: "var(--color-surface)" },
    gradient: {
      background:
        "linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%)",
    },
  }

  const isLight = section.backgroundVariant === "light"

  return (
    <section
      className={`${py}`}
      style={bgStyles[section.backgroundVariant]}
      data-section-id={section.id}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6"
          style={{ color: isLight ? "var(--color-text)" : "#ffffff" }}
        >
          {section.headline}
        </h2>
        {section.subheadline && (
          <p
            className="text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{ color: isLight ? `color-mix(in srgb, var(--color-text) 65%, transparent)` : "rgba(255,255,255,0.85)" }}
          >
            {section.subheadline}
          </p>
        )}
        <Link
          href={section.ctaButton.href}
          className="inline-flex items-center justify-center px-10 py-4 text-base font-bold rounded-[var(--radius)] transition-all hover:scale-[1.03] active:scale-[0.98] shadow-lg"
          style={{
            background: isLight ? "var(--color-primary)" : "#ffffff",
            color: isLight ? "#ffffff" : "var(--color-primary)",
          }}
        >
          {section.ctaButton.text}
        </Link>
      </div>
    </section>
  )
}
