import type { Car } from "@/types/car";

const API_URL = process.env.API_URL || "http://localhost:4000/api";

if (!process.env.API_URL) throw new Error("BACKEND URL is not set");

export async function getCars(): Promise<Car[]> {
  const res = await fetch(`${API_URL}/cars`);

  if (!res.ok) {
    throw new Error(`Failed to fetch cars, status ${res.status}`);
  }

  const data: { cars: Car[] } = await res.json();

  return data.cars;
}
