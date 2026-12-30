import type { Category } from "@/types/car";

export const categoryColors: Record<Category, { tint: string; color: string }> =
  {
    SMALL: { tint: "#EEF6EE", color: "#15803D" },
    COMPACT: { tint: "#E8EEFD", color: "#1D4ED8" },
    SEDAN: { tint: "#EEF1F4", color: "#3B4556" },
    SUV: { tint: "#FDEFE6", color: "#C2410C" },
    VAN: { tint: "#F3EEFD", color: "#6D28D9" },
  };
