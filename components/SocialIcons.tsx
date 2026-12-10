import { CONTACT } from "@/lib/content";

const icons = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-[18px]">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[17px]">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm7 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 6V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.95 1.32-1.95 2.69V21H10V9.75Z" />
    </svg>
  ),
  behance: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[19px]">
      <path d="M8.2 11.3c.9-.4 1.5-1.2 1.5-2.4C9.7 6.7 8.1 6 6.2 6H1.5v12h4.9c2 0 3.9-1 3.9-3.3 0-1.4-.7-2.5-2.1-3.4ZM3.8 8h2.1c.8 0 1.5.2 1.5 1.1 0 .8-.6 1.2-1.3 1.2H3.8V8Zm2.3 8H3.8v-3.6h2.4c1 0 1.7.4 1.7 1.8 0 1.4-.8 1.8-1.8 1.8ZM15.4 4.5h5.2v1.4h-5.2V4.5Zm2.7 3.6c-2.9 0-4.5 2-4.5 4.7 0 2.8 1.5 4.6 4.5 4.6 2.2 0 3.7-1 4.1-3.2h-2.2c-.2.7-1 1.2-1.8 1.2-1.4 0-2.1-.8-2.1-2.2h6.2c.1-2.9-1.2-5.1-4.2-5.1Zm-2 3.8c.1-1 .7-1.8 1.9-1.8 1.1 0 1.7.6 1.8 1.8h-3.7Z" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-[16px]">
      <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58L16.67 19.2Z" />
    </svg>
  ),
};

const labels = { instagram: "Instagram", linkedin: "LinkedIn", behance: "Behance", x: "X" };

export default function SocialIcons({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div className="flex gap-2.5">
      {(Object.keys(icons) as (keyof typeof icons)[]).map((k) => (
        <a
          key={k}
          href={CONTACT.socials[k]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={labels[k]}
          className={`grid size-11 place-items-center rounded-full transition-all duration-300 hover:-translate-y-0.5 active:scale-95 ${
            tone === "dark" ? "bg-white/10 text-white hover:bg-azure" : "bg-mist text-ink hover:bg-azure hover:text-white"
          }`}
        >
          {icons[k]}
        </a>
      ))}
    </div>
  );
}
