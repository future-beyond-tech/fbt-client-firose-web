import Image from 'next/image';

export default function FiroseMark({ inHeader = false }: Readonly<{ inHeader?: boolean }>) {
  return (
    <span className="relative block size-11 shrink-0 overflow-hidden rounded-xl border border-[#20372c24] bg-white">
      <Image
        src="/images/firose-enterprises-mark.jpg"
        alt=""
        width={1536}
        height={1024}
        sizes="100px"
        loading={inHeader ? 'eager' : 'lazy'}
        className="absolute left-[48%] top-[53%] h-auto w-[235%] max-w-none -translate-x-1/2 -translate-y-1/2"
      />
    </span>
  );
}
