import { repository } from "@/lib/repository"
import { LandingPageRenderer } from "@/components/landing/LandingPageRenderer"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await repository.findBySlug(params.slug)
  if (!page) return { title: "Página não encontrada" }
  return {
    title: page.meta.title,
    description: page.meta.description,
    openGraph: {
      title: page.meta.title,
      description: page.meta.description,
      images: page.meta.ogImage ? [page.meta.ogImage] : [],
    },
  }
}

export default async function LandingPage({ params }: Props) {
  const page = await repository.findBySlug(params.slug)
  if (!page || page.status === "draft") notFound()
  return <LandingPageRenderer page={page} />
}
