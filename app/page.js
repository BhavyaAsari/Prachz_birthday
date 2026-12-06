import StarBackground from "../components/StarBg";
import WelcomeScreen from "../components/Welcome";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <StarBackground />
      <WelcomeScreen />
    </main>
  );
}