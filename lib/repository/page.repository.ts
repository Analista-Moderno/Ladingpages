import { Page } from "@/lib/schemas/page.schema"

export interface PageRepository {
  findAll(): Promise<Page[]>
  findBySlug(slug: string): Promise<Page | null>
  findById(id: string): Promise<Page | null>
  save(page: Page): Promise<Page>
  delete(id: string): Promise<void>
}
