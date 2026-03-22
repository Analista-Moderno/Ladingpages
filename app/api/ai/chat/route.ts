import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const { message, page, history } = await req.json()

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return NextResponse.json({ message: "API key não configurada. Adicione ANTHROPIC_API_KEY no .env.local", patch: null })
  }

  const systemPrompt = `Você é um assistente especialista em edição de landing pages para a plataforma Escaneável Pages.

Você receberá a estrutura JSON de uma página e pedidos de edição em linguagem natural.

Retorne SEMPRE um JSON com este formato:
{
  "message": "descrição do que foi feito",
  "patch": {
    // opcional: "theme" com campos de tema a atualizar
    // opcional: "sectionUpdates" com array de {id, patch} para atualizar seções específicas
    // opcional: outros campos da página (name, slug, status, meta)
  }
}

Exemplos de resposta:

Para mudar cor primária:
{"message": "Cor primária alterada para verde", "patch": {"theme": {"primaryColor": "#16a34a"}}}

Para mudar título do hero:
{"message": "Título do hero atualizado", "patch": {"sectionUpdates": [{"id": "hero-1", "patch": {"headline": "Novo título"}}]}}

Para atualizar tema completo:
{"message": "Tema escuro aplicado", "patch": {"theme": {"primaryColor": "#8b5cf6", "backgroundColor": "#0f172a", "textColor": "#f8fafc", "surfaceColor": "#1e293b"}}}

Página atual:
${JSON.stringify(page, null, 2)}`

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 4096,
        system: systemPrompt,
        messages: [
          ...history.map((m: { role: string; content: string }) => ({
            role: m.role,
            content: m.content,
          })),
          { role: "user", content: message },
        ],
      }),
    })

    const data = await response.json()
    const text = data.content?.[0]?.text || "{}"

    try {
      // Extract JSON from response (handle markdown code blocks)
      const jsonMatch = text.match(/```json\n?([\s\S]*?)\n?```/) || text.match(/\{[\s\S]*\}/)
      const jsonStr = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : text
      const parsed = JSON.parse(jsonStr)
      return NextResponse.json(parsed)
    } catch {
      return NextResponse.json({ message: text, patch: null })
    }
  } catch {
    return NextResponse.json({ message: "Erro ao conectar com a IA. Verifique sua API key.", patch: null })
  }
}
