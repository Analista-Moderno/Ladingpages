import { NextRequest, NextResponse } from "next/server"
import { repository } from "@/lib/repository"
import { PageSchema } from "@/lib/schemas/page.schema"

interface Props {
  params: { id: string }
}

export async function GET(_: NextRequest, { params }: Props) {
  const page = await repository.findById(params.id)
  if (!page) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(page)
}

export async function PUT(req: NextRequest, { params }: Props) {
  const existing = await repository.findById(params.id)
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 })
  const body = await req.json()
  const updated = PageSchema.parse({ ...existing, ...body, id: params.id })
  const saved = await repository.save(updated)
  return NextResponse.json(saved)
}

export async function DELETE(_: NextRequest, { params }: Props) {
  await repository.delete(params.id)
  return new NextResponse(null, { status: 204 })
}
