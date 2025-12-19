'use client';

import { RefObject, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, useAnimation, useScroll, useMotionValueEvent } from 'framer-motion';
import Image from 'next/image';
import styles from './Ecosystem.module.scss';

import eco1 from '@/assets/solana.webp';
import eco2 from '@/assets/arweare.webp';
import eco3 from '@/assets/bittensor.webp';
import eco4 from '@/assets/btsmarket.webp';
import eco5 from '@/assets/telegram.webp';
import { useMediaQuery } from 'usehooks-ts';

interface EcosystemProps {
  scrollContainerRef: RefObject<HTMLElement | null>;
}

const SCROLL_THRESHOLD = 250;
const DESKTOP_VISIBLE = 5;

const Ecosystem = ({ scrollContainerRef }: EcosystemProps) => {
  const controls = useAnimation();
  const baseImages = useMemo(() => [eco1, eco2, eco3, eco4, eco5], []);
  const [images, setImages] = useState(baseImages);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const locked = useRef(false);
  const lastY = useRef(0);
  const accum = useRef(0);

  const isXs = useMediaQuery('(max-width: 1000px)');
  const isSm = useMediaQuery('(max-width: 1080px)');
  const isMd = useMediaQuery('(max-width: 1440px)');
  const ignoreScrollUntil = useRef(0);

  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const muteScrollBriefly = (ms = 150) => {
    ignoreScrollUntil.current = performance.now() + ms;
    accum.current = 0;
  };

  const gap = useMemo(() => {
    if (isXs) return 30;
    if (isSm) return 35;
    if (isMd) return 60;
    return 80;
  }, [isXs, isSm, isMd]);

  const extended = useMemo(() => {
    if (isXs) {
      return [...baseImages, ...baseImages].map((img, i) => ({
        id: `${img.src}-${i}`,
        src: img,
      }));
    }

    const last = images[images.length - 1];
    const first = images[0];
    return [
      { id: `last-${last.src}`, src: last },
      ...images.map((img) => ({ id: img.src, src: img })),
      { id: `first-${first.src}`, src: first },
    ];
  }, [isXs, baseImages, images]);

  const getGapPx = () => {
    const track = viewportRef.current?.firstElementChild as HTMLElement | null;
    if (!track) return 0;
    const s = window.getComputedStyle(track);
    const raw = s.gap || s.columnGap || '0px';
    const first = raw.split(' ')[0];
    return parseFloat(first) || 0;
  };

  const getStepSize = (index: number) => {
    const track = viewportRef.current?.firstElementChild as HTMLElement | null;
    if (!track) return 0;
    const card = track.children[index] as HTMLElement | undefined;
    if (!card) return 0;
    const gapPx = getGapPx();
    return card.offsetWidth + gapPx;
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    if (isXs) {
      viewport.style.removeProperty('--eco-card-w');
      return;
    }

    const ro = new ResizeObserver(() => {
      const gapPx = getGapPx();
      const w = viewport.clientWidth;

      const cardW = Math.floor((w - gapPx * (DESKTOP_VISIBLE - 1)) / DESKTOP_VISIBLE);

      viewport.style.setProperty('--eco-card-w', `${Math.max(cardW, 60)}px`);

      const initialStep = getStepSize(0);
      controls.set({ x: -initialStep });
    });

    ro.observe(viewport);
    return () => ro.disconnect();
  }, [isXs, controls]);

  useLayoutEffect(() => {
    const initialStep = getStepSize(0);
    controls.set({ x: -initialStep });
  }, [images, controls]);

  const stepLeft = async () => {
    if (locked.current) return;
    locked.current = true;
    muteScrollBriefly(120);

    const currentOffset = getStepSize(0);
    const moveDistance = getStepSize(1);

    await controls.start({
      x: -(currentOffset + moveDistance),
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    });

    setImages((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });

    setTimeout(() => {
      locked.current = false;
    }, 50);
  };

  const stepRight = async () => {
    if (locked.current) return;
    locked.current = true;
    muteScrollBriefly(120);

    await controls.start({
      x: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    });

    setImages((prev) => {
      const last = prev[prev.length - 1];
      return [last, ...prev.slice(0, -1)];
    });

    setTimeout(() => {
      locked.current = false;
    }, 50);
  };

  const { scrollY } = useScroll({ container: scrollContainerRef });

  useMotionValueEvent(scrollY, 'change', (y) => {
    if (isXs) return;

    if (performance.now() < ignoreScrollUntil.current) {
      lastY.current = y;
      return;
    }

    if (lastY.current === 0) {
      lastY.current = y;
      return;
    }

    const dy = y - lastY.current;
    lastY.current = y;

    accum.current += Math.abs(dy);

    if (accum.current >= SCROLL_THRESHOLD && !locked.current) {
      accum.current = 0;
      if (dy > 0) stepLeft();
      else stepRight();
    }
  });

  useEffect(() => {
    if (!viewportRef.current) return;

    if (isXs) {
      locked.current = true;

      const track = viewportRef.current.firstElementChild as HTMLElement | null;
      if (!track) return;

      const distance = track.scrollWidth / 2;

      controls.start({
        x: [-0, -distance],
        transition: {
          duration: 26,
          ease: 'linear',
          repeat: Infinity,
          repeatType: 'loop',
        },
      });

      return;
    }

    locked.current = false;
    const initialStep = getStepSize(0);
    controls.set({ x: -initialStep });
    muteScrollBriefly(180);
    lastY.current = scrollY.get();
  }, [isXs, gap, images, controls]);

  return (
    <div className={styles.container}>
      <div className={styles.viewport} ref={viewportRef}>
        <motion.div className={styles.track} animate={controls} initial={false}>
          {extended.map((item, idx) => (
            <div
              className={styles.card}
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
            >
              <Image src={item.src} alt='Partner' className={styles.image} draggable={false} priority />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Ecosystem;
