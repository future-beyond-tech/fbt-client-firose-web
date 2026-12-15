type EvidencePlaceholderProps = Readonly<{
  title: string;
  description: string;
}>;

export default function EvidencePlaceholder({ title, description }: EvidencePlaceholderProps) {
  return (
    <article className="grid min-h-40 content-between gap-5 rounded-2xl border border-dashed border-[#20372c50] bg-[#eff2e9] p-4">
      <div className="grid gap-2">
        <h3 className="text-xl font-normal text-[#20372c]">{title}</h3>
        <p className="text-sm leading-relaxed text-[#53665c]">{description}</p>
      </div>
      <p className="w-fit rounded-full border border-[#20372c35] bg-[#f8f5ee] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#80503e]">
        Documentation not published
      </p>
    </article>
  );
}
