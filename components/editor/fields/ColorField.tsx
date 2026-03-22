"use client"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

interface Props {
  label: string
  value: string
  onChange: (value: string) => void
}

export function ColorField({ label, value, onChange }: Props) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-slate-600">{label}</Label>
      <div className="flex items-center gap-2">
        <div className="relative">
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
          <div
            className="w-8 h-8 rounded-md border-2 border-slate-200 cursor-pointer"
            style={{ background: value }}
          />
        </div>
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="#000000"
          className="text-sm h-8 font-mono flex-1"
        />
      </div>
    </div>
  )
}
