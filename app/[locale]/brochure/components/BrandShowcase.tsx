import styles from '../brochure.module.css';
import { type BrandMeta } from '../data/products';

export default function BrandShowcase({ brand, productCount }: {
  brand: BrandMeta;
  productCount: number;
}) {
  const homeCare = brand.id === 'neat-fresh';
  return (
    <header className={styles.shelfIntro}>
      <div>
        <p className={styles.showcaseEyebrow}>{homeCare ? 'Home care' : 'Consumer care'}</p>
        <h2>{brand.name}</h2>
        <p>{homeCare ? 'Laundry, kitchen, floor, toilet and pest control.' : 'Waters, oils, nutrition and everyday care.'}</p>
      </div>
      <span className={styles.shelfCount}>{productCount} packs</span>
    </header>
  );
}
