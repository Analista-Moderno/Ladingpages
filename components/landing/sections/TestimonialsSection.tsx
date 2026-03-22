import { TestimonialsSection } from "@/lib/schemas/page.schema"
import { Star } from "lucide-react"

const paddingMap = { sm: "py-12", md: "py-16", lg: "py-20", xl: "py-28" }

export function TestimonialsSectionComponent({ section }: { section: TestimonialsSection }) {
  const py = paddingMap[section.paddingY]

  return (
    <section
      className={`${py}`}
      style={{ background: section.background || "var(--color-surface)" }}
      data-section-id={section.id}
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {section.testimonials.map((t) => (
            <div
              key={t.id}
              className="p-8 rounded-[var(--radius)] bg-white shadow-sm border"
              style={{ borderColor: `color-mix(in srgb, var(--color-text) 8%, transparent)` }}
            >
              {t.rating && (
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-current"
                      style={{ color: "var(--color-secondary)" }}
                    />
                  ))}
                </div>
              )}
              <p
                className="text-base leading-relaxed mb-6"
                style={{ color: `color-mix(in srgb, var(--color-text) 80%, transparent)` }}
              >
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: "var(--color-primary)" }}
                >
                  {t.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: "var(--color-text)" }}>
                    {t.author}
                  </p>
                  {t.role && (
                    <p
                      className="text-xs"
                      style={{ color: `color-mix(in srgb, var(--color-text) 55%, transparent)` }}
                    >
                      {t.role}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
