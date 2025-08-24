import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type DeleteNoteProps = {
  onDeleteNote: () => void;
};

export default function DeleteNote({ onDeleteNote }: DeleteNoteProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" size="sm" className="cursor-pointer">
          Delete
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Note</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your
            note.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <div className="space-x-2">
              <Button variant="secondary" className="cursor-pointer">
                Cancel
              </Button>

              <Button
                variant="destructive"
                size="sm"
                className="cursor-pointer"
                onClick={onDeleteNote}
              >
                Delete
              </Button>
            </div>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
