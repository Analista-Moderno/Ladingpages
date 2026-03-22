"use client"

import React, { createContext, useContext, useReducer, useCallback } from "react"
import { Page, Section, Theme, PageMetaSchema } from "@/lib/schemas/page.schema"
import { z } from "zod"

type PageMeta = z.infer<typeof PageMetaSchema>

type EditorState = {
  page: Page
  selectedSectionId: string | null
  isDirty: boolean
  isSaving: boolean
}

type EditorAction =
  | { type: "SET_PAGE"; payload: Page }
  | { type: "UPDATE_SECTION"; sectionId: string; patch: Partial<Section> }
  | { type: "UPDATE_THEME"; patch: Partial<Theme> }
  | { type: "UPDATE_META"; patch: Partial<PageMeta> }
  | { type: "UPDATE_PAGE_FIELD"; field: string; value: unknown }
  | { type: "ADD_SECTION"; section: Section }
  | { type: "REMOVE_SECTION"; sectionId: string }
  | { type: "MOVE_SECTION"; sectionId: string; direction: "up" | "down" }
  | { type: "TOGGLE_SECTION_VISIBILITY"; sectionId: string }
  | { type: "SELECT_SECTION"; sectionId: string | null }
  | { type: "SET_SAVING"; value: boolean }
  | { type: "MARK_SAVED" }

function editorReducer(state: EditorState, action: EditorAction): EditorState {
  switch (action.type) {
    case "SET_PAGE":
      return { ...state, page: action.payload, isDirty: false }

    case "UPDATE_SECTION":
      return {
        ...state,
        isDirty: true,
        page: {
          ...state.page,
          sections: state.page.sections.map((s) =>
            s.id === action.sectionId ? ({ ...s, ...action.patch } as Section) : s
          ),
        },
      }

    case "UPDATE_THEME":
      return {
        ...state,
        isDirty: true,
        page: { ...state.page, theme: { ...state.page.theme, ...action.patch } },
      }

    case "UPDATE_META":
      return {
        ...state,
        isDirty: true,
        page: { ...state.page, meta: { ...state.page.meta, ...action.patch } },
      }

    case "UPDATE_PAGE_FIELD":
      return {
        ...state,
        isDirty: true,
        page: { ...state.page, [action.field]: action.value },
      }

    case "ADD_SECTION":
      return {
        ...state,
        isDirty: true,
        page: { ...state.page, sections: [...state.page.sections, action.section] },
      }

    case "REMOVE_SECTION":
      return {
        ...state,
        isDirty: true,
        selectedSectionId: state.selectedSectionId === action.sectionId ? null : state.selectedSectionId,
        page: {
          ...state.page,
          sections: state.page.sections.filter((s) => s.id !== action.sectionId),
        },
      }

    case "MOVE_SECTION": {
      const sections = [...state.page.sections]
      const idx = sections.findIndex((s) => s.id === action.sectionId)
      if (idx === -1) return state
      const newIdx = action.direction === "up" ? idx - 1 : idx + 1
      if (newIdx < 0 || newIdx >= sections.length) return state
      ;[sections[idx], sections[newIdx]] = [sections[newIdx], sections[idx]]
      return { ...state, isDirty: true, page: { ...state.page, sections } }
    }

    case "TOGGLE_SECTION_VISIBILITY":
      return {
        ...state,
        isDirty: true,
        page: {
          ...state.page,
          sections: state.page.sections.map((s) =>
            s.id === action.sectionId ? ({ ...s, visible: !s.visible } as Section) : s
          ),
        },
      }

    case "SELECT_SECTION":
      return { ...state, selectedSectionId: action.sectionId }

    case "SET_SAVING":
      return { ...state, isSaving: action.value }

    case "MARK_SAVED":
      return { ...state, isDirty: false, isSaving: false }

    default:
      return state
  }
}

type EditorContextValue = {
  state: EditorState
  dispatch: React.Dispatch<EditorAction>
  savePage: () => Promise<void>
}

const EditorContext = createContext<EditorContextValue | null>(null)

export function EditorProvider({ page, children }: { page: Page; children: React.ReactNode }) {
  const [state, dispatch] = useReducer(editorReducer, {
    page,
    selectedSectionId: null,
    isDirty: false,
    isSaving: false,
  })

  const savePage = useCallback(async () => {
    dispatch({ type: "SET_SAVING", value: true })
    try {
      await fetch(`/api/pages/${state.page.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state.page),
      })
      dispatch({ type: "MARK_SAVED" })
    } catch {
      dispatch({ type: "SET_SAVING", value: false })
    }
  }, [state.page])

  return (
    <EditorContext.Provider value={{ state, dispatch, savePage }}>
      {children}
    </EditorContext.Provider>
  )
}

export function useEditor() {
  const ctx = useContext(EditorContext)
  if (!ctx) throw new Error("useEditor must be used inside EditorProvider")
  return ctx
}
