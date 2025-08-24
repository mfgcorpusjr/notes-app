import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import { type Note } from "@/types";

type NoteFormProps = {
  onAddNote: (note: Note) => void;
};

export default function NoteForm({ onAddNote }: NoteFormProps) {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Work");
  const [description, setDescription] = useState("");

  const toggleFormVisible = () => setIsFormVisible((v) => !v);

  const handleAddNote = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const note = {
      id: Date.now(),
      title,
      priority,
      category,
      description,
    };
    onAddNote(note);

    setTitle("");
    setPriority("Medium");
    setCategory("Work");
    setDescription("");
  };

  return (
    <>
      <Button
        variant="secondary"
        size="sm"
        className="w-full cursor-pointer"
        onClick={toggleFormVisible}
      >
        {isFormVisible ? "Hide Form" : "Add Note"}
      </Button>

      {isFormVisible && (
        <form onSubmit={handleAddNote} className="space-y-4">
          <div>
            <label htmlFor="title" className="text-sm">
              Title
            </label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="priority" className="text-sm">
              Priority
            </label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger id="priority" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Low">🟢 Low</SelectItem>
                <SelectItem value="Medium">🟠 Medium</SelectItem>
                <SelectItem value="High">🔴 High</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label htmlFor="category" className="text-sm">
              Category
            </label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="category" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Personal">🏠 Personal</SelectItem>
                <SelectItem value="Work">🗂️ Work</SelectItem>
                <SelectItem value="Ideas">💡 Ideas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label htmlFor="description" className="text-sm">
              Description
            </label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <Button
            disabled={
              title.trim().length === 0 || description.trim().length === 0
            }
            className="w-full cursor-pointer"
          >
            Add Note
          </Button>
        </form>
      )}
    </>
  );
}
