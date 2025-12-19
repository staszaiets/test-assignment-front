import styles from './Footer.module.scss';

type FooterProps = {
  className?: string;
};

const Footer = ({ className }: FooterProps) => {
  return (
      <footer className={`${styles.footer} ${className ?? ''}`}>
        <div className={styles.inner}>
          <nav className={styles.center} aria-label="Footer navigation">
            <a className={styles.link} href="#home">Home</a>
            <a className={styles.link} href="#leaderboard">Leaderboard</a>
            <a className={styles.link} href="#about">About</a>
          </nav>
        </div>

        <div className={styles.rule} />

        <div className={styles.bottom}>
          <div className={styles.left} aria-hidden="true">
            <span className={styles.dot} />
            <span className={styles.dot} />
            <span className={styles.dot} />
          </div>

          <nav className={styles.right} aria-label="Legal">
            <a className={styles.mutedLink} href="/terms">Terms of Use</a>
            <a className={styles.mutedLink} href="/privacy">Privacy Policy</a>
            <a className={styles.mutedLink} href="/cookies">Cookie Policy</a>
          </nav>
        </div>
      </footer>
  );
};

export default Footer;
