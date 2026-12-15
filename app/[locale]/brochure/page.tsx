import type { Metadata } from 'next';
import BrochureHero from './components/BrochureHero';
import BrandShowcase from './components/BrandShowcase';
import ProductGrid from './components/ProductGrid';
import BrochureContact from './components/BrochureContact';
import BrochureDownload from './components/BrochureDownload';
import {
  brandMeta,
  femisonProducts,
  neatFreshProducts,
} from './data/products';
import styles from './brochure.module.css';
import { createPageMetadata } from '@/app/lib/seo';

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return createPageMetadata({
    title: 'Consumer Products Catalogue',
    description:
      'Browse 55 consumer products from Femison and Neat & Fresh, with searchable categories, pack sizes, sourced pricing, and enquiry options.',
    path: '/brochure',
    locale,
  });
}

const femisonMeta = brandMeta['femison'];
const neatFreshMeta = brandMeta['neat-fresh'];

export default function BrochurePage() {
  return (
    <main id="main-content" className={styles.page}>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <BrochureHero />

      <div className={styles.container + ' ' + styles.shelfLayout}>
        <section id="neat-fresh">
          <div id="neat-fresh-products">
            <BrandShowcase brand={neatFreshMeta} productCount={neatFreshProducts.length} />
            <ProductGrid products={neatFreshProducts} brand={neatFreshMeta} />
          </div>
        </section>
        <section id="femison">
          <div id="femison-products">
            <BrandShowcase brand={femisonMeta} productCount={femisonProducts.length} />
            <ProductGrid products={femisonProducts} brand={femisonMeta} />
          </div>
        </section>
      </div>

      {/* ── Contact ──────────────────────────────────────────────────────── */}
      <BrochureContact />

      {/* ── Download ─────────────────────────────────────────────────────── */}
      <BrochureDownload />
      <div className={styles.container + " pb-6 text-center"}>
        <a href="#hero" className="fe-link-chip">Back to catalogue top</a>
      </div>
    </main>
  );
}
