import { z } from "zod";

export const bookingSchema = z.object({
  title: z.string().min(1, "Заголовок обов'язковий"),
  description: z.string().optional(),
  startTime: z.string().min(1, "Початок обов'язковий"),
  endTime: z.string().min(1, "Кінець обов'язковий"),
});
export type BookingFormValues = z.infer<typeof bookingSchema>;