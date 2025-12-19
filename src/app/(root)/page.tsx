'use client';

import { useRef } from 'react';
import { useScroll, useTransform, motion, useInView } from 'framer-motion';

import styles from './page.module.scss';
import planet from './../../assets/planet.webp';
import nasa from './../../assets/nasa.webp';

import Hero from '@/app/(root)/home/hero/Hero';
import Ecosystem from '@/app/(root)/home/ecosystem/Ecosystem';
import MainCTASection from '@/app/(root)/home/mainCTASection/MainCTASection';
import LLMLeaderboardSection from '@/app/(root)/home/LLMLeaderboardSection/LLMLeaderboardSection';
import { useMediaQuery } from 'usehooks-ts';
import MoonSection from '@/app/(root)/home/moonSection/MoonSection';
import Footer from '@/components/Footer/Footer';

const Page = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const nasaFullRef = useRef<HTMLElement | null>(null);
  const moonSectionRef = useRef<HTMLElement | null>(null);

  const moonSectionIn = useInView(moonSectionRef, { root: containerRef, amount: 0.35, once: false });
  const nasaFullIn = useInView(nasaFullRef, { root: containerRef, amount: 0.35, once: false });


  const { scrollYProgress } = useScroll({ container: containerRef });

  const planetY = useTransform(scrollYProgress, [0, 1], ['-30%', '-80%']);
  const planetRotate = useTransform(scrollYProgress, [0, 1], [0, 15]);

  const showNasa = nasaFullIn;

  const showPlanetSet = !(moonSectionIn || nasaFullIn);

  const isMobile = useMediaQuery('(max-width: 600px)');


  return (
    <main className={styles.mainContainer} ref={containerRef}>
      <motion.div
        className={styles.fixedBackground}
        initial={false}
        animate={{ opacity: showPlanetSet ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ pointerEvents: 'none' }}
      >

        <motion.div className={styles.planetWrapper} style={{ y: planetY, rotate: planetRotate }}>
          <img src={planet.src} alt="Decentralized AI Planet" style={{ width: '100%', height: 'auto' }} />
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.fixedBackgroundNasa}
        initial={false}
        animate={{ opacity: showNasa ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ pointerEvents: 'none' }}
      >
        <motion.div
          className={styles.nasaViewport}
          initial={false}
          animate={{ height: showNasa ? (isMobile ? '72vh' : '60vh') : '0vh' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ backgroundImage: `url(${nasa.src})` }}
        />
      </motion.div>
      <Hero sectionClassName={styles.snapSection} scrollContainerRef={containerRef} />

      <section className={styles.snapSection}>
        <MainCTASection scrollContainerRef={containerRef} />
      </section>

      <section className={styles.snapSection}>
        <LLMLeaderboardSection scrollContainerRef={containerRef} />
      </section>

      <section className={styles.snapSection}>
        <Ecosystem scrollContainerRef={containerRef} />
      </section>

      <section className={styles.snapSection} ref={moonSectionRef as any}>
        <MoonSection scrollContainerRef={containerRef} />
      </section>

      <section className={`${styles.snapSection} ${styles.snapSectionFinal}`} ref={nasaFullRef as any}>
        <Footer />
      </section>
    </main>
  );
};

export default Page;
