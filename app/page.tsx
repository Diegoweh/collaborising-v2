import Image, { type StaticImageData } from "next/image";

import hero from "@/public/images/hero.jpg";
import leadership from "@/public/images/leadership.jpg";
import financial from "@/public/images/financial.jpg";
import spiritual from "@/public/images/spiritual.jpg";
import renewal from "@/public/images/renewal.jpg";
import cares from "@/public/images/cares-2.jpg";
import mazatlan from "@/public/images/mazatlan.jpg";
import sun from "@/public/images/sun.png";

import Link from "next/link";
import { SunRays } from "./components/sun-rays";
import { NewsletterForm } from "./components/newsletter-form";
import { links, programs, proof } from "./content";

const programImages: Record<string, StaticImageData> = {
  financial,
  spiritual,
  renewal,
};

export default function Home() {
  return (
    <>
        <Hero />
        <Fork />
        <Stakes />
        <Guide />
        <Programs />
        <Plan />
        <Transformation />
        <LeadMagnet />
        <FinalCta />
    </>
  );
}

/* ---------- 1. Hero: pass the 5-second grunt test ---------- */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[84rem] items-center gap-12 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24 lg:pt-20">
        <div className="hero-in">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-ocean ring-1 ring-line">
            <span className="size-2 rounded-full bg-sun" />
            Working together. Rising together.
          </p>
          <h1 className="text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Build lasting{" "}
            <span className="text-ocean">stability</span>,{" "}
            <span className="text-ocean">clarity</span>, and{" "}
            <span className="relative whitespace-nowrap text-sun">peace.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            We equip individuals and families to rise through financial
            education, spiritual alignment, and restorative renewal.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#get-support"
              className="inline-flex h-14 items-center justify-center rounded-full bg-sun px-8 text-base font-semibold text-white shadow-lg shadow-sun/25 transition hover:-translate-y-0.5 hover:bg-sun-dark"
            >
              Get Support
            </a>
            <a
              href="#plan"
              className="inline-flex h-14 items-center justify-center rounded-full px-8 text-base font-semibold text-ink ring-1 ring-ink/15 transition hover:bg-white"
            >
              See how it works
            </a>
          </div>
        </div>

        <div className="hero-in-img relative">
          <SunRays className="absolute -top-16 left-1/2 w-[120%] -translate-x-1/2 text-peach/70" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-ink/15">
            <Image
              src={hero}
              alt="The Collaborising team smiling together in matching Collaborising shirts"
              placeholder="blur"
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3.4] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-6 rounded-2xl bg-white px-5 py-4 shadow-xl ring-1 ring-line sm:left-auto sm:right-8">
            <p className="text-sm text-muted">Rooted in</p>
            <p className="font-semibold">Richmond, CA &amp; Mazatlán, MX</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Fork in the road: two heroes ---------- */

function Fork() {
  return (
    <section aria-label="Choose your path" className="px-5 pb-20 sm:px-8">
      <div data-reveal-group className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
        <PathCard
          id="get-support"
          tone="ocean"
          eyebrow="For individuals & families"
          title="I need support"
          body="Financial growth, spiritual alignment, and restorative rest, tailored to where you are right now."
          cta="Explore programs"
          href="#programs"
        />
        <PathCard
          tone="sun"
          eyebrow="For donors, volunteers & partners"
          title="I want to help"
          body="Fund holistic tools, give your time, or partner with us so more families can rise."
          cta="Ways to help"
          href="#help"
        />
      </div>
    </section>
  );
}

