type SectionTitleProps = {
  title: string;
  subtitle?: string;
};

export default function SectionTitel({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm uppercase tracking-[0.3em] text-[#00ff99]">
        {subtitle}
      </p>
      <h2 className="text-3xl font-black uppercase md:text-5xl">{title}</h2>
      <div className="h-1 w-25 bg-[#00ff99]" />
    </div>
  );
}
