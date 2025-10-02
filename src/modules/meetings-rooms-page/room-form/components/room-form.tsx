"use client";
import { Input } from "@/shared/shad-cn/input";
import { Textarea } from "@/shared/shad-cn/textarea";
import { Button } from "@/shared/shad-cn/button";
import { useRoomForm } from "../hook/use-room-form";
import { Label } from "@/shared/shad-cn/label";
import { Loader2 } from "lucide-react";

interface RoomFormProps {
  id?: string;
  initialName?: string;
  initialDescription?: string;
  initialCapacity?: number;
  onClose?: () => void;
}

export default function RoomForm({
  id,
  initialName = "",
  initialDescription = "",
  initialCapacity = 1,
  onClose,
}: RoomFormProps) {
  const { register, errors, onSubmit, loading } = useRoomForm({
    id,
    initialName,
    initialDescription,
    initialCapacity,
    onClose,
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Назва кімнати *</Label>
        <Input
          id="name"
          placeholder="Наприклад: Конференц-зал А"
          {...register("name")}
          disabled={loading}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Опис</Label>
        <Textarea
          id="description"
          placeholder="Опишіть особливості кімнати"
          {...register("description")}
          disabled={loading}
          rows={3}
        />
        {errors.description && (
          <p className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="capacity">Кількість місць *</Label>
        <div className="relative max-w-[200px]">
          <Input
            id="capacity"
            type="number"
            min="1"
            max="100"
            className="pr-16"
            {...register("capacity", { 
              valueAsNumber: true,
              required: "Будь ласка, вкажіть кількість місць"
            })}
            disabled={loading}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            місць
          </div>
        </div>
        {errors.capacity && (
          <p className="text-sm text-destructive">
            {errors.capacity.message?.toString()}
          </p>
        )}
      </div>

      <div className="flex justify-end space-x-3 pt-2">
        <Button
          className="text-white"
          type="button"
          variant="outline"
          onClick={onClose}
          disabled={loading}
        >
          Скасувати
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Зберігаємо...
            </>
          ) : id ? (
            "Оновити кімнату"
          ) : (
            "Створити кімнату"
          )}
        </Button>
      </div>
    </form>
  );
}
