import { Card, CardContent } from "@/components/ui/card";
import DeleteNote from "@/components/DeleteNote";

import { type Note } from "@/types";

type NoteListItemProps = {
  note: Note;
  onDeleteNote: (id: number) => void;
};

export default function NoteListItem({
  note,
  onDeleteNote,
}: NoteListItemProps) {
  const borderLeftColor =
    note.priority === "Low"
      ? "border-l-green-500"
      : note.priority === "Medium"
      ? "border-l-orange-500"
      : "border-l-red-500";

  return (
    <Card className={`border-l-4 ${borderLeftColor}`}>
      <CardContent className="space-y-2">
        <h3 className="font-semibold">{note.title}</h3>

        <div className="text-sm">
          <p>
            <strong>Priority:</strong> {note.priority}
          </p>
          <p>
            <strong>Category:</strong> {note.category}
          </p>
        </div>

        <p className="text-sm text-gray-500">{note.description}</p>

        <DeleteNote onDeleteNote={() => onDeleteNote(note.id)} />
      </CardContent>
    </Card>
  );
}
