import styles from './MainCTASection.module.scss';
import { RefObject, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Button from '@/components/Button/Button';

interface MainCtaSectionProps {
  scrollContainerRef: RefObject<HTMLElement | null>;
}

const MainCtaSection = ({ scrollContainerRef }: MainCtaSectionProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const isInView = useInView(containerRef, {
    root: scrollContainerRef,
    amount: 0.35,
    once: false,
  });

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.contentWrapper}>
        <motion.h1
          className={styles.singleTitle}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          Crowdsourcing our collective intelligence to build the best AI
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ delay: 0.15, duration: 0.7, ease: 'easeOut' }}
        >
          Open source AI has been lagging behind the likes of Google and OpenAI by billions of dollars.
          {'\n\n'}
          Salt aims to solve that by rewarding open source developers who contribute to the democratization of AI. We
          run competitions between AI models to find and reward the best AI models. As a result, our users will be able
          to access the latest cutting edge AI models.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ delay: 0.4, duration: 0.7, ease: 'easeOut' }}
          className={styles.cta}
        >
          <Button size={'big'} variant={'primary'}>
            Use The Cutting Edge AI
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default MainCtaSection;
