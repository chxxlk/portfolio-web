"use client";

const CONTACT_EMAIL = "chris@example.com";

const fieldClass =
  "border-4 border-black bg-[#1a1a1a] px-4 py-3 text-white outline-none focus:border-[#00ff99]";

export default function ContactForm() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 grid max-w-2xl gap-4">
      <label className="grid gap-2 text-xs uppercase tracking-widest text-zinc-400">
        Name
        <input name="name" required className={fieldClass} />
      </label>
      <label className="grid gap-2 text-xs uppercase tracking-widest text-zinc-400">
        Email
        <input name="email" type="email" required className={fieldClass} />
      </label>
      <label className="grid gap-2 text-xs uppercase tracking-widest text-zinc-400">
        Message
        <textarea name="message" rows={5} required className={fieldClass} />
      </label>
      <button
        type="submit"
        className="w-fit cursor-pointer border-4 border-black bg-[#00ff99] px-6 py-3 text-sm font-black uppercase text-black transition-transform hover:-translate-y-1 hover:translate-x-1 hover:shadow-[6px_6px_0px_#000]"
      >
        Send Message
      </button>
    </form>
  );
}
