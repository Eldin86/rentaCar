import {
  Category,
  Transmission,
  FuelType,
  CarStatus,
} from "../../generated/prisma/client";
import { z } from "zod";
import { dateField, startOfTodayUTC } from "./common";

export const createCarSchema = z.object({
  brand: z.string().trim().min(1, "Brand is required"),
  model: z.string().trim().min(1, "Model is required"),
  year: z
    .number()
    .int()
    .min(1990, "Year must be greater than or equal to 1990")
    .max(
      new Date().getFullYear() + 1,
      `Year cannot exceed ${new Date().getFullYear() + 1}`,
    ),
  plate: z.string().trim().min(1, "Plate is required"),
  category: z.enum(Category),
  transmission: z.enum(Transmission),
  fuel: z.enum(FuelType),
  seats: z
    .number()
    .int()
    .min(2, "Seats must be greater than or equal to 2")
    .max(9, "Seats cannot exceed 9"),
  pricePerDay: z.number().positive("Price per day must be greater than 0"),
  location: z.string().trim().min(1, "Location is required"),
});

export const updateCarSchema = createCarSchema
  .partial()
  .extend({
    status: z.enum(CarStatus).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "You have to edit at least one field",
  });

export const carAvailabilitySchema = z
  .object({
    startDate: dateField(),
    endDate: dateField(),
  })
  .refine((data) => data.endDate > data.startDate, {
    message: "End date must be after start date",
    path: ["endDate"],
    when(payload) {
      return !payload.issues.some(
        (issue) =>
          issue.path?.[0] === "startDate" || issue.path?.[0] === "endDate",
      );
    },
  })
  .refine(
    (data) => {
      return data.startDate >= startOfTodayUTC();
    },
    {
      message: "Start date can not be in the past",
      path: ["startDate"],
      when(payload) {
        return !payload.issues.some((issue) => issue.path?.[0] === "startDate");
      },
    },
  );
