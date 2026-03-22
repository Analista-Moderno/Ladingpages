import { z } from "zod"

// ─── Primitives ───────────────────────────────────────────────────────────────

export const ButtonSchema = z.object({
  text: z.string(),
  href: z.string(),
  variant: z.enum(["primary", "secondary", "outline", "ghost"]).default("primary"),
  size: z.enum(["sm", "md", "lg"]).default("md"),
  openInNewTab: z.boolean().optional(),
})
export type Button = z.infer<typeof ButtonSchema>

export const ImageSchema = z.object({
  src: z.string(),
  alt: z.string(),
  width: z.number().optional(),
  height: z.number().optional(),
})
export type Image = z.infer<typeof ImageSchema>

// ─── Theme ────────────────────────────────────────────────────────────────────

export const ThemeSchema = z.object({
  primaryColor: z.string().default("#6366f1"),
  secondaryColor: z.string().default("#f59e0b"),
  backgroundColor: z.string().default("#ffffff"),
  surfaceColor: z.string().default("#f8fafc"),
  textColor: z.string().default("#0f172a"),
  accentColor: z.string().default("#06b6d4"),
  fontFamily: z.enum(["inter", "poppins", "satoshi"]).default("inter"),
  borderRadius: z.enum(["none", "sm", "md", "lg", "full"]).default("md"),
})
export type Theme = z.infer<typeof ThemeSchema>

// ─── Sections ─────────────────────────────────────────────────────────────────

const SectionBase = z.object({
  id: z.string(),
  visible: z.boolean().default(true),
  paddingY: z.enum(["sm", "md", "lg", "xl"]).default("lg"),
  background: z.string().optional(),
})

export const HeroSectionSchema = SectionBase.extend({
  type: z.literal("hero"),
  badge: z.string().optional(),
  headline: z.string(),
  subheadline: z.string(),
  ctaButton: ButtonSchema,
  secondaryButton: ButtonSchema.optional(),
  image: ImageSchema,
  layout: z.enum(["image-right", "image-left", "centered", "full-bleed"]).default("image-right"),
})
export type HeroSection = z.infer<typeof HeroSectionSchema>

export const ProductCardSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  comparePrice: z.number().optional(),
  images: z.array(ImageSchema),
  badge: z.string().optional(),
  ctaButton: ButtonSchema,
  qrDemoImage: ImageSchema.optional(),
})
export type ProductCard = z.infer<typeof ProductCardSchema>

export const ProductsSectionSchema = SectionBase.extend({
  type: z.literal("products"),
  headline: z.string(),
  subheadline: z.string().optional(),
  products: z.array(ProductCardSchema),
})
export type ProductsSection = z.infer<typeof ProductsSectionSchema>

export const StepSchema = z.object({
  id: z.string(),
  icon: z.string(),
  title: z.string(),
  description: z.string(),
})

export const HowItWorksSectionSchema = SectionBase.extend({
  type: z.literal("how-it-works"),
  headline: z.string(),
  subheadline: z.string().optional(),
  steps: z.array(StepSchema),
})
export type HowItWorksSection = z.infer<typeof HowItWorksSectionSchema>

export const TestimonialSchema = z.object({
  id: z.string(),
  author: z.string(),
  role: z.string().optional(),
  avatar: ImageSchema.optional(),
  text: z.string(),
  rating: z.number().min(1).max(5).optional(),
})

export const TestimonialsSectionSchema = SectionBase.extend({
  type: z.literal("testimonials"),
  headline: z.string(),
  subheadline: z.string().optional(),
  testimonials: z.array(TestimonialSchema),
})
export type TestimonialsSection = z.infer<typeof TestimonialsSectionSchema>

export const CtaSectionSchema = SectionBase.extend({
  type: z.literal("cta"),
  headline: z.string(),
  subheadline: z.string().optional(),
  ctaButton: ButtonSchema,
  backgroundVariant: z.enum(["brand", "dark", "light", "gradient"]).default("gradient"),
})
export type CtaSection = z.infer<typeof CtaSectionSchema>

export const FaqItemSchema = z.object({
  id: z.string(),
  question: z.string(),
  answer: z.string(),
})

export const FaqSectionSchema = SectionBase.extend({
  type: z.literal("faq"),
  headline: z.string(),
  items: z.array(FaqItemSchema),
})
export type FaqSection = z.infer<typeof FaqSectionSchema>

// Discriminated union of all section types
export const SectionSchema = z.discriminatedUnion("type", [
  HeroSectionSchema,
  ProductsSectionSchema,
  HowItWorksSectionSchema,
  TestimonialsSectionSchema,
  CtaSectionSchema,
  FaqSectionSchema,
])
export type Section = z.infer<typeof SectionSchema>
export type SectionType = Section["type"]

// ─── Page ─────────────────────────────────────────────────────────────────────

export const PageMetaSchema = z.object({
  title: z.string(),
  description: z.string(),
  ogImage: z.string().optional(),
  lang: z.string().default("pt-BR"),
})

export const PageSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  status: z.enum(["draft", "active", "paused"]).default("draft"),
  meta: PageMetaSchema,
  theme: ThemeSchema.default({
    primaryColor: "#6366f1",
    secondaryColor: "#f59e0b",
    backgroundColor: "#ffffff",
    surfaceColor: "#f8fafc",
    textColor: "#0f172a",
    accentColor: "#06b6d4",
    fontFamily: "inter",
    borderRadius: "md",
  }),
  sections: z.array(SectionSchema),
  createdAt: z.string(),
  updatedAt: z.string(),
})
export type Page = z.infer<typeof PageSchema>
