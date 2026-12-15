import { Link } from '@/i18n/navigation';
import { type Product, brandMeta } from '../data/products';
import { buildBrandWhatsAppUrl, getBrandBySlug } from '@/app/lib/brands';
import styles from '../brochure.module.css';

export default function ProductCard({ product }: { product: Product }) {
  const brandContact = getBrandBySlug(product.brand === 'neat-fresh' ? 'neat-fresh' : 'femison').contact;
  const meta = brandMeta[product.brand];
  const whatsapp = buildBrandWhatsAppUrl(brandContact,
    `Hello! I am interested in: ${product.name} – ${product.variant} (${product.size}). Please share details.`);

  return (
    <article className={styles.catalogueCard}>
      <div className={`${styles.cardImage} ${product.brand === 'femison' ? styles.cardImageFemison : styles.cardImageNeatFresh}`}>
        <span className={styles.cardBrandStrip}>{meta.name}</span>
        <span className={styles.cardEmoji} aria-hidden="true">{product.emoji}</span>
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{product.name}</h3>
        {product.variant && <p className={styles.cardVariant}>{product.variant}</p>}
        <div className={styles.cardMeta}>
          {product.size && <span className={styles.cardSize}>{product.size}</span>}
          <span className={product.mrp === null ? styles.cardPriceTbd : styles.cardPrice}>
            {product.mrp !== null ? `₹${product.mrp}` : 'Ask for price'}
          </span>
        </div>
        {product.features.length > 0 && (
          <details className={styles.productDetails}>
            <summary aria-label={`Product details: ${product.name}`}>Product details</summary>
            <ul className={styles.cardFeatures}>
              {product.features.map((feature, index) => <li key={index}>{feature}</li>)}
            </ul>
          </details>
        )}
        <div className={styles.cardBackActions}>
          <a className={styles.btnWhatsapp} href={whatsapp} target="_blank" rel="noopener noreferrer"
            aria-label={`WhatsApp about ${product.name}`}>WhatsApp</a>
          <Link className={styles.btnSecondary} href="/business-with-us"
            aria-label={`Enquire about ${product.name}`}>Enquire</Link>
          <a className={styles.btnSecondary} href={`tel:${brandContact.phone}`}
            aria-label={`Call about ${product.name}`}>Call</a>
        </div>
      </div>
    </article>
  );
}
