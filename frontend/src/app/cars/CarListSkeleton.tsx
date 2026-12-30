import listStyles from "./CarList.module.css";
import styles from "./CarListSkeleton.module.css";
import pageStyles from "./page.module.css";

const CarListSkeleton = () => {
  return (
    <>
      <p className={pageStyles.subtitle}>
        <span className={`${styles.line} ${styles.count}`} />
      </p>
      <div className={listStyles.container} aria-busy="true">
        {Array.from({ length: 6 }).map((_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton list never reorders
          <div key={i} className={styles.card}>
            <div className={styles.media} />
            <div className={styles.body}>
              <span className={`${styles.line} ${styles.name}`} />
              <span className={`${styles.line} ${styles.specs}`} />
              <div className={styles.footer}>
                <span className={`${styles.line} ${styles.price}`} />
                <span className={`${styles.line} ${styles.button}`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
export default CarListSkeleton;
