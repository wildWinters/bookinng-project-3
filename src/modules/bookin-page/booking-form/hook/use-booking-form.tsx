"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useBookingStore } from "../../store/use-booking-store";
import { bookingSchema, type BookingFormValues } from "../schema/booking-schema";
import { fields } from "../mock/mock-fields";

export interface UseBookingFormProps {
  roomId: string;
  id?: string;
  initialData?: Partial<BookingFormValues>;
  onClose?: () => void;
}

export function useBookingForm({ roomId, id, initialData, onClose }: UseBookingFormProps) {
  const { addBooking, editBooking, loading } = useBookingStore();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: initialData || {
      title: "",
      description: "",
      startTime: "",
      endTime: "",
    },
  });

  const onSubmit = form.handleSubmit(async (data: BookingFormValues) => {
    try {
      if (id) {
        await editBooking(id, { ...data, roomId });
      } else {
        await addBooking({ ...data, roomId });
      }
      onClose?.();
    } catch (err) {
      console.log(err);
    }
  });

  return {
    form,
    onSubmit,
    fields,
    loading,
  };
}
