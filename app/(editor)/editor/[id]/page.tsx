import { repository } from "@/lib/repository"
import { notFound } from "next/navigation"
import { EditorShell } from "@/components/editor/EditorShell"

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditorPage({ params }: Props) {
  const { id } = await params
  const page = await repository.findById(id)
  if (!page) notFound()
  return <EditorShell page={page} />
}
