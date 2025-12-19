'use client';

import { RefObject, useRef } from 'react';
import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from 'framer-motion';
import styles from './Hero.module.scss';
import Header from '@/components/Header/Header';
import Button from '@/components/Button/Button';
import { useMediaQuery } from 'usehooks-ts';

interface HeroProps {
  sectionClassName: string;
  scrollContainerRef: RefObject<HTMLElement | null>;
}

const Hero = ({ sectionClassName, scrollContainerRef }: HeroProps) => {
  const mobile = useMediaQuery('(max-width: 480px)');
  const containerRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    container: scrollContainerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.6,
  });

  const textY = useTransform(smoothProgress, [0, 0.5, 1], mobile ? [140, 80, 80] : [220, 120, 120]);

  const heroOneWhite = useTransform(smoothProgress, [0.45, 0.75], [0, 1]);

  const titleScale = useTransform(heroOneWhite, [0, 1], [1, 0.86]);
  const titleTransform = useMotionTemplate`scale(${titleScale})`;

  const heroTwoOpacity = useTransform(smoothProgress, [0.5, 0.7], [0, 1]);
  const heroTwoY = useTransform(smoothProgress, [0.5, 0.7], [40, 0]);

  return (
    <section className={styles.container} ref={containerRef}>
      <div className={styles.stickyScope}>
        <div className={styles.stickyLayer}>
          <div className={styles.interactive} style={{ position: 'absolute', top: 0, width: '100%' }}>
            <Header />
          </div>

          <motion.div className={`${styles.contentWrapper} ${styles.interactive}`} style={{ y: textY }}>

            <motion.div className={styles.titleStack} style={{ transform: titleTransform, transformOrigin: 'left bottom', }}>
              <h1 className={styles.singleTitle}>A new economic primitive for funding decentralized AI</h1>

              <motion.h1
                className={styles.whiteTitleAbsolute}
                style={{ opacity: heroOneWhite }}
                aria-hidden="true"
              >
                A new economic primitive for funding decentralized AI
              </motion.h1>
            </motion.div>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.8 }}>
              We track, rank and pay for the best open source decentralized LLMs to compete against OpenAI
            </motion.p>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
              <Button size="big" variant="primary">Buy Spice AI</Button>
              <Button size="big" variant="secondary">Try Now</Button>
            </motion.div>
          </motion.div>

          <motion.section className={styles.heroTwoOverlay} style={{ opacity: heroTwoOpacity, y: heroTwoY }}>
            <motion.div className={styles.buttonsGrid}>
              <div className={styles.llmModels}>
                <div className={styles.buttonContainer}>
                  <h2>1,873</h2>
                  <p>LLM models</p>
                </div>
              </div>

              <div className={styles.price}>
                <div className={styles.buttonContainer}>
                  <h2>$326,734</h2>
                  <p>Paid to data scientists</p>
                </div>
              </div>

              <div className={styles.developers}>
                <div className={styles.buttonContainer}>
                  <h2>6557</h2>
                  <p>Developers</p>
                </div>
              </div>
            </motion.div>
          </motion.section>
        </div>
      </div>

      <section className={`${sectionClassName} ${styles.snapAnchor}`} aria-hidden="true" />
      <section className={`${sectionClassName} ${styles.snapAnchor}`} aria-hidden="true" />
    </section>
  );
};

export default Hero;
