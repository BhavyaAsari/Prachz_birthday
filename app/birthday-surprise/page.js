import StarBackground from "../../components/StarBg";
import BirthdaySurprise from "../../components/BirthdaySurprise";
import styles from "../../styles/Home.module.css";

export default function BirthdaySurprisePage() {
  return (
    <main className={styles.main}>
      <StarBackground />
      <BirthdaySurprise />
    </main>
  );
}