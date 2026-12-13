import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SunRays } from "./sun-rays";

export const container = "mx-auto max-w-7xl";

export function Eyebrow({
  children,
  tone = "sun",
}: {
  children: ReactNode;
  tone?: "sun" | "peach";
}) {
  return (
    <p
      className={`text-sm font-semibold uppercase tracking-[0.2em] ${tone === "sun" ? "text-sun" : "text-peach"}`}
    >
      {children}
    </p>
  );
}

export function H2({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl ${className}`}
    >
      {children}
    </h2>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ocean" | "outline" | "light";
  size?: "md" | "lg";
  className?: string;
};

const variants = {
  primary:
    "bg-sun text-white shadow-lg shadow-sun/25 hover:bg-sun-dark",
  ocean: "bg-ocean text-white hover:bg-ocean/90",
  outline: "text-ink ring-1 ring-ink/15 hover:bg-white",
  light: "bg-white text-ocean ring-1 ring-ocean/15 hover:bg-cream",
};

/** Internal routes use next/link; http(s) links open in a new tab. */
export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: ButtonProps) {
  const cls = `inline-flex items-center justify-center rounded-full font-semibold transition hover:-translate-y-0.5 ${
    size === "lg" ? "h-14 px-8" : "h-12 px-7"
  } ${variants[variant]} ${className}`;

  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  image: StaticImageData;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-14 sm:px-8 lg:pb-28 lg:pt-20">
      <div className={`${container} grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16`}>
        <div className="hero-in">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <div className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            {intro}
          </div>
          {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </div>
        <div className="hero-in-img relative">
          <SunRays className="absolute -top-14 left-1/2 w-[115%] -translate-x-1/2 text-peach/60" />
          <Image
            src={image}
            alt={imageAlt}
            placeholder="blur"
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-2xl shadow-ink/15"
          />
        </div>
      </div>
    </section>
  );
}

export function CtaBand({
  title,
  body,
  children,
}: {
  title: ReactNode;
  body?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="px-5 py-24 sm:px-8">
      <div data-reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-ocean px-6 py-16 text-center text-white sm:px-14">
        <SunRays className="pointer-events-none absolute -bottom-12 left-1/2 w-[36rem] -translate-x-1/2 text-white/15" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {title}
          </h2>
          {body && <p className="mt-5 text-lg text-white/75">{body}</p>}
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`size-5 shrink-0 ${className}`} fill="none" aria-hidden>
      <path d="M4.5 10.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
