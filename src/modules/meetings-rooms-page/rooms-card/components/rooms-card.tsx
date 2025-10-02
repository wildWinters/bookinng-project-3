import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
  CardDescription,
} from "@/shared/shad-cn/card";
import { Button } from "@/shared/shad-cn/button";
import { Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/shared/shad-cn/badge";
import { format } from "date-fns";
import { uk } from "date-fns/locale";

interface RoomCardProps {
  room: {
    id: string;
    name: string;
    description: string;
    capacity?: number;
    updatedAt?: string;
  };
  onEdit: () => void;
  onDelete: () => void;
}

export default function RoomCard({ room, onEdit, onDelete }: RoomCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">{room.name}</CardTitle>
            {room.updatedAt && (
              <CardDescription className="text-xs mt-1">
                Оновлено:{" "}
                {format(new Date(room.updatedAt), "PPp", { locale: uk })}
              </CardDescription>
            )}
          </div>
          <Badge variant="outline" className="ml-2">
            {room.capacity || "Невідомо"} місць
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground">
          {room.description || "Опис відсутній"}
        </p>
      </CardContent>
      <CardFooter className="flex justify-end gap-2 pt-2">
        <Button variant="outline" size="sm" onClick={onEdit} className="gap-1">
          <Pencil className="h-3.5 w-3.5" />
          <span>Змінити</span>
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={onDelete}
          className="gap-1"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Видалити</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
