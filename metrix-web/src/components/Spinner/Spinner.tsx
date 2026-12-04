import styles from "./Spinner.module.css";

type SpinnerProps = {
  label: string;
};

export default function Spinner({ label }: SpinnerProps) {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <span className={styles.circle} aria-hidden="true" />
      <p className={styles.label}>{label}</p>
    </div>
  );
}
