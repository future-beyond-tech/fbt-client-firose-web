import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import MotionWrapper from '@/app/components/motion/MotionWrapper';
import BreadcrumbSchema from '@/app/components/BreadcrumbSchema';
import BrandTransitionBanner from './components/BrandTransitionBanner';
import arStyles from './components/arPerfumes.module.css';
import styles from '../brands.module.css';
import { createPageMetadata } from '@/app/lib/seo';
import { brandVisuals } from '@/app/lib/brandVisuals';
import { aurevaBrand, getAurevaCopy } from '@/app/lib/aureva';

const AR_PERFUMES_WEBSITE_URL = 'https://arperfumes.in';
const externalBrandWebsite = process.env.NEXT_PUBLIC_AR_BRAND_WEBSITE?.trim();
const brandWebsiteUrl = externalBrandWebsite || AR_PERFUMES_WEBSITE_URL;
const arVisual = brandVisuals['ar-perfumes'];

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const copy = getAurevaCopy(locale);
  return createPageMetadata({
    title: aurevaBrand.displayName,
    description: `${copy.description} ${aurevaBrand.tagline}`,
    path: '/brands/ar-perfumes',
    locale,
  });
}

export default async function AurevaPage({ params }: PageProps) {
  const { locale } = await params;
  const copy = getAurevaCopy(locale);

  return (
    <main id="main-content" className={`${styles.brandPage} ${arStyles.aurevaPage}`}>
      <BreadcrumbSchema
        items={[
          { name: locale === 'ta' ? 'வீடு' : 'Home', href: '/' },
          { name: locale === 'ta' ? 'எங்கள் பிரிவுகள்' : 'Our Divisions', href: '/brands' },
          { name: aurevaBrand.displayName, href: '/brands/ar-perfumes' },
        ]}
      />
      <MotionWrapper delay={0.04}>
        <p className={styles.metaTag}>{copy.eyebrow}</p>
      </MotionWrapper>

      <MotionWrapper delay={0.1}>
        <section className={styles.brandSpotlight}>
        <div className={styles.brandSpotlightMedia}>
          <Image
            src={arVisual.heroImage}
            alt={arVisual.alt}
            fill
            className={styles.brandSpotlightImage}
            sizes="(max-width: 899px) 100vw, 50vw"
            priority
          />
        </div>

        <div className={styles.brandSpotlightContent}>
          <p className={styles.brandSpotlightBadge}>{arVisual.focus}</p>
          <h1 className={arStyles.aurevaWordmark}>{aurevaBrand.displayName}</h1>
          <p className={arStyles.aurevaTagline}>{aurevaBrand.tagline}</p>
          <p className={styles.brandSpotlightText}>{copy.description}</p>
          <div className={styles.brandSpotlightChips}>
            {copy.chips.map((chip) => <p key={chip} className={styles.brandSpotlightChip}>{chip}</p>)}
          </div>
        </div>
        </section>
      </MotionWrapper>

      <MotionWrapper delay={0.16}>
        <div className={styles.sectionGrid}>
        <article className={styles.sectionCard}>
          <h2 className={styles.cardTitle}>{copy.storyTitle}</h2>
          <p className={styles.cardText}>{copy.story}</p>
        </article>

        <article className={styles.sectionCard}>
          <h2 className={styles.cardTitle}>{copy.highlightsTitle}</h2>
          <ul className={styles.bulletList}>
            {copy.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        </article>
        </div>
      </MotionWrapper>

      <MotionWrapper delay={0.22}>
        <section className="fe-panel p-5 sm:p-7">
          <header className="grid gap-2">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#a35d43]">{copy.eyebrow}</p>
            <h2 className="text-3xl font-normal text-[#20372c] sm:text-4xl">{copy.snapshotTitle}</h2>
          </header>
          <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {copy.snapshot.map((item) => (
              <article key={item.label} className="rounded-2xl border border-[#20372c24] bg-[#e4e9de80] p-4 text-center">
                <p className="text-xl font-medium text-[#20372c]" style={{ fontFamily: 'var(--font-display)' }}>{item.value}</p>
                <p className="mt-1 text-sm text-[#53665c]">{item.label}</p>
              </article>
            ))}
          </div>
        </section>
      </MotionWrapper>

      <MotionWrapper delay={0.26}>
        <div className={styles.actionRow}>
        <Link href="/brands" className={styles.backLink}>
          {copy.back}
        </Link>
        <a
          href={brandWebsiteUrl}
          target="_self"
          rel="noopener noreferrer"
          className={styles.inlineBrandAction}
        >
          {copy.website}
        </a>
        <Link href="/business-with-us" className={styles.inlineBrandAction}>
          {copy.enquiry}
        </Link>
        </div>
      </MotionWrapper>

      <MotionWrapper delay={0.32}>
        <div className={`${arStyles.arTheme} scroll-mt-28`}>
          <BrandTransitionBanner />
        </div>
      </MotionWrapper>
    </main>
  );
}
