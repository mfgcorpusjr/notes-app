import { useState, useEffect } from "react";

import { Card, CardContent } from "@/components/ui/card";
import NoteForm from "@/components/NoteForm";
import NoteList from "@/components/NoteList";

import { type Note } from "@/types";

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const data = localStorage.getItem("notes");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const handleAddNote = (note: Note) => {
    setNotes((notes) => [...notes, note]);
  };

  const handleDeleteNote = (id: number) => {
    setNotes((notes) => notes.filter((note) => note.id !== id));
  };

  return (
    <Card className="max-w-lg mx-auto">
      <CardContent className="space-y-4">
        <h2 className="text-2xl text-center font-bold">Notes App</h2>

        <NoteForm onAddNote={handleAddNote} />

        <NoteList notes={notes} onDeleteNote={handleDeleteNote} />
      </CardContent>
    </Card>
  );
}
