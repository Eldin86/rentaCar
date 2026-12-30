import CarCard from "@/components/CarCard";
import { getCars } from "@/lib/api";
import styles from "./CarList.module.css";
import pageStyles from "./page.module.css";

const CarList = async () => {
  const carList = await getCars();

  return (
    <>
      <p className={pageStyles.subtitle}>{carList.length} vozila</p>
      <div className={styles.container}>
        {carList.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </>
  );
};
export default CarList;
