import type { Car } from "../../generated/prisma/client";

export function serializeCar(car: Car) {
  return {
    ...car,
    pricePerDay: Number(car.pricePerDay),
  };
}
