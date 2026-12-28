import express from "express";
import { prisma } from "../lib/prisma";
import { z } from "zod";
import { createBookingSchema } from "../schemas/booking";
import { serializeBooking } from "../utils/serializeBooking";
import { parseId } from "../utils/parseId";
import { overlappingBookingsWhere } from "../utils/bookingOverlap";

const router = express.Router();

// POST /bookings - Post booking
router.post("/", async (req, res) => {
  const { data, success, error } = createBookingSchema.safeParse(req.body);

  if (!success) {
    return res.status(400).json({
      error: "Validation failed",
      details: z.flattenError(error),
    });
  }

  const days = Math.ceil(
    (data.endDate.getTime() - data.startDate.getTime()) / (1000 * 60 * 60 * 24),
  );

  const result = await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "Car" WHERE id = ${data.carId} FOR UPDATE`;

    const car = await tx.car.findUnique({
      where: {
        id: data.carId,
      },
    });

    if (!car) {
      return {
        status: 404,
        body: {
          error: "Car not found",
        },
      };
    }

    if (car.status !== "AVAILABLE") {
      return {
        status: 409,
        body: {
          error: "Car is not available",
        },
      };
    }

    const overlapping = await tx.booking.count({
      where: {
        carId: data.carId,
        ...overlappingBookingsWhere(data.startDate, data.endDate),
      },
    });

    if (overlapping > 0) {
      return {
        status: 409,
        body: {
          error: "Car is already booked for these dates",
        },
      };
    }

    const totalPrice = car.pricePerDay.mul(days);

    const booking = await tx.booking.create({
      data: {
        ...data,
        totalPrice,
      },
    });

    return {
      status: 201,
      body: {
        booking: serializeBooking(booking),
      },
    };
  });

  return res.status(result.status).json(result.body);
});

// GET /bookings - Get all bookings
router.get("/", async (req, res) => {
  const bookings = await prisma.booking.findMany({
    include: {
      car: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return res.status(200).json({
    bookings: bookings.map(serializeBooking),
  });
});

// GET /:id - Get booking by id
router.get("/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      error: "Invalid booking id",
    });
  }

  const booking = await prisma.booking.findUnique({
    where: {
      id,
    },
    include: {
      car: true,
    },
  });

  if (booking === null) {
    return res.status(404).json({
      error: "Booking not found",
    });
  }

  return res.status(200).json({
    booking: serializeBooking(booking),
  });
});

// PATCH /:id/cancel - Cancel booking
router.patch("/:id/cancel", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    return res.status(400).json({
      error: "Invalid booking id",
    });
  }

  const existingBooking = await prisma.booking.findUnique({
    where: {
      id,
    },
  });

  if (existingBooking === null) {
    return res.status(404).json({
      error: "Booking not found",
    });
  }

  if (existingBooking.status !== "CONFIRMED") {
    return res.status(409).json({
      error: "Only confirmed bookings can be cancelled",
    });
  }

  const cancelledBooking = await prisma.booking.update({
    where: {
      id,
    },
    data: {
      status: "CANCELLED",
    },
  });

  return res.status(200).json({
    booking: serializeBooking(cancelledBooking),
  });
});

export default router;
