import { useEffect, useState, type FormEvent } from 'react'
import type { Note } from '../../types/note'
import { htmlToPreview } from './notesService'
import { RichTextEditor } from './RichTextEditor'

type NoteEditorModalProps = {
  note: Note | null
  onClose: () => void
  onSave: (input: { title: string; content: string; tag: string }) => void
}

export function NoteEditorModal({
  note,
  onClose,
  onSave,
}: NoteEditorModalProps) {
  const isEdit = Boolean(note)
  const [title, setTitle] = useState(note?.title ?? '')
  const [tag, setTag] = useState(note?.tag ?? '')
  const [content, setContent] = useState(note?.content ?? '<p></p>')
  const [error, setError] = useState('')

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      setError('Title is required')
      return
    }
    if (!htmlToPreview(content)) {
      setError('Content is required')
      return
    }

    try {
      onSave({
        title: trimmedTitle,
        content,
        tag: tag.trim() || 'General',
      })
    } catch (saveError) {
      const message =
        saveError instanceof Error ? saveError.message : 'Unable to save note'
      setError(message)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface-900/40 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-editor-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-surface-200 bg-white p-5 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.45)] sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <h2
              id="note-editor-title"
              className="font-display text-xl font-semibold text-surface-900"
            >
              {isEdit ? 'Edit note' : 'New note'}
            </h2>
            <p className="mt-1 text-sm text-surface-700/65">
              Use the toolbar to format your content.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-sm text-surface-700/70 transition hover:bg-surface-100 hover:text-surface-900"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <label className="grid gap-1.5 text-sm font-medium text-surface-800">
            Title
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
              className="rounded-lg border border-surface-200 bg-surface-50 px-3.5 py-2.5 text-sm text-surface-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
            />
          </label>

          <label className="grid gap-1.5 text-sm font-medium text-surface-800">
            Tag
            <input
              type="text"
              value={tag}
              onChange={(event) => setTag(event.target.value)}
              placeholder="General"
              className="rounded-lg border border-surface-200 bg-surface-50 px-3.5 py-2.5 text-sm text-surface-900 outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
            />
          </label>

          <div className="grid gap-1.5">
            <span className="text-sm font-medium text-surface-800">Content</span>
            <RichTextEditor content={content} onChange={setContent} />
          </div>

          {error ? (
            <p className="m-0 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-surface-200 bg-white px-4 py-2.5 text-sm font-medium text-surface-800 transition hover:bg-surface-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
            >
              {isEdit ? 'Save changes' : 'Create note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
