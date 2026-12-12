import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { GrainIllustration, HomeCareIllustration } from '@/app/components/EditorialIllustrations';
import { companyConfig } from '@/app/lib/company';
import { divisionCatalog, getDivisionPageHref } from '@/app/lib/divisions';
import { getEditorialHomeCopy } from '@/app/lib/homeEditorial';
import { createPageMetadata } from '@/app/lib/seo';
import styles from './home.module.css';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });

  return createPageMetadata({
    title: t('title'),
    description: t('description'),
    path: '/',
    locale,
    absoluteTitle: `${companyConfig.name} | Home Care, Consumer Brands & Technology`,
  });
}

export default async function Home({ params }: PageProps) {
  const { locale } = await params;
  const home = getEditorialHomeCopy(locale);
  const supportDivisions = divisionCatalog.filter((division) => division.id !== 'neat-fresh');

  return (
    <main id="main-content" className={styles.page}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{home.heroEyebrow}</p>
          <h1 id="home-title" className={styles.heroTitle}>{home.heroTitle}</h1>
          <p className={styles.heroBody}>{home.heroBody}</p>
          <div className={styles.actions}>
            <Link href="/brochure#neat-fresh-products" className="fe-btn-primary">
              {home.catalogueCta}
            </Link>
            <Link href="/business-with-us" className="fe-link-chip">
              {home.distributorCta}
            </Link>
          </div>
        </div>
        <div className={styles.visual}>
          <HomeCareIllustration />
        </div>
      </section>

      <section className={styles.categorySection} aria-labelledby="categories-title">
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.eyebrow}>{home.categoriesEyebrow}</p>
              <h2 id="categories-title" className={styles.sectionTitle}>{home.categoriesTitle}</h2>
            </div>
            <p className={styles.sectionBody}>{home.categoriesBody}</p>
          </div>
          <ol className={styles.categories}>
            {home.categoryLabels.map((label, index) => (
              <li key={label}>
                <Link href="/brochure#neat-fresh-products" className={styles.categoryLink}>
                  <span className={styles.categoryIndex}>{String(index + 1).padStart(2, '0')}</span>
                  <span className={styles.categoryName}>{label}</span>
                  <span className={styles.categoryArrow} aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.nira} aria-labelledby="nira-title">
        <div className={styles.visual}>
          <GrainIllustration />
        </div>
        <div className={styles.niraCopy}>
          <p className={styles.eyebrow}>{home.niraEyebrow}</p>
          <h2 id="nira-title" className={styles.sectionTitle}>{home.niraTitle}</h2>
          <p className={styles.sectionBody}>{home.niraBody}</p>
          <p className={styles.status}>{home.niraStatus}</p>
        </div>
      </section>

      <section className={styles.company} aria-labelledby="company-title">
        <div className={styles.companyGrid}>
          <div>
            <p className={styles.eyebrow}>{home.companyEyebrow}</p>
            <h2 id="company-title" className={styles.sectionTitle}>{home.companyTitle}</h2>
            <p className={styles.sectionBody}>{home.companyBody}</p>
          </div>
          <div className={styles.facts} aria-label="Company facts">
            <p className={styles.fact}>{home.established}</p>
            <p className={styles.fact}>{home.heritage}</p>
            <p className={styles.fact}>{home.divisions}</p>
          </div>
        </div>
      </section>

      <section className={styles.portfolio} aria-labelledby="portfolio-title">
        <div className={styles.portfolioIntro}>
          <p className={styles.eyebrow}>{home.portfolioEyebrow}</p>
          <h2 id="portfolio-title" className={styles.sectionTitle}>{home.portfolioTitle}</h2>
          <p className={styles.sectionBody}>{home.portfolioBody}</p>
        </div>
        <ul className={styles.divisionGrid}>
          {supportDivisions.map((division) => (
            <li key={division.id}>
              <article className={styles.divisionCard}>
                <h3 className={styles.divisionName}>{division.name}</h3>
                <p className={styles.divisionCategory}>{division.category}</p>
                <p className={styles.divisionDescription}>{division.description}</p>
                <Link href={getDivisionPageHref(division)} className={styles.divisionLink}>
                  Explore division <span aria-hidden="true">↗</span>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.wholesale} aria-labelledby="wholesale-title">
        <div className={styles.wholesaleCopy}>
          <p className={styles.eyebrow}>{home.wholesaleEyebrow}</p>
          <h2 id="wholesale-title" className={styles.sectionTitle}>{home.wholesaleTitle}</h2>
          <p className={styles.sectionBody}>{home.wholesaleBody}</p>
        </div>
        <div className={styles.actions}>
          <Link href="/business-with-us" className="fe-btn-primary">{home.wholesaleCta}</Link>
          <Link href="/contact" className="fe-link-chip">{home.contactCta}</Link>
        </div>
      </section>
    </main>
  );
}
