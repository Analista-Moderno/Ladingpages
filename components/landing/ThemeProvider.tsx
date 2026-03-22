"use client"

import { Theme } from "@/lib/schemas/page.schema"

const fontMap = {
  inter: "'Inter', sans-serif",
  poppins: "'Poppins', sans-serif",
  satoshi: "'Satoshi', sans-serif",
}

const radiusMap = {
  none: "0",
  sm: "0.25rem",
  md: "0.5rem",
  lg: "0.75rem",
  full: "9999px",
}

export function ThemeProvider({ theme, children }: { theme: Theme; children: React.ReactNode }) {
  const cssVars = {
    "--color-primary": theme.primaryColor,
    "--color-secondary": theme.secondaryColor,
    "--color-background": theme.backgroundColor,
    "--color-surface": theme.surfaceColor,
    "--color-text": theme.textColor,
    "--color-accent": theme.accentColor,
    "--font-family": fontMap[theme.fontFamily],
    "--radius": radiusMap[theme.borderRadius],
  } as React.CSSProperties

  return (
    <div style={cssVars} className="font-[var(--font-family)]">
      {children}
    </div>
  )
}
