import type { Note } from '../../types/note'

export const seedNotes: Note[] = [
  {
    id: 'note-1',
    userId: 'user-1',
    title: 'Project Kickoff',
    content:
      '<p>Defined initial milestones, owners, and high-level timeline.</p>',
    contentPreview:
      'Defined initial milestones, owners, and high-level timeline.',
    createdAt: '2026-11-20',
    updatedAt: '2026-11-25',
    tag: 'Planning',
  },
  {
    id: 'note-2',
    userId: 'user-1',
    title: 'UI Improvements',
    content:
      '<p>Updated login and dashboard flow for faster onboarding.</p>',
    contentPreview: 'Updated login and dashboard flow for faster onboarding.',
    createdAt: '2026-11-22',
    updatedAt: '2026-11-28',
    tag: 'Frontend',
  },
  {
    id: 'note-3',
    userId: 'user-1',
    title: 'Customer Feedback',
    content:
      '<p>Users requested table sorting and quick search for notes.</p>',
    contentPreview:
      'Users requested table sorting and quick search for notes.',
    createdAt: '2026-11-23',
    updatedAt: '2026-11-29',
    tag: 'Feedback',
  },
]
