import { Suspense } from "react";
import CarList from "./CarList";
import CarListSkeleton from "./CarListSkeleton";
import styles from "./page.module.css";

const Page = () => {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Dostupna vozila</h1>
      <Suspense fallback={<CarListSkeleton />}>
        <CarList />
      </Suspense>
    </main>
  );
};
export default Page;
