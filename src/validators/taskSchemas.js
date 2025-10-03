import { z } from "zod";

const statusEnum = ["pending", "in_progress", "done"];

export const createTaskSchema = z.object({
  title: z.string().min(1, "El título es obligatorio").max(255),
  description: z
    .string()
    .max(5000, "La descripción debe tener menos de 5000 caracteres")
    .optional()
    .or(z.literal("")),
  status: z.enum(statusEnum).optional(),
});

export const updateTaskSchema = createTaskSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Debe enviar al menos un campo para actualizar",
  });
