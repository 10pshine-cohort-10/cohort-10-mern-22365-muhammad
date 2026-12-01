import type { Note } from '../../types/note'
import { seedNotes } from './mockNotes'

const NOTES_KEY = 'notes_app_notes'
const PREVIEW_MAX = 120

export type NoteInput = {
  title: string
  content: string
  tag: string
}

function today(): string {
  return new Date().toISOString().slice(0, 10)
}

export function htmlToPreview(html: string): string {
  const text = html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim()

  if (text.length <= PREVIEW_MAX) return text
  return `${text.slice(0, PREVIEW_MAX).trimEnd()}…`
}

function isContentEmpty(html: string): boolean {
  return htmlToPreview(html).length === 0
}

function normalizeNote(note: Note): Note {
  if (note.content) return note
  const preview = note.contentPreview ?? ''
  return {
    ...note,
    content: preview ? `<p>${preview}</p>` : '<p></p>',
    contentPreview: preview,
  }
}

function getAllNotes(): Note[] {
  const raw = localStorage.getItem(NOTES_KEY)
  if (!raw) {
    localStorage.setItem(NOTES_KEY, JSON.stringify(seedNotes))
    return seedNotes.map(normalizeNote)
  }

  try {
    const parsed = JSON.parse(raw) as Note[]
    if (!Array.isArray(parsed)) {
      localStorage.setItem(NOTES_KEY, JSON.stringify(seedNotes))
      return seedNotes.map(normalizeNote)
    }
    return parsed.map(normalizeNote)
  } catch {
    localStorage.setItem(NOTES_KEY, JSON.stringify(seedNotes))
    return seedNotes.map(normalizeNote)
  }
}

function saveAllNotes(notes: Note[]): void {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes))
}

function validateInput(input: NoteInput): {
  title: string
  content: string
  tag: string
  contentPreview: string
} {
  const title = input.title.trim()
  const content = input.content
  const tag = input.tag.trim() || 'General'
  const contentPreview = htmlToPreview(content)

  if (!title) {
    throw new Error('Title is required')
  }
  if (isContentEmpty(content)) {
    throw new Error('Content is required')
  }

  return { title, content, tag, contentPreview }
}

export function getNotesForUser(userId: string): Note[] {
  return getAllNotes().filter((note) => note.userId === userId)
}

export function createNote(userId: string, input: NoteInput): Note {
  const { title, content, tag, contentPreview } = validateInput(input)
  const date = today()
  const note: Note = {
    id: `note-${crypto.randomUUID()}`,
    userId,
    title,
    content,
    contentPreview,
    createdAt: date,
    updatedAt: date,
    tag,
  }

  const notes = getAllNotes()
  saveAllNotes([note, ...notes])
  return note
}

export function updateNote(
  userId: string,
  noteId: string,
  input: NoteInput,
): Note {
  const { title, content, tag, contentPreview } = validateInput(input)
  const notes = getAllNotes()
  const index = notes.findIndex((note) => note.id === noteId)

  if (index === -1) {
    throw new Error('Note not found')
  }
  if (notes[index].userId !== userId) {
    throw new Error('You can only edit your own notes')
  }

  const updated: Note = {
    ...notes[index],
    title,
    content,
    contentPreview,
    tag,
    updatedAt: today(),
  }

  notes[index] = updated
  saveAllNotes(notes)
  return updated
}

export function deleteNote(userId: string, noteId: string): void {
  const notes = getAllNotes()
  const note = notes.find((item) => item.id === noteId)

  if (!note) {
    throw new Error('Note not found')
  }
  if (note.userId !== userId) {
    throw new Error('You can only delete your own notes')
  }

  saveAllNotes(notes.filter((item) => item.id !== noteId))
}
