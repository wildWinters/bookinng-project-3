import { z } from "zod";

export const roomSchema = z.object({
  name: z
    .string()
    .min(1, { message: "Назва кімнати обов'язкова" })
    .max(100, { message: "Максимальна довжина назви 100 символів" }),
  
  description: z
    .string()
    .max(500, { message: "Максимальна довжина опису 500 символів" })
    .optional()
    .default(""),
    
  capacity: z.coerce
    .number({
      required_error: "Будь ласка, вкажіть кількість місць",
      invalid_type_error: "Кількість місць має бути числом",
    })
    .int({ message: "Кількість місць має бути цілим числом" })
    .min(1, { message: "Мінімальна кількість місць - 1" })
    .max(100, { message: "Максимальна кількість місць - 100" })
    .default(1),
});

export type RoomFormValues = z.infer<typeof roomSchema>;
