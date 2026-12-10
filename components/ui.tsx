"use client";

import Link from "next/link";
import { motion, type HTMLMotionProps } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { RevealText } from "./motion";

type PillProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "dark" | "azure" | "light" | "ghost";
  size?: "md" | "lg";
  icon?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

const variants = {
  dark: "bg-ink text-white hover:bg-[#262626]",
  azure: "bg-azure text-white hover:bg-azure-dark shadow-[0_8px_24px_rgba(0,150,255,0.28)]",
  light: "bg-white text-ink hover:bg-mist shadow-soft",
  ghost: "bg-mist text-ink hover:bg-[#eceff3]",
};

export function Pill({ href, children, variant = "dark", size = "md", icon = false, className = "", onClick, type = "button", disabled }: PillProps) {
  const cls = `group inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,transform,box-shadow] duration-300 ease-[var(--ease-ios)] hover:-translate-y-0.5 active:scale-[0.97] active:translate-y-0 disabled:opacity-60 ${
    size === "lg" ? "h-14 px-7 text-[16px]" : "h-12 px-6 text-[15px]"
  } ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {icon && <ArrowUpRight className="size-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />}
    </>
  );
  if (href) {
    return (
      <Link href={href} className={cls} onClick={onClick}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}

export function Reveal({ children, delay = 0, className = "", ...rest }: { children: React.ReactNode; delay?: number; className?: string } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 120, damping: 20, mass: 0.9, delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mb-4 inline-flex items-center gap-2 text-[14px] font-semibold text-azure ${className}`}>
      <span className="size-1.5 rounded-full bg-azure" />
      {children}
    </p>
  );
}

export function SectionHeading({ eyebrow, title, sub, className = "", center = false }: { eyebrow?: string; title: string; sub?: string; className?: string; center?: boolean }) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} mb-10 max-w-3xl md:mb-14 ${className}`}>
      {eyebrow && (
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <RevealText text={title} className="text-[clamp(34px,5vw,56px)] font-bold leading-[1.05] tracking-[-0.035em] text-ink" />
      {sub && (
        <Reveal delay={0.15}>
          <p className={`mt-4 text-[17px] leading-relaxed text-muted md:text-[19px] ${center ? "mx-auto" : ""} max-w-2xl`}>{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

export function PageHero({ eyebrow, title, sub, children }: { eyebrow?: string; title: string; sub: string; children?: React.ReactNode }) {
  return (
    <section className="container-rb pb-12 pt-36 md:pb-20 md:pt-48">
      {eyebrow && (
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <RevealText as="h1" immediate accent text={title} delay={0.1} className="max-w-4xl text-[clamp(48px,9vw,112px)] font-extrabold leading-[0.95] tracking-[-0.05em] text-ink" />
      <Reveal delay={0.35}>
        <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-muted md:text-[21px]">{sub}</p>
        {children}
      </Reveal>
    </section>
  );
}

/** Image avec repli élégant si la source distante ne charge pas. */
export function SafeImg({ src, alt, className = "", style, fallback, eager = false }: { src: string; alt: string; className?: string; style?: React.CSSProperties; fallback?: React.ReactNode; eager?: boolean }) {
  return (
    <span className="absolute inset-0 block">
      {fallback && <span className="absolute inset-0 block">{fallback}</span>}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
        style={style}
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = "none";
        }}
      />
    </span>
  );
}
