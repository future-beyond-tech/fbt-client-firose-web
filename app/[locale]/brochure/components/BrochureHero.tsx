import Image from 'next/image';
import { ArrowDownRight, FileText } from 'lucide-react';
import { packPhoto } from '../data/photos';
import styles from '../brochure.module.css';

const featured = [
  { id: 'n01', name: 'Washing Liquid', size: '1 L' },
  { id: 'n03', name: 'Fabric Conditioner', size: '1 L' },
  { id: 'n18', name: 'Dishwash Liquid', size: '500 ml' },
] as const;

export default function BrochureHero() {
  return (
    <section className={styles.showcaseHero} id="hero">
      <div className={styles.container}>
        <div className={styles.showcaseGrid}>
          <div className={styles.showcaseCopy}>
            <p className={styles.showcaseEyebrow}>FIROSE consumer catalogue</p>
            <h1>Everyday products.<br />Find your pack.</h1>
            <p>Browse Neat &amp; Fresh home care and Femison consumer products. Compare 55 pack options and enquire about the one you need.</p>
            <nav className={styles.showcaseLinks} aria-label="Browse catalogue">
              <a href="#neat-fresh-products" className={styles.shelfAction}>Explore Neat &amp; Fresh <ArrowDownRight size={17} aria-hidden="true" /></a>
              <a href="#femison-products" className={styles.showcaseAlt}>Explore Femison <ArrowDownRight size={17} aria-hidden="true" /></a>
            </nav>
            <a href="#download" className={styles.showcasePrint}><FileText size={17} aria-hidden="true" /> Print or save the catalogue</a>
          </div>
          <div className={styles.showcasePhotos} aria-label="Featured Neat & Fresh products">
            {featured.map(item => (
              <figure key={item.id}>
                <div className={styles.featurePhoto}>
                  <Image src={packPhoto(item.id)!} alt={`${item.name}, ${item.size}`}
                    fill unoptimized sizes="(max-width: 700px) 28vw, 175px" className={styles.packPhoto} />
                </div>
                <figcaption>{item.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
