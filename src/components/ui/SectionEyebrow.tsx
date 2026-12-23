interface SectionEyebrowProps {
  index?: string;
  label: string;
  tone?: 'light' | 'dark';
}

export function SectionEyebrow({ index, label, tone = 'light' }: SectionEyebrowProps) {
  const isDark = tone === 'dark';
  return (
    <div
      className={`inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.08em] ${
        isDark ? 'text-blue-200/90' : 'text-[#42526B]'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-[#60A5FA]' : 'bg-[#1D54E8]'}`}
        aria-hidden="true"
      />
      {index ? (
        <>
          <span className={isDark ? 'text-white/55' : 'text-[#607089]'}>{index}</span>
          <span className={isDark ? 'text-white/30' : 'text-[#CFC9BD]'}>/</span>
        </>
      ) : null}
      <span>{label}</span>
    </div>
  );
}
