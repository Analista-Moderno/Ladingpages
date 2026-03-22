import { repository } from "@/lib/repository"
import Link from "next/link"
import { Page } from "@/lib/schemas/page.schema"

function StatusBadge({ status }: { status: Page["status"] }) {
  const colors = {
    active: "bg-green-100 text-green-700",
    draft: "bg-slate-100 text-slate-600",
    paused: "bg-yellow-100 text-yellow-700",
  }
  const labels = { active: "Ativa", draft: "Rascunho", paused: "Pausada" }
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors[status]}`}>
      {labels[status]}
    </span>
  )
}

export default async function AdminPage() {
  const pages = await repository.findAll()

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">Escaneável Pages</h1>
            <p className="text-sm text-slate-500">Plataforma de landing pages</p>
          </div>
          <Link
            href="/admin/new"
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
          >
            + Nova página
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {pages.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-400 mb-4">Nenhuma página criada ainda.</p>
            <Link
              href="/admin/new"
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Criar primeira página
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pages.map((page) => (
              <div
                key={page.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Preview strip */}
                <div
                  className="h-3"
                  style={{ background: page.theme.primaryColor }}
                />

                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h2 className="font-semibold text-slate-800 text-sm truncate">{page.name}</h2>
                    <StatusBadge status={page.status} />
                  </div>
                  <p className="text-xs text-slate-400 mb-4">/{page.slug}</p>

                  <div className="text-xs text-slate-500 mb-4">
                    {page.sections.filter((s) => s.visible).length} seções visíveis
                    {" · "}
                    Atualizado {new Date(page.updatedAt).toLocaleDateString("pt-BR")}
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={`/editor/${page.id}`}
                      className="flex-1 text-center py-2 text-xs font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                      Editar
                    </Link>
                    <Link
                      href={`/p/${page.slug}`}
                      target="_blank"
                      className="px-3 py-2 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      Ver
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
