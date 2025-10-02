import type {  BookingFormValues } from "../schema/booking-schema";


export interface FormField {
  name: keyof BookingFormValues;
  type: "text" | "textarea" | "datetime-local";
  placeholder: string;
}


export const fields: FormField[] = [
    { name: "title", type: "text", placeholder: "Заголовок" },
    { name: "description", type: "textarea", placeholder: "Опис" },
    { name: "startTime", type: "datetime-local", placeholder: "Початок" },
    { name: "endTime", type: "datetime-local", placeholder: "Кінець" },
];

