'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Header.module.scss';
import Button from '@/components/Button/Button';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) panelRef.current?.focus();
  }, [isOpen]);

  return (
    <header className={styles.container}>
      <div className={styles.actions}>
        <Button size="small" variant="secondary">LLM Leaderboard</Button>
        <Button size="small" variant="primary">Buy Spice AI</Button>
      </div>

      <button
        className={styles.burger}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        aria-controls="mobile-drawer"
        type="button"
        onClick={() => setIsOpen(v => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      <div
        className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}
        aria-hidden={!isOpen}
      >
        <button
          className={styles.overlay}
          aria-label="Close menu"
          type="button"
          onClick={() => setIsOpen(false)}
        />

        <div
          id="mobile-drawer"
          className={styles.panel}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={panelRef}
        >
          <div className={styles.panelTop}>
            <div className={styles.panelTitle}>Menu</div>

            <button
              className={styles.close}
              type="button"
              aria-label="Close menu"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className={styles.panelContent}>
            <Button size="small" variant="secondary">LLM Leaderboard</Button>
            <Button size="small" variant="primary">Buy Spice AI</Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
