import NoteListItem from "@/components/NoteListItem";

import { type Note } from "@/types";

type NoteListProps = {
  notes: Note[];
  onDeleteNote: (id: number) => void;
};

export default function NoteList({ notes, onDeleteNote }: NoteListProps) {
  if (notes.length === 0) {
    return <p className="text-gray-500 text-sm text-center">No notes found</p>;
  }

  return (
    <div className="space-y-4">
      {notes.map((note) => (
        <NoteListItem key={note.id} note={note} onDeleteNote={onDeleteNote} />
      ))}
    </div>
  );
}
