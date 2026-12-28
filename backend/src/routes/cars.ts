import express from "express";
import { prisma } from "../lib/prisma";
import { Category, CarStatus, Prisma } from "../../generated/prisma/client";
import {
  carAvailabilitySchema,
  createCarSchema,
  updateCarSchema,
} from "../schemas/car";
import { z } from "zod";
import { parseId } from "../utils/parseId";
import { serializeCar } from "../utils/serializeCar";
import { overlappingBookingsWhere } from "../utils/bookingOverlap";

const router = express.Router();

// GET /cars - Returns a list of all cars in the database
router.get("/", async (req, res) => {
  const { query } = req;

  if (
    query.status &&
    !Object.values(CarStatus).includes(query.status as CarStatus)
  ) {
    return res.status(400).json({
      error: "Invalid car status",
    });
  }

  if (
    query.category &&
    !Object.values(Category).includes(query.category as Category)
  ) {
    return res.status(400).json({
      error: "Invalid category",
    });
  }

  const hasStart = query.startDate !== undefined;
  const hasEnd = query.endDate !== undefined;

  // Exactly one date sent (true !== false) → bad request
  if (hasStart !== hasEnd) {
    return res.status(400).json({
      error: "Both startDate and endDate are required",
    });
  }

  const where: Prisma.CarWhereInput = {};
  if (query.category) {
    where.category = query.category as Category;
  }
  if (query.status) {
    where.status = query.status as CarStatus;
  }

  // Availability search: only when both dates are sent
  if (hasStart && hasEnd) {
    const { success, error, data } = carAvailabilitySchema.safeParse(query);

    if (!success) {
      return res.status(400).json({
        error: "Validation failed",
        details: z.flattenError(error),
      });
    }

    where.status = "AVAILABLE";
    where.bookings = {
      none: overlappingBookingsWhere(data.startDate, data.endDate),
    };
  }

  const cars = await prisma.car.findMany({
    orderBy: {
      id: "asc",
    },
    where,
  });

  res.json({
    cars: cars.map(serializeCar),
  });
});

// GET /cars/:id - Returns a single car by id
router.get("/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      error: "Invalid car id",
    });
  }

  const car = await prisma.car.findUnique({
    where: {
      id,
    },
  });

  if (!car) {
    return res.status(404).json({
      error: "Car not found",
    });
  }
  res.json({
    car: serializeCar(car),
  });
});

//POST /cars - Creates a new car
router.post("/", async (req, res) => {
  const result = createCarSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: z.flattenError(result.error),
    });
  }

  const createdCar = await prisma.car.create({
    data: result.data,
  });

  res.status(201).json({
    car: serializeCar(createdCar),
  });
});

// PATCH /card/:id - Update car
router.patch("/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) return res.status(400).json({ error: "Invalid car id" });

  const result = updateCarSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      error: "Validation failed",
      details: z.flattenError(result.error),
    });
  }

  const updatedCar = await prisma.car.update({
    where: { id },
    data: result.data,
  });

  return res.status(200).json({
    car: serializeCar(updatedCar),
  });
});

// DELETE /:id - Delete car
router.delete("/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) return res.status(400).json({ error: "Invalid car id" });

  await prisma.car.delete({
    where: { id },
  });

  res.status(204).end();
});

export default router;
