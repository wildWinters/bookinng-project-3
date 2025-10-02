import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/shared/shad-cn/dialog";
import RoomForm from "../../room-form/components/room-form";

interface RoomsDialogProps {
  open: boolean;
  editingRoom: string | null;
  rooms: { id: string; name: string; description: string; capacity?: number }[];
  onClose: () => void;
}

export default function RoomsDialog({ open, editingRoom, rooms, onClose }: RoomsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{editingRoom ? 'Редагувати кімнату' : 'Додати нову кімнату'}</DialogTitle>
        </DialogHeader>
        <RoomForm
          id={editingRoom ?? undefined}
          initialName={editingRoom ? rooms.find(r => r.id === editingRoom)?.name || "" : ""}
          initialDescription={editingRoom ? rooms.find(r => r.id === editingRoom)?.description || "" : ""}
          initialCapacity={editingRoom ? rooms.find(r => r.id === editingRoom)?.capacity || 1 : 1}
          onClose={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}
