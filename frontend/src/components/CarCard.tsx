import Link from "next/link";
import { categoryColors } from "@/lib/categoryColors";
import { categoryLabels, fuelLabels, transmissionLabels } from "@/lib/labels";
import type { Car } from "@/types/car";
import styles from "./CarCard.module.css";
import CarIllustration from "./CarIllustration";

const CarCard = ({ car }: { car: Car }) => {
  const { id, brand, model, category, transmission, seats, fuel, pricePerDay } =
    car;
  const { tint, color } = categoryColors[category];

  return (
    <article className={styles.card}>
      <div className={styles.media} style={{ backgroundColor: tint }}>
        <span className={styles.badge}>{categoryLabels[category]}</span>
        <CarIllustration color={color} />
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>
          {brand} {model}
        </h3>

        <div className={styles.specs}>
          <span>{transmissionLabels[transmission]}</span>
          <span>{seats} sjedišta</span>
          <span>{fuelLabels[fuel]}</span>
        </div>

        <div className={styles.footer}>
          <p>
            <span className={styles.price}>{pricePerDay} KM</span>{" "}
            <span className={styles.perDay}>/ dan</span>
          </p>
          <Link className={styles.details} href={`/cars/${id}`}>
            Detalji
          </Link>
        </div>
      </div>
    </article>
  );
};

export default CarCard;
