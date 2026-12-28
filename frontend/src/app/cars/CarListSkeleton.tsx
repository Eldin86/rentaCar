import styles from "./CarListSkeleton.module.css";

const CarListSkeleton = () => {
  return (
    <div className={styles.container}>
      {Array.from({ length: 4 }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list never reorders
        <div key={i} className={styles.carListSkeleton}></div>
      ))}
    </div>
  );
};
export default CarListSkeleton;
