export type Category = "SMALL" | "COMPACT" | "SEDAN" | "SUV" | "VAN";

export type Transmission = "MANUAL" | "AUTOMATIC";

export type FuelType = "PETROL" | "DIESEL" | "ELECTRIC" | "HYBRID";

export type CarStatus = "AVAILABLE" | "RENTED" | "MAINTENANCE" | "RETIRED";

export type Car = {
  id: number;
  brand: string;
  model: string;
  year: number;
  plate: string;
  category: Category;
  transmission: Transmission;
  fuel: FuelType;
  seats: number;
  pricePerDay: number;
  location: string;
  status: CarStatus;
  createdAt: string;
  updatedAt: string;
};
