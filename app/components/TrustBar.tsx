import { useTranslations } from 'next-intl';

export default function TrustBar() {
  const t = useTranslations('trustBar');
  const trustItems = [t('msme'), t('trusted'), t('products')];

  return (
    <div
      className="relative z-[60] border-b border-[#20372c1f] bg-[#e4e9de]"
      role="region"
      aria-label={t('quality')}
    >
      <div className="mx-auto flex min-h-9 w-[min(1240px,calc(100%_-_1.25rem))] flex-wrap items-center justify-center gap-x-5 gap-y-1 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-[#365844] md:w-[min(1240px,calc(100%_-_2rem))] sm:text-[11px]">
        {trustItems.map((item, index) => (
          <span key={item} className={index > 1 ? 'hidden items-center gap-5 sm:inline-flex' : 'inline-flex items-center gap-5'}>
            {index > 0 ? <span aria-hidden="true" className="text-[#a35d43]">•</span> : null}
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
