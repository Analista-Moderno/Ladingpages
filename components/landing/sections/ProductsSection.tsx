import { ProductsSection } from "@/lib/schemas/page.schema"
import Link from "next/link"

const paddingMap = { sm: "py-12", md: "py-16", lg: "py-20", xl: "py-28" }

export function ProductsSectionComponent({ section }: { section: ProductsSection }) {
  const py = paddingMap[section.paddingY]

  return (
    <section
      className={`${py}`}
      style={{ background: section.background || "var(--color-background)" }}
      data-section-id={section.id}
      id="produtos"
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
              className="mt-4 text-lg"
              style={{ color: `color-mix(in srgb, var(--color-text) 65%, transparent)` }}
            >
              {section.subheadline}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {section.products.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col rounded-[var(--radius)] overflow-hidden border bg-white shadow-sm hover:shadow-lg transition-all duration-300"
              style={{ borderColor: `color-mix(in srgb, var(--color-text) 10%, transparent)` }}
            >
              {/* Product image */}
              <div className="relative overflow-hidden bg-gray-100 aspect-[4/5]">
                <img
                  src={product.images[0]?.src}
                  alt={product.images[0]?.alt || product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.badge && (
                  <span
                    className="absolute top-3 left-3 px-3 py-1 text-xs font-bold text-white rounded-full"
                    style={{ background: "var(--color-secondary)" }}
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Product info */}
              <div className="p-6 flex flex-col flex-1">
                <h3
                  className="text-lg font-semibold mb-2"
                  style={{ color: "var(--color-text)" }}
                >
                  {product.name}
                </h3>
                <p
                  className="text-sm leading-relaxed flex-1 mb-4"
                  style={{ color: `color-mix(in srgb, var(--color-text) 65%, transparent)` }}
                >
                  {product.description}
                </p>
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="text-2xl font-bold"
                    style={{ color: "var(--color-primary)" }}
                  >
                    R$ {product.price.toFixed(2).replace(".", ",")}
                  </span>
                  {product.comparePrice && (
                    <span
                      className="text-sm line-through"
                      style={{ color: `color-mix(in srgb, var(--color-text) 40%, transparent)` }}
                    >
                      R$ {product.comparePrice.toFixed(2).replace(".", ",")}
                    </span>
                  )}
                </div>
                <Link
                  href={product.ctaButton.href}
                  className="w-full inline-flex items-center justify-center py-3 text-sm font-semibold text-white rounded-[var(--radius)] transition-all hover:opacity-90"
                  style={{ background: "var(--color-primary)" }}
                >
                  {product.ctaButton.text}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
