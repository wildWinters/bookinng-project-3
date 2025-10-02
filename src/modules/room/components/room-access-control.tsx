import type { UserRole } from "@/shared/types/user.types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRoomAccessControl } from "../hook/use-room-access-controll";

interface RoomAccessControlProps {
  roomId: string;
  onAddUser: (email: string, role: UserRole) => Promise<void>;
}

export function RoomAccessControl({
  roomId,
  onAddUser,
}: RoomAccessControlProps) {
  const { email, role, isLoading, setEmail, setRole, handleSubmit } =
    useRoomAccessControl({ onAddUser });

  return (
    <div className="mt-4 p-4 border rounded-lg">
      <h3 className="font-medium mb-2">Додати користувача до кімнати</h3>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          type="email"
          placeholder="Email користувача"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Select
          value={role}
          onValueChange={(value: UserRole) => setRole(value)}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Роль" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="user">Користувач</SelectItem>
            <SelectItem value="admin">Адміністратор</SelectItem>
          </SelectContent>
        </Select>
        <Button type="submit" disabled={isLoading}>
          Додати
        </Button>
      </form>
    </div>
  );
}
