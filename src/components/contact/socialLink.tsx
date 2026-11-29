export default function SocialLink({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="border-2 border-[#00ff99] px-4 py-2 text-sm font-black uppercase text-[#00ff99] transition-colors hover:bg-[#00ff99] hover:text-black"
    >
      {label}
    </a>
  );
}
