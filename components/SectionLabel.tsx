type SectionLabelProps = {
  number: string;
  label: string;
};

export function SectionLabel({ number, label }: SectionLabelProps) {
  return (
    <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-neutral-500">
      <span className="h-px w-6 bg-neutral-700" />
      {number} · {label}
    </div>
  );
}
