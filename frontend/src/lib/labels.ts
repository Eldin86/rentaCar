import type { Category, FuelType, Transmission } from "@/types/car";

export const categoryLabels: Record<Category, string> = {
  SMALL: "Mali gradski",
  COMPACT: "Kompakt",
  SEDAN: "Limuzina",
  SUV: "SUV",
  VAN: "Kombi",
};

export const transmissionLabels: Record<Transmission, string> = {
  MANUAL: "Manuelni",
  AUTOMATIC: "Automatik",
};

export const fuelLabels: Record<FuelType, string> = {
  PETROL: "Benzin",
  DIESEL: "Dizel",
  HYBRID: "Hibrid",
  ELECTRIC: "Električni",
};
