"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { Cormorant_Garamond, Jost, Caveat } from "next/font/google";
import styles from "../styles/StoryTimeline.module.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"] });
const script = Caveat({ subsets: ["latin"], weight: ["500"] });

const milestones = [
  {
    number: "01",
    date: "THE FIRST DAY · AHMEDABAD",
    title: "Two Strangers, One Classroom",
    description:
      "It was just another first day of college: new faces, nervous smiles and a city still learning our names. Bhavya met Prachi, with no idea that one simple hello would quietly become the most important one of his life.",
    quote: "I didn't know it yet, but my favourite person had just walked in.",
  },
  {
    number: "02",
    date: "FOUR YEARS OF FRIENDSHIP",
    title: "The Friend Who Became Home",
    description:
      "Four years of long conversations, inside jokes and comfortable silences. Moments that felt ordinary then and mean everything now. Somewhere between the late nights and the laughter, you stopped being just a friend and became my safest place.",
    quote: "Somewhere in all that laughter, I started to fall.",
  },
  {
    number: "03",
    date: "ALMOST TWO YEARS TOGETHER",
    title: "When Friendship Turned Into Love",
    description:
      "Nothing dramatic changed, and yet everything did. The person I could tell anything became the person I wanted to tell everything. Our friendship never ended. It simply grew into the most beautiful love story I know.",
    quote: "Best friends first. Always.",
  },
  {
    number: "04",
    date: "A NEW CHAPTER",
    title: "Miles Apart, Hearts Together",
    description:
      "Now you're in the USA, chasing your dreams and beginning your Master's. Different countries, different time zones, one very proud heart. Distance can change where we are, but never who we choose.",
    quote: "Wherever you are, that's where my heart is.",
  },
];

export default function StoryTimeline() {
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <section className={`${styles.container} ${sans.className}`}>
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <p className={styles.eyebrow}>
          <span className={styles.rule} /> BHAVYA &amp; PRACHI{" "}
          <span className={styles.rule} />
        </p>

        <h1 className={serif.className}>
          Every Love Story
          <span> Has a Beginning.</span>
        </h1>

        <p className={styles.intro}>
          Ours began on the first day of college, between two strangers who had
          no idea. And somehow, years later, you&apos;re still my favourite
          part of every day.
        </p>
      </motion.div>

      <div className={styles.timeline} ref={timelineRef}>
        <div className={styles.track} />
        <motion.div className={styles.progress} style={{ scaleY: progress }} />

        {milestones.map((item) => (
          <motion.div
            key={item.number}
            className={styles.milestone}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className={`${styles.marker} ${serif.className}`}>
              {item.number}
            </div>

            <div className={styles.card}>
              <p className={styles.date}>{item.date}</p>

              <h2 className={serif.className}>{item.title}</h2>

              <p className={styles.description}>{item.description}</p>

              <p className={`${styles.quote} ${script.className}`}>
                {item.quote}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        className={styles.ending}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
      >
        <p className={`${styles.endingTitle} ${serif.className}`}>
          And our story is still being written...
        </p>
        <p className={`${styles.endingSub} ${script.className}`}>
          and I can&apos;t wait to read every page with you.
        </p>

        <Link href="/memories" className={styles.button}>
          Relive Our Memories <span>→</span>
        </Link>
      </motion.div>
    </section>
  );
}