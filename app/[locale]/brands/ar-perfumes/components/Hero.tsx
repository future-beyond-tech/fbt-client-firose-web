import Link from 'next/link';
import { aurevaBrand } from '@/app/lib/aureva';
import styles from './arPerfumes.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBg} aria-hidden="true" />

      <div className={styles.heroContent}>
        <p className={styles.heroLogo}>{aurevaBrand.displayName}</p>
        <h1 className={styles.heroHeadline}>{aurevaBrand.tagline}</h1>
        <p className={styles.heroSubheadline}>{aurevaBrand.positioning}</p>
        <div className={styles.heroCta}>
          <Link href="#products" className={`${styles.btn} ${styles.btnPrimary}`}>
            Explore Collection
          </Link>
          <Link href="#why-choose" className={`${styles.btn} ${styles.btnSecondary}`}>
            Why Choose AURÉVA
          </Link>
        </div>
      </div>
    </section>
  );
}
