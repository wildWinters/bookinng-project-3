"use client";
import { Input } from "@/shared/shad-cn/input";
import { Textarea } from "@/shared/shad-cn/textarea";
import { Button } from "@/shared/shad-cn/button";
import { useBookingForm } from "../hook/use-booking-form";

interface BookingFormProps {
  roomId: string;
  id?: string;
  initialData?: any;
  onClose?: () => void;
}

export default function BookingForm(props: BookingFormProps) {
  const { form, onSubmit, fields, loading } = useBookingForm(props);
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 p-4 border rounded-md bg-white shadow-md"
    >
      {fields.map(({ name, type, placeholder }) => (
        <div key={name}>
          {type === "textarea" ? (
            <Textarea placeholder={placeholder} {...register(name)} />
          ) : (
            <Input type={type} placeholder={placeholder} {...register(name)} />
          )}

          {errors[name] && (
            <p className="text-red-500 text-sm">
              {errors[name]?.message as string}
            </p>
          )}
        </div>
      ))}

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Завантаження..." : props.id ? "Редагувати" : "Створити"}
      </Button>
    </form>
  );
}
