"use client"
import { Section } from "@/lib/schemas/page.schema"
import { HeroForm } from "./sections/HeroForm"
import { HowItWorksForm } from "./sections/HowItWorksForm"
import { ProductsForm } from "./sections/ProductsForm"
import { TestimonialsForm } from "./sections/TestimonialsForm"
import { CtaForm } from "./sections/CtaForm"
import { FaqForm } from "./sections/FaqForm"

export function SectionFormPanel({ section }: { section: Section }) {
  switch (section.type) {
    case "hero": return <HeroForm section={section} />
    case "how-it-works": return <HowItWorksForm section={section} />
    case "products": return <ProductsForm section={section} />
    case "testimonials": return <TestimonialsForm section={section} />
    case "cta": return <CtaForm section={section} />
    case "faq": return <FaqForm section={section} />
    default: return <p className="text-sm text-slate-500">Seção sem editor disponível</p>
  }
}
