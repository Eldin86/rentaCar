import { z } from "zod";

export const startOfTodayUTC = () => {
  const now = new Date();
  const today = new Date(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()),
  );
  return today;
};

export const dateField = () => {
  return z.iso
    .date("Date must be in YYYY-MM-DD format")
    .transform((value) => new Date(value));
};
