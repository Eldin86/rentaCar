import type { Prisma } from "../../generated/prisma/client";

export function overlappingBookingsWhere(
  startDate: Date,
  endDate: Date,
): Prisma.BookingWhereInput {
  return {
    status: "CONFIRMED",
    startDate: { lt: endDate },
    endDate: { gt: startDate },
  };
}
