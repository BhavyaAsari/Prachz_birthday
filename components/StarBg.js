"use client";

import { useEffect, useState } from "react";
import styles from "../styles/Starbg.module.css";

const COLORS = ["#ffffff", "#ffffff", "#e9d5ff", "#c4b5fd", "#fbcfe8", "#fde68a"];

const rand = (min, max) => Math.random() * (max - min) + min;

export default function StarBackground() {
  const [stars, setStars] = useState([]);
  const [shooting, setShooting] = useState([]);

  useEffect(() => {
    setStars(
      Array.from({ length: 90 }, (_, id) => ({
        id,
        left: `${rand(0, 100)}%`,
        top: `${rand(0, 100)}%`,
        size: id % 12 === 0 ? rand(3, 4) : rand(1, 2.5), // every 12th star is "big"
        big: id % 12 === 0,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        duration: rand(2.5, 6),
        delay: rand(0, 5),
      }))
    );

    setShooting(
      [0, 1, 2].map((id) => ({
        id,
        left: `${rand(0, 60)}%`,
        top: `${rand(0, 40)}%`,
        cycle: rand(9, 16),
        delay: id * 4 + rand(0, 3),
      }))
    );
  }, []);

  return (
    <div className={styles.background} aria-hidden="true">
      <div className={`${styles.nebula} ${styles.nebulaOne}`} />
      <div className={`${styles.nebula} ${styles.nebulaTwo}`} />
      <div className={`${styles.nebula} ${styles.nebulaThree}`} />

      {stars.map((s) => (
        <span
          key={s.id}
          className={`${styles.star} ${s.big ? styles.starBig : ""}`}
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            "--color": s.color,
            "--duration": `${s.duration}s`,
            "--delay": `${s.delay}s`,
          }}
        />
      ))}

      {shooting.map((s) => (
        <span
          key={s.id}
          className={styles.shooting}
          style={{
            left: s.left,
            top: s.top,
            "--cycle": `${s.cycle}s`,
            "--delay": `${s.delay}s`,
          }}
        />
      ))}

      <div className={styles.vignette} />
    </div>
  );
}