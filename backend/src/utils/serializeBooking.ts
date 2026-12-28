import type { Booking, Car } from "../../generated/prisma/client";
import { serializeCar } from "./serializeCar";

export function serializeBooking(booking: Booking & { car?: Car }) {
  return {
    ...booking,
    totalPrice: Number(booking.totalPrice),
    ...(booking.car && {
      car: serializeCar(booking.car),
    }),
  };
}
