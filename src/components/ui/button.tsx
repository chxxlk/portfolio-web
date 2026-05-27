type PixelButtonProps = {
  href: string;
  children: React.ReactNode;
};

export default function PixelButton({ href, children }: PixelButtonProps) {
  const isHash = href.startsWith("#");

  return (
    <a
      href={href}
      onClick={
        isHash
          ? (e) => {
              e.preventDefault();
              const el = document.querySelector(href);
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }
          : undefined
      }
      className="inline-block cursor-pointer border-4 border-black bg-[#00ff99] px-6 py-3 text-sm font-black uppercase tracking-widest text-black transition-all duration-150
      hover:-translate-y-1 hover:translate-x-1 hover:shadow-[6px_6px_0px_#000]
      "
    >
      {children}
    </a>
  );
}
