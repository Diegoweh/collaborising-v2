import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import financial from "@/public/images/financial.jpg";
import spiritual from "@/public/images/spiritual.jpg";
import renewal from "@/public/images/renewal.jpg";
import mazatlan from "@/public/images/mazatlan.jpg";
import caresGroup from "@/public/images/cares-4.jpg";
import advocacy from "@/public/images/advocacy.jpg";

import { programs, links } from "../content";
import { Button, Check, CtaBand, Eyebrow, H2, PageHero } from "../components/ui";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Financial Freedom, Aligned Heart & Soul, and Restorative Spaces: three holistic programs that help individuals and families build lasting stability, clarity, and peace.",
};

const details: Record<
  string,
  { image: StaticImageData; forWho: string; gets: string[]; note?: string }
> = {
  financial: {
    image: financial,
    forWho:
      "Individuals and families, especially people who have been underrepresented in travel and wealth-building.",
    gets: [
      "Credit card coaching you can actually use",
      "Step-by-step points-and-miles strategies",
      "Ways to turn everyday spending into travel and opportunity",
      "Wealth habits that strengthen your relationships",
    ],
  },
  spiritual: {
    image: spiritual,
    forWho:
      "Anyone who feels stuck in old cycles and needs clarity, identity, and purpose realigned.",
    gets: [
      "Spirit-led, one-on-one coaching",
      "Inner-healing practices",
      "A restored sense of identity",
      "Clarity about your God-given purpose",
    ],
  },
  renewal: {
    image: renewal,
    forWho:
      "People who pour into their communities, especially social justice workers of color and anyone carrying a heavy emotional or spiritual load.",
    gets: [
      "A one-week restorative stay in Mazatlán, Mexico",
      "A safe, nurturing space for rest and stillness",
      "Fully or partially subsidized lodging based on need",
      "Time away to return home renewed",
    ],
    note: "Sliding-scale support based on household income. Meals are not included.",
  },
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title={
          <>
            Three paths to <span className="text-ocean">lasting change</span>.
          </>
        }
        intro="Temporary aid helps for a day. We focus on the whole person: your finances, your spirit, and your need for real rest. Start with one path, or walk all three."
        image={mazatlan}
        imageAlt="The colorful Mazatlán sign on the seaside boardwalk"
      >
        <Button href="#financial" size="lg">
          Find your path
        </Button>
        <Button href={`mailto:${links.email}?subject=Which program is right for me?`} variant="outline" size="lg">
          Talk to our team
        </Button>
      </PageHero>

      {/* Quick jump */}
      <nav aria-label="Programs" className="px-5 sm:px-8">
        <ul data-reveal-group className="mx-auto grid max-w-7xl gap-3 sm:grid-cols-3">
          {programs.map((p, i) => (
            <li key={p.id}>
              <a
                href={`#${p.id}`}
                className="flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-line transition hover:ring-ocean/40"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ocean-soft font-semibold text-ocean">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-sm text-muted">{p.pillar}</span>
                  <span className="block font-semibold">{p.title}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl space-y-24 lg:space-y-32">
          {programs.map((p, i) => {
            const d = details[p.id];
            const flip = i % 2 === 1;
            return (
              <section
                key={p.id}
                id={p.id}
                data-reveal-group
                className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20"
              >
                <div className={`relative ${flip ? "lg:order-2" : ""}`}>
                  <Image
                    src={d.image}
                    alt=""
                    placeholder="blur"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="aspect-[4/3] w-full rounded-[2rem] object-cover"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ocean backdrop-blur">
                    {p.pillar}
                  </span>
                </div>
                <div>
                  <Eyebrow>{p.brand}</Eyebrow>
                  <H2>{p.title}</H2>
                  <p className="mt-5 text-lg leading-relaxed text-muted">
                    {p.description}
                  </p>
                  <div className="mt-8 rounded-2xl bg-white p-6 ring-1 ring-line">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
                      Who it&apos;s for
                    </h3>
                    <p className="mt-2">{d.forWho}</p>
                  </div>
                  <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-muted">
                    What you get
                  </h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {d.gets.map((g) => (
                      <li key={g} className="flex gap-3">
                        <Check className="mt-0.5 text-sun" />
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                  {d.note && (
                    <p className="mt-6 text-sm text-muted">{d.note}</p>
                  )}
                  <div className="mt-9">
                    <Button href={p.href} variant="ocean">
                      {p.cta} <span aria-hidden className="ml-2">→</span>
                    </Button>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Beyond the three pillars */}
      <section className="bg-white px-5 py-24 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className="max-w-2xl">
            <Eyebrow>Beyond the pillars</Eyebrow>
            <H2>We also show up in crisis, and in city hall.</H2>
          </div>
          <div data-reveal-group className="mt-12 grid gap-6 md:grid-cols-2">
            <FeatureCard
              image={caresGroup}
              title="Collaborising Cares"
              body="Direct humanitarian aid in Mazatlán: emergency help, basic necessities, medical advocacy, translation, and transit support for immigrants and travelers in distress."
              href="/about#cares"
              cta="See our work"
            />
            <FeatureCard
              image={advocacy}
              title="Advocacy & Empowering Change"
              body="Our advocacy history has helped drive policy change at home, from racial equity and public safety taskforces to regional boards and commissions."
              href="/leadership#advocacy"
              cta="See our advocacy"
            />
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure where to start?"
        body="Tell us where you are. We'll help you find the program that fits your season."
      >
        <Button href={`mailto:${links.email}?subject=I'd like support`} size="lg">
          Connect with our team
        </Button>
        <Button href="/#plan" variant="light" size="lg">
          See how it works
        </Button>
      </CtaBand>
    </>
  );
}

function FeatureCard(props: {
  image: StaticImageData;
  title: string;
  body: string;
  href: string;
  cta: string;
}) {
  return (
    <Link
      href={props.href}
      className="group overflow-hidden rounded-[2rem] bg-cream ring-1 ring-line"
    >
      <div className="aspect-[16/9] overflow-hidden">
        <Image
          src={props.image}
          alt=""
          placeholder="blur"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="size-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-semibold">{props.title}</h3>
        <p className="mt-3 text-muted">{props.body}</p>
        <span className="mt-6 inline-flex items-center gap-2 font-semibold text-ocean">
          {props.cta}
          <span aria-hidden className="transition group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}
