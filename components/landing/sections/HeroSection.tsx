import { HeroSection } from "@/lib/schemas/page.schema"
import Link from "next/link"

const paddingMap = { sm: "py-12", md: "py-16", lg: "py-20", xl: "py-28" }

export function HeroSectionComponent({ section }: { section: HeroSection }) {
  const py = paddingMap[section.paddingY]

  return (
    <section
      className={`${py} overflow-hidden`}
      style={{ background: section.background || "var(--color-background)" }}
      data-section-id={section.id}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col gap-12 items-center ${
            section.layout === "image-right"
              ? "lg:flex-row"
              : section.layout === "image-left"
              ? "lg:flex-row-reverse"
              : "items-center text-center"
          }`}
        >
          {/* Text content */}
          <div className="flex-1 space-y-6">
            {section.badge && (
              <span
                className="inline-block px-4 py-1.5 text-sm font-semibold rounded-full"
                style={{
                  background: `color-mix(in srgb, var(--color-primary) 15%, transparent)`,
                  color: "var(--color-primary)",
                }}
              >
                {section.badge}
              </span>
            )}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight"
              style={{ color: "var(--color-text)" }}
            >
              {section.headline}
            </h1>
            <p
              className="text-lg sm:text-xl leading-relaxed max-w-xl"
              style={{ color: `color-mix(in srgb, var(--color-text) 70%, transparent)` }}
            >
              {section.subheadline}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href={section.ctaButton.href}
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white rounded-[var(--radius)] transition-all hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
                style={{ background: "var(--color-primary)" }}
                target={section.ctaButton.openInNewTab ? "_blank" : undefined}
              >
                {section.ctaButton.text}
              </Link>
              {section.secondaryButton && (
                <Link
                  href={section.secondaryButton.href}
                  className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold rounded-[var(--radius)] border-2 transition-all hover:opacity-80"
                  style={{
                    borderColor: "var(--color-primary)",
                    color: "var(--color-primary)",
                  }}
                >
                  {section.secondaryButton.text}
                </Link>
              )}
            </div>
          </div>

          {/* Image */}
          <div className="flex-1 flex justify-center">
            <div className="relative rounded-[var(--radius)] overflow-hidden shadow-2xl max-w-md w-full">
              <img
                src={section.image.src}
                alt={section.image.alt}
                className="w-full h-auto object-cover"
                style={{ maxHeight: "600px" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
