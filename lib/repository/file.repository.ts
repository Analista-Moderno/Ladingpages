import fs from "fs/promises"
import path from "path"
import { Page, PageSchema } from "@/lib/schemas/page.schema"
import { PageRepository } from "./page.repository"

const DATA_DIR = path.join(process.cwd(), "data", "pages")

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true })
}

async function readPage(filePath: string): Promise<Page | null> {
  try {
    const raw = await fs.readFile(filePath, "utf-8")
    const data = JSON.parse(raw)
    return PageSchema.parse(data)
  } catch {
    return null
  }
}

export const fileRepository: PageRepository = {
  async findAll() {
    await ensureDir()
    const files = await fs.readdir(DATA_DIR)
    const pages: Page[] = []
    for (const file of files) {
      if (!file.endsWith(".json")) continue
      const page = await readPage(path.join(DATA_DIR, file))
      if (page) pages.push(page)
    }
    return pages.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  },

  async findBySlug(slug: string) {
    await ensureDir()
    const files = await fs.readdir(DATA_DIR)
    for (const file of files) {
      if (!file.endsWith(".json")) continue
      const page = await readPage(path.join(DATA_DIR, file))
      if (page?.slug === slug) return page
    }
    return null
  },

  async findById(id: string) {
    return readPage(path.join(DATA_DIR, `${id}.json`))
  },

  async save(page: Page) {
    await ensureDir()
    page.updatedAt = new Date().toISOString()
    await fs.writeFile(
      path.join(DATA_DIR, `${page.id}.json`),
      JSON.stringify(page, null, 2),
      "utf-8"
    )
    return page
  },

  async delete(id: string) {
    try {
      await fs.unlink(path.join(DATA_DIR, `${id}.json`))
    } catch {}
  },
}
