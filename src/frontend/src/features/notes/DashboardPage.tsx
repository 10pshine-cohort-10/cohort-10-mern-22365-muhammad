import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { DeleteConfirmModal } from './DeleteConfirmModal'
import { NoteEditorModal } from './NoteEditorModal'
import {
  createNote,
  deleteNote,
  getNotesForUser,
  updateNote,
} from './notesService'
import { NotesTable } from './NotesTable'
import type { Note } from '../../types/note'

export function DashboardPage() {
  const { user } = useAuth()
  const [notes, setNotes] = useState(() =>
    user ? getNotesForUser(user.id) : [],
  )
  const [editorOpen, setEditorOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [noteToDelete, setNoteToDelete] = useState<Note | null>(null)
  const [error, setError] = useState('')

  const refreshNotes = () => {
    if (!user) return
    setNotes(getNotesForUser(user.id))
  }

  const openCreate = () => {
    setEditingNote(null)
    setError('')
    setEditorOpen(true)
  }

  const openEdit = (note: Note) => {
    setEditingNote(note)
    setError('')
    setEditorOpen(true)
  }

  const closeEditor = () => {
    setEditorOpen(false)
    setEditingNote(null)
  }

  const handleSave = (input: {
    title: string
    content: string
    tag: string
  }) => {
    if (!user) return

    if (editingNote) {
      updateNote(user.id, editingNote.id, input)
    } else {
      createNote(user.id, input)
    }
    refreshNotes()
    closeEditor()
    setError('')
  }

  const requestDelete = (noteId: string) => {
    const note = notes.find((item) => item.id === noteId) ?? null
    setNoteToDelete(note)
  }

  const cancelDelete = () => {
    setNoteToDelete(null)
  }

  const confirmDelete = () => {
    if (!user || !noteToDelete) return

    try {
      deleteNote(user.id, noteToDelete.id)
      refreshNotes()
      setNoteToDelete(null)
      setError('')
    } catch (deleteError) {
      const message =
        deleteError instanceof Error
          ? deleteError.message
          : 'Unable to delete note'
      setError(message)
      setNoteToDelete(null)
    }
  }

  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-surface-900 sm:text-3xl">
            All Notes
          </h1>
          <p className="mt-1 text-sm text-surface-700/65">
            {notes.length} notes in your workspace
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          New note
        </button>
      </div>

      {error ? (
        <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      {notes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-surface-200 bg-white/70 px-6 py-12 text-center">
          <p className="font-medium text-surface-900">No notes yet</p>
          <p className="mt-1 text-sm text-surface-700/65">
            Create your first note to get started.
          </p>
          <button
            type="button"
            onClick={openCreate}
            className="mt-4 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            New note
          </button>
        </div>
      ) : (
        <NotesTable
          notes={notes}
          onEdit={openEdit}
          onDelete={requestDelete}
        />
      )}

      {editorOpen ? (
        <NoteEditorModal
          note={editingNote}
          onClose={closeEditor}
          onSave={handleSave}
        />
      ) : null}

      {noteToDelete ? (
        <DeleteConfirmModal
          note={noteToDelete}
          onCancel={cancelDelete}
          onConfirm={confirmDelete}
        />
      ) : null}
    </section>
  )
}
