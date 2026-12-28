import type { Response, Request, NextFunction } from "express";
import { Prisma } from "../../generated/prisma/client";

type PrismaErrorMeta = {
  modelName?: string;
  driverAdapterError?: { cause?: { constraint?: { index?: string } } };
};

export function errorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    // Duplicated keys
    if (error.code === "P2002") {
      const meta = error.meta as PrismaErrorMeta | undefined;
      const index = meta?.driverAdapterError?.cause?.constraint?.index;

      if (
        meta?.modelName &&
        index?.startsWith(`${meta?.modelName}_`) &&
        index.endsWith("_key")
      ) {
        const start = meta.modelName.length + 1;
        const field = index.slice(start, -4); // -4 number comes from _key
        return res.status(409).json({
          error: `${meta.modelName} with this ${field} already exists`,
          field,
        });
      }
      return res.status(409).json({
        error: "A record with these values already exists",
      });
    }
    // Record not found
    if (error.code === "P2025") {
      const meta = error.meta as PrismaErrorMeta | undefined;

      if (meta?.modelName) {
        return res.status(404).json({
          error: `${meta.modelName} not found`,
        });
      }

      return res.status(404).json({
        error: "Record not found",
      });
    }

    // Foreign key constraint failed (related record not found or in use)
    if (error.code === "P2003") {
      return res.status(409).json({
        error: "Cannot delete this record because other records depend on it",
      });
    }
  }

  console.error(error);
  return res.status(500).json({
    error: "Internal Server Error",
  });
}
