import { Link } from '@/i18n/navigation';
import { getLocale } from 'next-intl/server';
import { aurevaBrand } from '@/app/lib/aureva';
import styles from './arPerfumes.module.css';

const AR_PERFUMES_WEBSITE_URL = 'https://arperfumes.in';

export default async function BrandTransitionBanner() {
  const locale = await getLocale();
  const isTamil = locale === 'ta';

  return (
    <section className={styles.transitionBanner}>
      <div className={styles.transitionContent}>
        <div className={styles.transitionIcon} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.iconSvg}
          >
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </div>

        <div className={styles.transitionText}>
          <h3 className={styles.transitionTitle}>
            {isTamil ? 'AURÉVA by FIROSE — பிரத்யேக நறுமணத் தளம்' : 'AURÉVA by FIROSE · Dedicated fragrance website'}
          </h3>
          <p className={styles.transitionDescription}>
            {isTamil
              ? 'பிராண்ட் மாற்றத்தின் போது தற்போதைய தயாரிப்பு மற்றும் தொடர்புத் தகவல்களுக்கு '
              : 'During the brand transition, current product and contact information remains available at '}
            <a href={AR_PERFUMES_WEBSITE_URL} target="_self" rel="noopener noreferrer" className={styles.transitionLink}>
              arperfumes.in
            </a>
            {isTamil ? '. AURÉVA by FIROSE என்பது ' : '. AURÉVA by FIROSE is the fragrance division of '}
            <Link href="/" className={styles.transitionLink}>
              Firose Enterprises
            </Link>
            .
          </p>
        </div>

        <div className={styles.transitionActions}>
          <a
            href={AR_PERFUMES_WEBSITE_URL}
            target="_self"
            rel="noopener noreferrer"
            className={styles.transitionButton}
            aria-label={`Visit ${aurevaBrand.displayName} fragrance website`}
          >
            {isTamil ? 'நறுமணத் தளத்தைப் பாருங்கள்' : 'Visit fragrance website'}
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={styles.buttonIcon}
              aria-hidden="true"
            >
              <path d="M7 13l6-6M13 13V7H7" />
            </svg>
          </a>
        </div>
      </div>

      <div className={styles.ownershipFooter}>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={styles.shieldIcon}
          aria-hidden="true"
        >
          <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />
        </svg>
        <p className={styles.ownershipText}>
          <strong>{isTamil ? 'பிரிவு தொடர்பு:' : 'Division relationship:'}</strong>{' '}
          {aurevaBrand.displayName} {isTamil ? 'என்பது ' : 'is presented as an operating division of '}
          <Link href="/" className={styles.ownershipLink}>
            Firose Enterprises
          </Link>
          . {aurevaBrand.tagline}
        </p>
      </div>
    </section>
  );
}
