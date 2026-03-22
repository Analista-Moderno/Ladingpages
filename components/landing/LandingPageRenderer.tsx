import { Page, Section } from "@/lib/schemas/page.schema"
import { HeroSectionComponent } from "./sections/HeroSection"
import { HowItWorksSectionComponent } from "./sections/HowItWorksSection"
import { ProductsSectionComponent } from "./sections/ProductsSection"
import { TestimonialsSectionComponent } from "./sections/TestimonialsSection"
import { CtaSectionComponent } from "./sections/CtaSection"
import { FaqSectionComponent } from "./sections/FaqSection"
import { ThemeProvider } from "./ThemeProvider"

function SectionRenderer({ section }: { section: Section }) {
  if (!section.visible) return null
  switch (section.type) {
    case "hero":
      return <HeroSectionComponent section={section} />
    case "how-it-works":
      return <HowItWorksSectionComponent section={section} />
    case "products":
      return <ProductsSectionComponent section={section} />
    case "testimonials":
      return <TestimonialsSectionComponent section={section} />
    case "cta":
      return <CtaSectionComponent section={section} />
    case "faq":
      return <FaqSectionComponent section={section} />
    default:
      return null
  }
}

export function LandingPageRenderer({ page }: { page: Page }) {
  return (
    <ThemeProvider theme={page.theme}>
      <div
        className="min-h-screen"
        style={{
          fontFamily: "var(--font-family)",
          background: "var(--color-background)",
          color: "var(--color-text)",
        }}
      >
        {page.sections.map((section) => (
          <SectionRenderer key={section.id} section={section} />
        ))}
      </div>
    </ThemeProvider>
  )
}
