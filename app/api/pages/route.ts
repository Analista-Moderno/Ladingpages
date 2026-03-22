import { NextRequest, NextResponse } from "next/server"
import { repository } from "@/lib/repository"
import { PageSchema } from "@/lib/schemas/page.schema"
import { v4 as uuid } from "uuid"

export async function GET() {
  const pages = await repository.findAll()
  return NextResponse.json(pages)
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const now = new Date().toISOString()
  const page = PageSchema.parse({
    ...body,
    id: body.id || uuid(),
    createdAt: now,
    updatedAt: now,
  })
  const saved = await repository.save(page)
  return NextResponse.json(saved, { status: 201 })
}
