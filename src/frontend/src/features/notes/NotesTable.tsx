import type { Note } from '../../types/note'

type NotesTableProps = {
  notes: Note[]
  onEdit: (note: Note) => void
  onDelete: (noteId: string) => void
}

export function NotesTable({ notes, onEdit, onDelete }: NotesTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-surface-200/80 bg-white shadow-[0_12px_40px_-28px_rgba(15,23,42,0.35)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-surface-200 bg-surface-50/80">
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-surface-700/70 sm:px-5">
                Title
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-surface-700/70 sm:px-5">
                Content Preview
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-surface-700/70 sm:px-5">
                Created
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-surface-700/70 sm:px-5">
                Updated
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-surface-700/70 sm:px-5">
                Tag
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-surface-700/70 sm:px-5">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {notes.map((note) => (
              <tr
                key={note.id}
                className="border-b border-surface-100 transition last:border-b-0 hover:bg-brand-50/40"
              >
                <td className="px-4 py-3.5 text-sm font-medium text-surface-900 sm:px-5">
                  {note.title}
                </td>
                <td className="max-w-xs truncate px-4 py-3.5 text-sm text-surface-700/75 sm:px-5">
                  {note.contentPreview}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-sm text-surface-700/70 sm:px-5">
                  {note.createdAt}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-sm text-surface-700/70 sm:px-5">
                  {note.updatedAt}
                </td>
                <td className="px-4 py-3.5 sm:px-5">
                  <span className="inline-flex rounded-md bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-800 ring-1 ring-inset ring-brand-200/80">
                    {note.tag}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 sm:px-5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(note)}
                      className="rounded-md border border-surface-200 bg-white px-2.5 py-1 text-xs font-medium text-surface-800 transition hover:bg-surface-50"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(note.id)}
                      className="rounded-md border border-red-200 bg-white px-2.5 py-1 text-xs font-medium text-red-700 transition hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
