type PixelButtonProps = {
  href: string;
  children: React.ReactNode;
};

export default function PixelButton({ href, children }: PixelButtonProps) {
  return (
    <a
      href={href}
      className="inline-block cursor-pointer border-4 border-black bg-[#00ff99] px-6 py-3 text-sm font-black uppercase tracking-widest text-black transition-all duration-150
      hover:-translate-y-1 hover:translate-x-1 hover:shadow-[6px_6px_0px_#000]
      "
    >
      {children}
    </a>
  );
}
