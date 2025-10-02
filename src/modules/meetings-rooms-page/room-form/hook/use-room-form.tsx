"use client";
import { useForm, type FieldValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRoomStore } from "../../store/use-room-store";
import { roomSchema } from "../../schema/room-schema";

export interface UseRoomFormProps {
  id?: string;
  initialName?: string;
  initialDescription?: string;
  initialCapacity?: number;
  onClose?: () => void;
}

type FormValues = {
  name: string;
  description: string;
  capacity: number | string;
};

export function useRoomForm({
  id,
  initialName = "",
  initialDescription = "",
  initialCapacity = 1,
  onClose,
}: UseRoomFormProps) {
  const { addRoom, editRoom, loading } = useRoomStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(roomSchema),
    defaultValues: { 
      name: initialName, 
      description: initialDescription || "",
      capacity: initialCapacity,
    },
  } as any); // Temporary type assertion to bypass the type error

  const onSubmit = async (data: FormValues) => {
    try {
      // Convert capacity to number if it's a string
      const capacity = typeof data.capacity === 'string' 
        ? parseInt(data.capacity, 10) 
        : data.capacity;

      if (id) {
        await editRoom(id, {
          name: data.name,
          description: data.description,
          capacity
        });
      } else {
        await addRoom(data.name, data.description, capacity);
      }
      onClose?.();
    } catch (error) {
      console.error("Failed to save room:", error);
    }
  };

  return {
    register,
    errors,
    onSubmit: handleSubmit(onSubmit as (data: FieldValues) => Promise<void>),
    loading,
    id,
  };
}
