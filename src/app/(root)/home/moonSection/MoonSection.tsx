import styles from './MoonSection.module.scss';
import { RefObject, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';

import telegram from './../../../../assets/telegramCTA.webp';
import x from './../../../../assets/xCTA.webp';

import moon from './../../../../assets/moon.webp';

interface MoonSectionProps {
  scrollContainerRef: RefObject<HTMLElement | null>;
}

const MoonSection = ({ scrollContainerRef }: MoonSectionProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const isInView = useInView(containerRef, {
    root: scrollContainerRef,
    amount: 0.35,
    once: false,
  });

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.inner}>
        <div className={styles.contentWrapper}>
          <motion.h1
            className={styles.singleTitle}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            Join our community
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ delay: 0.15, duration: 0.7, ease: 'easeOut' }}
          >
            Join us on our mission to to the moon & revolutionize open source AI development so that we can build a
            permissionless, democratized, and decentralized AI. Let the fate of AI be in our hands and not that of big
            tech companies.
          </motion.p>
          <motion.div
            className={styles.iconsRow}
            initial={{ opacity: 0, y: 14 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ delay: 0.4, duration: 0.7, ease: 'easeOut' }}
          >
            <Image className={styles.icon} src={telegram} alt='Icon 1' width={64} height={64} draggable={false} />
            <Image className={styles.icon} src={x} alt='Icon 2' width={64} height={64} draggable={false} />
          </motion.div>{' '}
        </div>

        <motion.div
          className={styles.moon}
          initial={{ opacity: 0, x: 24, scale: 0.98 }}
          animate={isInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 24, scale: 0.98 }}
          transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
        >
          <Image src={moon} alt='Moon' width={544} height={544} draggable={false} priority />
        </motion.div>
      </div>
    </div>
  );
};

export default MoonSection;
