'use client';

import { useState, useMemo } from 'react';
import { LayoutGrid, List, Search } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import styles from '../brochure.module.css';
import ProductCard from './ProductCard';
import { Product, BrandMeta, ProductCategory } from '../data/products';
import { buildBrandWhatsAppUrl, getBrandBySlug } from '@/app/lib/brands';

interface ProductGridProps {
  products: Product[];
  brand: BrandMeta;
}

const normalized = (value: string) => value.toLowerCase().replace(/[^\p{L}\p{N}\p{M}]+/gu, '');
const groupKey = (product: Product) => `${product.category}:${product.name}`;
const featuredOrder = ['n01', 'n03', 'n18', 'n07'];

export default function ProductGrid({ products, brand }: ProductGridProps) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all');
  const [view, setView] = useState<'cards' | 'list'>('cards');

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return products.filter(product => {
      if (activeCategory !== 'all' && product.category !== activeCategory) return false;
      const label = brand.categories.find(category => category.key === product.category)?.label ?? '';
      const haystack = normalized(`${product.name} ${product.variant} ${product.size} ${label}`);
      return query.every(term => haystack.includes(normalized(term)));
    });
  }, [products, brand, activeCategory, search]);
  const ranges = new Map<string, Product[]>();
  for (const product of filtered) {
    const key = groupKey(product);
    const range = ranges.get(key);
    if (range) range.push(product);
    else ranges.set(key, [product]);
  }

  // Lead with four photographed Neat & Fresh products on the main shelf.
  const orderedRanges = Array.from(ranges);
  if (brand.id === 'neat-fresh' && activeCategory === 'all' && !search.trim()) {
    const position = (product: Product) => {
      const index = featuredOrder.indexOf(product.id);
      return index < 0 ? featuredOrder.length : index;
    };
    orderedRanges.sort(([, a], [, b]) => position(a[0]) - position(b[0]));
  }

  return (
    <section className={styles.shelf} aria-label={`${brand.name} products`}>
      {/* Grid Controls */}
      <div className={styles.gridControls}>
        <div className={styles.shelfSearch}>
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label={`Search ${brand.name} products`}
        />
        </div>

        {/* Filter Chips */}
        <div className={styles.filterChips}>
          <button
            type="button"
            className={activeCategory === 'all' ? styles.chipActive : styles.chip}
            onClick={() => setActiveCategory('all')}
            aria-pressed={activeCategory === 'all'}
          >
            All
          </button>
          {brand.categories.map((cat) => (
            <button
              type="button"
              key={cat.key}
              className={activeCategory === cat.key ? styles.chipActive : styles.chip}
              onClick={() => setActiveCategory(cat.key as ProductCategory)}
              aria-pressed={activeCategory === cat.key}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* View Toggle */}
        <div className={styles.viewToggle}>
          <button
            type="button"
            className={view === 'cards' ? styles.viewToggleBtnActive : styles.viewToggleBtn}
            onClick={() => setView('cards')}
            aria-label={`${brand.name} card view`}
            aria-pressed={view === 'cards'}
          >
            <LayoutGrid size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={view === 'list' ? styles.viewToggleBtnActive : styles.viewToggleBtn}
            onClick={() => setView('list')}
            aria-label={`${brand.name} list view`}
            aria-pressed={view === 'list'}
          >
            <List size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className={styles.productCount} role="status">
        {filtered.length === 0
          ? 'No products match the current filters.'
          : `Showing ${filtered.length} of ${products.length} packs · ${ranges.size} products`}
      </p>
      {filtered.length === 0 && (
        <button type="button" className={styles.chip} onClick={() => { setSearch(''); setActiveCategory('all'); }}>
          Clear filters
        </button>
      )}

      {/* Cards View */}
      {view === 'cards' && (
        <div className={styles.productGrid}>
          {orderedRanges.map(([key, packs]) => (
            <ProductCard key={key} packs={packs}
              photoPacks={products.filter(product => groupKey(product) === key)}
              category={brand.categories.find(category => category.key === packs[0].category)?.label ?? packs[0].variant} />
          ))}
        </div>
      )}

      {/* List View */}
      {view === 'list' && filtered.length > 0 && (
        <div className={styles.tableScroll} tabIndex={0} role="region" aria-label={`${brand.name} product table`}>
          <table className={styles.productTable}>
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Variant</th>
                <th>Size</th>
                <th>MRP (₹)</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product, index) => {
                const brandSlug = product.brand === 'neat-fresh' ? 'neat-fresh' : 'femison';
                const brandContact = getBrandBySlug(brandSlug).contact;
                const whatsappUrl = buildBrandWhatsAppUrl(
                  brandContact,
                  `Hello! I am interested in: ${product.name} – ${product.variant} (${product.size}). Please share details.`
                );
                return (
                  <tr key={product.id}>
                    <td>{index + 1}</td>
                    <td>{product.name}</td>
                    <td>{product.variant || '\u2014'}</td>
                    <td>{product.size || '\u2014'}</td>
                    <td>{product.mrp !== null ? `\u20B9${product.mrp}` : 'Ask for price'}</td>
                    <td>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.btnWhatsapp}
                        style={{
                          fontSize: '0.72rem',
                          padding: '0.3rem 0.6rem',
                          minHeight: '36px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginRight: '0.5rem',
                        }}
                        aria-label={`WhatsApp for ${product.name}`}
                      >
                        WhatsApp
                      </a>
                      <Link
                        href="/business-with-us"
                        className={styles.btnWhatsapp}
                        style={{
                          fontSize: '0.72rem',
                          padding: '0.3rem 0.6rem',
                          minHeight: '36px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        aria-label={`Enquire about ${product.name}`}
                      >
                        Enquire
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
