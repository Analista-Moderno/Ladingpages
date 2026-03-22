"use client"
import { Button as ButtonType } from "@/lib/schemas/page.schema"
import { TextField } from "./TextField"
import { SelectField } from "./SelectField"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

interface Props {
  label: string
  value: ButtonType
  onChange: (value: ButtonType) => void
}

export function ButtonField({ label, value, onChange }: Props) {
  const update = (patch: Partial<ButtonType>) => onChange({ ...value, ...patch })

  return (
    <div className="space-y-3 p-3 bg-slate-50 rounded-lg border">
      <Label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">{label}</Label>
      <TextField label="Texto" value={value.text} onChange={(v) => update({ text: v })} />
      <TextField label="Link (href)" value={value.href} onChange={(v) => update({ href: v })} placeholder="https://..." />
      <div className="grid grid-cols-2 gap-2">
        <SelectField
          label="Estilo"
          value={value.variant}
          onChange={(v) => update({ variant: v as ButtonType["variant"] })}
          options={[
            { value: "primary", label: "Primário" },
            { value: "secondary", label: "Secundário" },
            { value: "outline", label: "Contorno" },
            { value: "ghost", label: "Ghost" },
          ]}
        />
        <SelectField
          label="Tamanho"
          value={value.size}
          onChange={(v) => update({ size: v as ButtonType["size"] })}
          options={[
            { value: "sm", label: "Pequeno" },
            { value: "md", label: "Médio" },
            { value: "lg", label: "Grande" },
          ]}
        />
      </div>
      <div className="flex items-center gap-2">
        <Switch
          checked={value.openInNewTab ?? false}
          onCheckedChange={(v) => update({ openInNewTab: v })}
        />
        <Label className="text-xs text-slate-600">Abrir em nova aba</Label>
      </div>
    </div>
  )
}
