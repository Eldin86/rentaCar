import { z } from "zod";
import { dateField, startOfTodayUTC } from "./common";

export const createBookingSchema = z
  .object({
    carId: z.number().int().positive("Car id must be a positive number"),
    firstName: z.string().trim().min(1, "First name must be provided"),
    lastName: z.string().trim().min(1, "Last name must be provided"),
    startDate: dateField(),
    endDate: dateField(),
    pickupLocation: z.string().trim().min(1, "Location must be provided"),
    email: z.string().trim().toLowerCase().pipe(z.email("Invalid email")),
    phone: z.string().trim().min(1, "Phone must be provided"),
    licenseNumber: z.string().trim().min(1, "License number must be provided"),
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
