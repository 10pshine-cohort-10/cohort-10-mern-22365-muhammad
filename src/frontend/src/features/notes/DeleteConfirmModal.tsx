import { useEffect } from 'react'
import type { Note } from '../../types/note'

type DeleteConfirmModalProps = {
  note: Note
  onCancel: () => void
  onConfirm: () => void
}

export function DeleteConfirmModal({
  note,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onCancel])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface-900/40 p-4 backdrop-blur-[2px]"
      onClick={onCancel}
      role="presentation"
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-note-title"
        aria-describedby="delete-note-desc"
        className="w-full max-w-md rounded-2xl border border-surface-200 bg-white p-5 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.45)] sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <h2
          id="delete-note-title"
          className="font-display text-xl font-semibold text-surface-900"
        >
          Delete note?
        </h2>
        <p id="delete-note-desc" className="mt-2 text-sm text-surface-700/75">
          Are you sure you want to delete{' '}
          <span className="font-medium text-surface-900">“{note.title}”</span>?
          This action cannot be undone.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-surface-200 bg-white px-4 py-2.5 text-sm font-medium text-surface-800 transition hover:bg-surface-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
