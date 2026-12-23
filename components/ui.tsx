"use client";

import Link from "next/link";

/* ───────────── Bouton ───────────── */

const tones = {
  ink: "bg-ink text-white hover:bg-[#2b2b2d]",
  white: "bg-white text-ink hover:bg-[#e8ebef]",
  azure: "bg-azure text-ink hover:bg-[#33abff]",
  mist: "bg-mist text-ink hover:bg-[#e9ecf1]",
};

type PillProps = {
  href?: string;
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

/** Le seul bouton du site. */
export function Pill({ href, children, tone = "ink", className = "", onClick, type = "button", disabled }: PillProps) {
  const cls = `inline-flex h-14 select-none items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-[16.5px] font-medium tracking-[-0.01em] transition-colors duration-300 disabled:opacity-60 ${tones[tone]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

/** Lien de texte souligné. */
export function TextLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`font-medium underline decoration-[1.5px] underline-offset-[0.28em] transition-colors duration-300 hover:text-azure ${className}`}>
      {children}
    </Link>
  );
}

/* ───────────── Titres ───────────── */

export function Dot({ className = "", style, ref }: { className?: string; style?: React.CSSProperties; ref?: React.Ref<HTMLSpanElement> }) {
  return <span ref={ref} aria-hidden className={`dot ${className}`} style={style} />;
}

/** Texte qui se lève mot à mot à l'arrivée sur la page ; le point azur le termine. */
export function Rise({ text, delay = 0, step = 0.06, dot = true, dotRef }: { text: string; delay?: number; step?: number; dot?: boolean; dotRef?: React.Ref<HTMLSpanElement> }) {
  const words = text.split(" ");
  const at = (i: number) => ({ "--d": `${(delay + i * step).toFixed(2)}s` }) as React.CSSProperties;
  return words.map((w, i) => {
    const last = i === words.length - 1;
    const word = (
      <span className="rise">
        <span style={at(i)}>{w}</span>
      </span>
    );
    return last && dot ? (
      <span key={i} className="whitespace-nowrap">
        {word}
        <Dot ref={dotRef} className="dot-pop" style={at(i + 5)} />
      </span>
    ) : (
      <span key={i}>
        {word}
        {last ? "" : " "}
      </span>
    );
  });
}

/** Haut des pages intérieures : un grand titre, une phrase, rien d'autre. */
export function PageTitle({ title, lead, className = "", children }: { title: string; lead?: string; className?: string; children?: React.ReactNode }) {
  return (
    <section className="wrap pb-[clamp(44px,5vw,88px)] pt-[clamp(128px,14vw,232px)]">
      <h1 className={`-ml-[0.04em] text-display text-balance ${className}`}>
        <Rise text={title} delay={0.1} />
      </h1>
      {lead && (
        <p className="appear mt-[clamp(24px,2.6vw,44px)] max-w-[34em] text-lead text-graphite" style={{ "--d": "0.5s" } as React.CSSProperties}>
          {lead}
        </p>
      )}
      {children}
    </section>
  );
}

/* ───────────── Images ───────────── */

/** Masque une image déjà en échec avant que React ne prenne la main (dans ce cas, onError ne se déclenche plus). */
const hideIfBroken = (el: HTMLImageElement | null) => {
  if (!el?.complete || el.naturalWidth > 0 || !el.src) return;
  const probe = new Image();
  probe.onerror = () => (el.style.display = "none");
  probe.src = el.src;
};

/** Image qui remplit son cadre, avec un repli si la source distante ne charge pas. */
export function SafeImg({ src, alt, className = "", position, fallback, eager = false }: { src: string; alt: string; className?: string; position?: string; fallback?: React.ReactNode; eager?: boolean }) {
  return (
    <span className="absolute inset-0 block overflow-hidden">
      {fallback && <span className="absolute inset-0 block">{fallback}</span>}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={hideIfBroken}
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={`absolute inset-0 h-full w-full object-cover text-transparent ${className}`}
        style={position ? { objectPosition: position } : undefined}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
    </span>
  );
}
