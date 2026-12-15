'use client';

import { useId, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, MessageCircle, Package, X } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { type Product } from '../data/products';
import { packPhoto } from '../data/photos';
import { buildBrandWhatsAppUrl, getBrandBySlug } from '@/app/lib/brands';
import styles from '../brochure.module.css';

export default function ProductCard({ packs, photoPacks, category }: {
  packs: Product[];
  photoPacks: Product[];
  category: string;
}) {
  const [selected, setSelected] = useState<string | undefined>();
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const packLabelId = useId();
  const product = packs.find(pack => pack.id === selected) ?? packs[0];
  const contact = getBrandBySlug(product.brand).contact;
  const exactPhoto = packPhoto(product.id);
  const picturedPack = photoPacks.find(pack => packPhoto(pack.id));
  const image = exactPhoto ?? (picturedPack && packPhoto(picturedPack.id));
  const whatsapp = buildBrandWhatsAppUrl(contact,
    `Hello! I am interested in: ${product.name} – ${product.variant} (${product.size}). Please share details.`);
  const packName = (pack: Product) => {
    const sameSize = packs.filter(item => item.size === pack.size);
    return sameSize.length > 1 ? `${pack.size} · ${pack.features[2] ?? pack.variant}` : pack.size;
  };

  const photoCaption = !image ? 'Pack photo unavailable' : !exactPhoto && picturedPack ? `Shown: ${packName(picturedPack)}` : '';
  const price = product.mrp === null ? 'Ask for price' : `₹${product.mrp}`;

  return (
    <article className={styles.catalogueCard} aria-labelledby={titleId}>
      <button type="button" className={styles.packStage} onClick={() => dialog.current?.showModal()}
        aria-label={`View ${product.name} details${photoCaption ? ': ' + photoCaption : ''}`}>
        {image ? (
          <Image src={image} alt="" fill sizes="(max-width: 650px) 50vw, (max-width: 1050px) 34vw, 300px"
            unoptimized className={styles.packPhoto} />
        ) : (
          <span className={styles.packPlaceholder}>
            <Package size={42} strokeWidth={1.15} aria-hidden="true" />
            <span>Pack photo unavailable</span>
          </span>
        )}
        <span className={styles.packExpand}><ArrowUpRight size={18} aria-hidden="true" /></span>
        {image && photoCaption && <span className={styles.photoSize}>{photoCaption}</span>}
      </button>
      <div className={styles.shelfCardBody}>
        <p className={styles.shelfCategory}>{category}</p>
        <h3 id={titleId} className={styles.shelfTitle}>{product.name}</h3>

        {packs.length > 1 ? (
          <div className={styles.packChoices} role="group" aria-labelledby={packLabelId}>
            <span id={packLabelId} className={styles.shelfHint}>Pack size</span>
            <div className={styles.packOptions}>
              {packs.map(pack => <button type="button" key={pack.id} aria-pressed={pack.id === product.id}
                onClick={() => setSelected(pack.id)}>{packName(pack)}</button>)}
            </div>
          </div>
        ) : (
          <div className={styles.packChoices}><span className={styles.shelfHint}>Pack size</span><span className={styles.onlyPack}>{packName(product)}</span></div>
        )}

        <p className={styles.shelfPrice} aria-live="polite">
          {product.mrp !== null && <span>MRP</span>} <strong>{price}</strong>
        </p>
        <button type="button" className={styles.shelfAction} onClick={() => dialog.current?.showModal()}
          aria-label={`View product: ${product.name}`}>
          View product <ArrowUpRight size={16} aria-hidden="true" />
        </button>
      </div>

      <dialog ref={dialog} className={styles.productDialog} aria-labelledby={titleId + '-details'}>
        <div className={styles.dialogLayout}>
          <button type="button" className={styles.dialogClose} aria-label="Close product details"
            onClick={() => dialog.current?.close()} autoFocus><X size={21} aria-hidden="true" /></button>
          <div className={styles.dialogMedia}>
            {image ? <Image src={image} alt={`${product.name}, ${packName(picturedPack && !exactPhoto ? picturedPack : product)} shown`}
              fill unoptimized sizes="400px" className={styles.packPhoto} />
              : <span className={styles.packPlaceholder}><Package aria-hidden="true" />Pack photo unavailable</span>}
            {image && photoCaption && <span className={styles.photoSize}>{photoCaption}</span>}
          </div>
          <div className={styles.dialogCopy}>
            <p className={styles.shelfCategory}>{category}</p>
            <h2 id={titleId + '-details'}>{product.name}</h2>
            <p>{packName(product)} · {product.variant}</p>
            {packs.length > 1 && (
              <div className={styles.packOptions} role="group" aria-label="Select pack size">
                {packs.map(pack => <button type="button" key={pack.id} aria-pressed={pack.id === product.id}
                  onClick={() => setSelected(pack.id)}>{packName(pack)}</button>)}
              </div>
            )}
            <p className={styles.shelfPrice}>{product.mrp !== null && <span>MRP</span>} <strong>{price}</strong></p>
            <ul className={styles.productFacts}>{product.features.map((feature, index) => <li key={index}>{feature}</li>)}</ul>
            <a className={styles.shelfAction} href={whatsapp} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp
            </a>
            <div className={styles.contactLinks}>
              <Link href="/business-with-us">Send an enquiry</Link>
              <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>Call us</a>
            </div>
          </div>
        </div>
      </dialog>
    </article>
  );
}