function PathCard(props: {
  id?: string;
  tone: "ocean" | "sun";
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
}) {
  const toneClass =
    props.tone === "ocean"
      ? "bg-ocean text-white"
      : "bg-peach-soft text-ink ring-1 ring-peach/50";
  return (
    <a
      id={props.id}
      href={props.href}
      className={`group relative flex min-h-64 flex-col justify-between overflow-hidden rounded-[2rem] p-8 transition hover:-translate-y-1 sm:p-10 ${toneClass}`}
    >
      <div>
        <p className={`text-sm font-medium ${props.tone === "ocean" ? "text-white/70" : "text-sun-dark"}`}>
          {props.eyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {props.title}
        </h2>
        <p className={`mt-4 max-w-md text-lg ${props.tone === "ocean" ? "text-white/80" : "text-muted"}`}>
          {props.body}
        </p>
      </div>
      <span className="mt-8 inline-flex items-center gap-2 font-semibold">
        {props.cta}
        <span aria-hidden className="transition group-hover:translate-x-1">→</span>
      </span>
    </a>
  );
}

/* ---------- 3. Name the villain ---------- */

const pains = [
  {
    title: "Financial stress",
    body: "Living paycheck to paycheck leaves no room to plan, rest, or dream.",
  },
  {
    title: "Spiritual disconnection",
    body: "Old wounds and cycles keep you from the life you were created for.",
  },
  {
    title: "Burnout",
    body: "Carrying everyone else's load drains the energy you need to heal.",
  },
];

function Stakes() {
  return (
    <section className="bg-ink px-5 py-24 text-white sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div data-reveal className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-peach">
            The problem
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Temporary fixes don&apos;t heal deep wounds.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70 sm:text-xl">
            When financial stress, spiritual disconnection, and burnout pile
            up, it&apos;s hard to see a way forward.{" "}
            <span className="font-medium text-white">
              You don&apos;t have to figure it out alone.
            </span>
          </p>
        </div>
        <div data-reveal-group className="mt-14 grid gap-4 md:grid-cols-3">
          {pains.map((p, i) => (
            <div
              key={p.title}
              className="rounded-3xl bg-white/[0.04] p-8 ring-1 ring-white/10"
            >
              <span className="text-sm font-semibold text-peach">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-white/65">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Collaborising as the guide ---------- */

function Guide() {
  return (
    <section id="about" className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div data-reveal className="relative order-2 lg:order-1">
          <Image
            src={leadership}
            alt="Co-leaders Lea Murray Quintana and Ramon Quintana"
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[5/4] w-full rounded-[2rem] object-cover"
          />
          <div className="absolute -right-4 -top-8 hidden size-28 place-items-center rounded-full bg-white px-5 pt-2 shadow-xl ring-1 ring-line sm:grid">
            <Image src={sun} alt="" className="w-full" />
          </div>
          <p className="mt-4 text-sm text-muted">
            Lea Murray Quintana, MPH, MA &amp; Ramon Quintana, USMC veteran,
            co-leaders
          </p>
        </div>

        <div data-reveal className="order-1 lg:order-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">
            Your guide
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Every person is worthy of dignity, respect, and a fresh start.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Collaborising, from <em>collaborate</em> and <em>rising</em>,
            began on the streets of Richmond, California, advocating for
            unhoused neighbors through case management, encampment support,
            and housing advocacy.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            What we learned there shaped everything: lasting change needs more
            than a quick fix. Today we walk with people through their finances,
            their spirit, and their need for rest, from Richmond to Mazatlán.
          </p>

          <dl data-reveal-group className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {proof.map((item) => (
              <div key={item.label} className="rounded-2xl bg-white p-5 ring-1 ring-line">
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="block text-3xl font-semibold text-ocean">
                    {item.value}
                  </span>
                  <span className="mt-1 block text-sm leading-snug text-muted">
                    {item.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-semibold text-ocean">
            <Link href="/about" className="inline-flex items-center gap-2 hover:underline">
              Our story <span aria-hidden>→</span>
            </Link>
            <Link href="/leadership" className="inline-flex items-center gap-2 hover:underline">
              Meet our leaders <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Programs ---------- */

function Programs() {
  return (
    <section id="programs" className="bg-white px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">
              Three pillars
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Holistic support for the whole person.
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-lg text-muted">
              Choose the path that fits your season, or combine all three.
            </p>
            <Link
              href="/programs"
              className="mt-3 inline-flex items-center gap-2 font-semibold text-ocean hover:underline"
            >
              Compare programs <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div data-reveal-group className="mt-14 grid gap-6 lg:grid-cols-3">
          {programs.map((p) => (
            <article
              key={p.id}
              className="group flex flex-col overflow-hidden rounded-[2rem] bg-cream ring-1 ring-line"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={programImages[p.image]}
                  alt=""
                  placeholder="blur"
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="size-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ocean backdrop-blur">
                  {p.pillar}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-8">
                <h3 className="text-2xl font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm font-medium text-sun-dark">{p.brand}</p>
                <p className="mt-4 flex-1 text-muted">{p.description}</p>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-ocean"
                >
                  {p.cta} <span aria-hidden>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-6 grid gap-6 rounded-[2rem] bg-ocean-soft p-8 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h3 className="text-xl font-semibold">
              Collaborising Cares &amp; Advocacy
            </h3>
            <p className="mt-2 max-w-3xl text-muted">
              On the ground in Mazatlán we offer emergency help, basic
              necessities, medical advocacy, and translation for immigrants
              and travelers in distress, and we keep pushing for policy
              change back home.
            </p>
          </div>
          <Link
            href="/about#cares"
            className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 font-semibold text-ocean ring-1 ring-ocean/20"
          >
            See our work
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. Simple 3-step plan ---------- */

const participantSteps = [
  "Connect with our team.",
  "Join a program tailored to your needs.",
  "Build a stable, purpose-driven life.",
];
const donorSteps = [
  "Choose a monthly or one-time gift.",
  "Fund holistic tools, not just temporary aid.",
  "Watch families and communities rise.",
];

function Plan() {
  return (
    <section id="plan" className="px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">
            The plan
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Three simple steps.
          </h2>
        </div>

        <div data-reveal-group className="mt-14 grid gap-6 lg:grid-cols-2">
          <StepsCard
            label="If you need support"
            steps={participantSteps}
            cta="Connect with our team"
            href={`mailto:${links.email}?subject=I'd like support`}
            accent="ocean"
          />
          <div id="help" className="scroll-mt-24">
            <StepsCard
              label="If you want to help"
              steps={donorSteps}
              cta="Give today"
              href={links.donate}
              external
              accent="sun"
              secondary={{ label: "Volunteer", href: links.volunteer }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function StepsCard(props: {
  label: string;
  steps: string[];
  cta: string;
  href: string;
  external?: boolean;
  accent: "ocean" | "sun";
  secondary?: { label: string; href: string };
}) {
  const accentBg = props.accent === "ocean" ? "bg-ocean" : "bg-sun";
  const ext = props.external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <div className="flex h-full flex-col rounded-[2rem] bg-white p-8 ring-1 ring-line sm:p-10">
      <h3 className="text-lg font-semibold text-muted">{props.label}</h3>
      <ol className="mt-8 flex-1 space-y-6">
        {props.steps.map((step, i) => (
          <li key={step} className="flex items-start gap-5">
            <span
              className={`grid size-11 shrink-0 place-items-center rounded-full text-lg font-semibold text-white ${accentBg}`}
            >
              {i + 1}
            </span>
            <span className="pt-2 text-xl font-medium">{step}</span>
          </li>
        ))}
      </ol>
      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href={props.href}
          {...ext}
          className={`inline-flex h-12 items-center rounded-full px-7 font-semibold text-white transition hover:opacity-90 ${accentBg}`}
        >
          {props.cta}
        </a>
        {props.secondary && (
          <a
            href={props.secondary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center rounded-full px-7 font-semibold ring-1 ring-ink/15 transition hover:bg-cream"
          >
            {props.secondary.label}
          </a>
        )}
      </div>
    </div>
  );
}

/* ---------- 7. Success vs. failure + real story ---------- */

function Transformation() {
  return (
    <section className="bg-white px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div data-reveal-group className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="relative">
            <Image
              src={cares}
              alt="The Collaborising Cares team helping travelers at a station in Mazatlán"
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover"
            />
            <Image
              src={mazatlan}
              alt=""
              placeholder="blur"
              sizes="200px"
              className="absolute -bottom-8 -right-4 hidden aspect-[4/3] w-48 rounded-2xl object-cover shadow-xl ring-4 ring-white sm:block"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">
              A story of rising
            </p>
            {/* TODO(client): swap in a first-person testimonial with name + photo when available */}
            <h2 className="mt-5 text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
              Far from home, facing a medical emergency, NaTasha had no clear
              way forward. Our community showed up.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              We went with her to every appointment and covered the doctor
              visits, bought her flight home, and stayed at the airport until
              she was safely on the plane. Today she&apos;s back with her family.
              That&apos;s what happens when we collaborate and rise together.
            </p>
          </div>
        </div>

        <div data-reveal-group className="mt-24 grid gap-5 md:grid-cols-2">
          <div className="rounded-[2rem] bg-cream p-8 ring-1 ring-line sm:p-10">
            <h3 className="font-semibold text-muted">Without support</h3>
            <ul className="mt-6 space-y-4 text-lg">
              {[
                "Stuck in the same financial cycle",
                "Running on empty, spiritually and physically",
                "Facing hard seasons alone",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-ink/70">
                  <span aria-hidden className="text-muted">✕</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[2rem] bg-ocean p-8 text-white sm:p-10">
            <h3 className="font-semibold text-white/70">When we rise together</h3>
            <ul className="mt-6 space-y-4 text-lg">
              {[
                "Financial clarity and real opportunity",
                "A renewed spirit and room to rest",
                "A community that has your back",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="text-peach">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. Transitional CTA: lead magnet ---------- */

function LeadMagnet() {
  return (
    <section className="px-5 py-24 sm:px-8">
      <div data-reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-ink px-6 py-14 text-white sm:px-14 lg:py-20">
        <SunRays className="pointer-events-none absolute -bottom-10 -right-20 w-[34rem] text-peach/25" />
        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-peach">
              Free guide
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              The 5-Step Financial &amp; Spiritual Reset
            </h2>
            <p className="mt-5 max-w-lg text-lg text-white/70">
              Not ready to talk yet? Start here. Get practical steps to steady
              your finances and quiet your mind, sent straight to your inbox.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}

/* ---------- Final direct CTA ---------- */

function FinalCta() {
  return (
    <section className="px-5 pb-24 sm:px-8">
      <div data-reveal className="mx-auto max-w-3xl text-center">
        <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          Real freedom is possible.{" "}
          <span className="text-sun">Let&apos;s rise together.</span>
        </h2>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="#get-support"
            className="inline-flex h-14 items-center justify-center rounded-full bg-sun px-8 font-semibold text-white shadow-lg shadow-sun/25 transition hover:bg-sun-dark"
          >
            Get Support
          </a>
          <a
            href={links.donate}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center rounded-full px-8 font-semibold ring-1 ring-ink/15 transition hover:bg-white"
          >
            Donate
          </a>
        </div>
      </div>
    </section>
  );
}
