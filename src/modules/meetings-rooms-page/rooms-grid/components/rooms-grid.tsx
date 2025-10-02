// import RoomCard from "./RoomCard";
import RoomCard from "../../rooms-card/components/rooms-card";

interface RoomsGridProps {
  rooms: { id: string; name: string; description: string; capacity?: number; updatedAt?: string }[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function RoomsGrid({ rooms, onEdit, onDelete }: RoomsGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {rooms.map(room => (
        <RoomCard
          key={room.id}
          room={room}
          onEdit={() => onEdit(room.id)}
          onDelete={() => {
            if (confirm('Ви впевнені, що хочете видалити цю кімнату?')) {
              onDelete(room.id);
            }
          }}
        />
      ))}
    </div>
  );
}
