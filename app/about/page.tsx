import type { Metadata } from "next";
import type React from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

import caresGroup from "@/public/images/cares-4.jpg";
import caresStation from "@/public/images/cares-1.jpg";
import caresRest from "@/public/images/cares-3.jpg";
import senegal from "@/public/images/cares-senegal.jpg";
import honduras from "@/public/images/cares-honduras.jpg";
import natashaA from "@/public/images/natasha-2.jpg";
import natashaB from "@/public/images/natasha-3.jpg";
import sun from "@/public/images/sun.png";

import { links } from "../content";
import { Button, Check, CtaBand, Eyebrow, H2, PageHero } from "../components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "Collaborising began as outreach to unhoused neighbors in Richmond, CA, and has grown into a holistic movement for spiritual, financial, and emotional rising, with humanitarian work in Mazatlán, Mexico.",
};

const services = [
  {
    title: "Emergency medical care & crisis relief",
    body: "When someone collapses from exhaustion or faces a medical emergency, we provide immediate shelter, transport, and advocacy, including trips to Cruz Roja Mexicana.",
  },
  {
    title: "Essential supplies for the journey",
    body: "We buy and hand out clothing, blankets, socks, and protective gear for people on the move.",
  },
  {
    title: "Translation & transit advocacy",
    body: "A fluent Spanish speaker on our team interprets so people can understand their options and speak for themselves.",
  },
  {
    title: "Safe transit & travel support",
    body: "At bus and ferry stations we help people read schedules, buy tickets, and decide their next step, whether that's elsewhere in Mexico or home.",
  },
];

const funds = [
  "Emergency transport",
  "Medical advocacy",
  "Food & clothing",
  "Shelter",
  "Translation",
  "Transit help",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            A movement for{" "}
            <span className="text-ocean">spiritual, financial, and emotional</span>{" "}
            rising.
          </>
        }
        intro="Our mission is to empower people to rise in collaboration, through spiritual alignment, financial empowerment, and restorative spaces that heal, equip, and mobilize purpose-driven lives."
        image={caresGroup}
        imageAlt="Collaborising team members taking a smiling group selfie with young men they support in Mazatlán"
      >
        <Button href="/programs" size="lg">
          Explore programs
        </Button>
        <Button href={links.donate} variant="outline" size="lg">
          Donate
        </Button>
      </PageHero>

      {/* Origin */}
      <section className="bg-white px-5 py-24 sm:px-8 lg:py-28">
        <div data-reveal-group className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <H2>Collaborate + rising.</H2>
            <Image src={sun} alt="" className="mt-10 w-40" />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Collaborising began as outreach to our unhoused neighbors in
              Richmond, California: case management, encampment support, and
              advocacy for housing and dignity.
            </p>
            <p>
              Walking alongside people in crisis taught us that lasting change
              takes more than a quick fix. So the work grew into a broader
              mission: restorative spaces for anyone who is ready to live free
              and walk in purpose.
            </p>
            <p className="text-ink">
              Today we serve through three pillars (financial education,
              spiritual alignment, and restorative renewal) and through direct
              humanitarian care in Mazatlán, Mexico.
            </p>
          </div>
        </div>
      </section>

      {/* Mazatlán / Collaborising Cares */}
      <section id="cares" className="bg-ink px-5 py-24 text-white sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div data-reveal-group className="grid gap-10 lg:grid-cols-2 lg:items-end">
            <div>
              <Eyebrow tone="peach">Our Mazatlán work</Eyebrow>
              <H2>Human dignity knows no borders.</H2>
            </div>
            <p className="text-lg leading-relaxed text-white/70">
              <span className="font-semibold text-white">Collaborising Cares</span>{" "}
              is our direct-action humanitarian initiative. Rooted in Richmond,
              our team now spends much of its time in Mazatlán, Sinaloa,
              responding to urgent needs and connecting African immigrants,
              travelers in distress, and other vulnerable people to resources
              and pathways to safety.
            </p>
          </div>

          <div data-reveal-group className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <div key={s.title} className="rounded-3xl bg-white/[0.05] p-7 ring-1 ring-white/10">
                <span className="text-sm font-semibold text-peach">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold leading-snug">{s.title}</h3>
                <p className="mt-3 text-white/65">{s.body}</p>
              </div>
            ))}
          </div>

          {/* Gallery */}
          {/* Justified rows: each photo's width follows its aspect ratio, so nothing is cropped */}
          <div className="mt-16 space-y-4">
            <div data-reveal-group className="flex flex-col gap-4 md:flex-row">
              <Photo src={caresStation} alt="Immigrants resting with their belongings at a bus station in Mazatlán" />
              <Photo src={senegal} alt="A young man from Senegal resting on a curb with his bags" caption="Immigrants from Senegal moving through Mexico" />
            </div>
            <div data-reveal-group className="flex flex-col gap-4 md:flex-row">
              <Photo src={caresRest} alt="A young man giving a thumbs up while resting indoors" />
              <Photo src={honduras} alt="A Honduran immigrant family holding gifts" caption="A Honduran immigrant family" />
            </div>
          </div>
          <p className="mt-6 text-center">
            <span className="text-white/60">One person, one family, one crisis at a time.</span>
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="px-5 py-24 sm:px-8 lg:py-32">
        <div data-reveal-group className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div className="grid grid-cols-2 gap-4">
            <Image src={natashaA} alt="NaTasha with a member of the Collaborising team" placeholder="blur" sizes="(min-width: 1024px) 22vw, 50vw" className="h-auto w-full rounded-3xl" />
            <Image src={natashaB} alt="NaTasha smiling during her recovery" placeholder="blur" sizes="(min-width: 1024px) 22vw, 50vw" className="mt-12 h-auto w-full rounded-3xl" />
          </div>
          <div>
            <Eyebrow>Rapid response repatriation</Eyebrow>
            <H2>Helping NaTasha get home safely.</H2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              NaTasha was far from home when a medical emergency left her with
              no clear way forward. We shared her story, and our community
              responded fast.
            </p>
            <ul className="mt-8 space-y-3 text-lg">
              {[
                "Went with her to medical appointments and paid her doctor visits in full",
                "Bought her flight home",
                "Gave her cash for food and local transport",
                "Drove her to the airport and stayed until she boarded",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-1 text-sun" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 rounded-2xl bg-ocean-soft p-5 font-medium text-ocean">
              NaTasha made it home safely to her family in the United States.
            </p>
          </div>
        </div>
      </section>

      {/* Transparency */}
      <section className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div data-reveal className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Eyebrow>Transparency</Eyebrow>
              <H2>What we are, and what we are not.</H2>
              <p className="mt-5 text-lg text-muted">
                We&apos;re clear about our boundaries to protect our mission and
                operate with legal integrity.
              </p>
            </div>
            <div data-reveal-group className="grid gap-4">
              <Fact ok title="A registered U.S. 501(c)(3) nonprofit." body="EIN 81-5346642." />
              <Fact ok title="Humanitarian aid, translation, legal transit support, and emergency medical advocacy." body="We meet people where they are with practical help." />
              <Fact title="Not an immigrant smuggling operation." body="We do not transport anyone across borders illegally." />
            </div>
          </div>
          <div data-reveal className="mt-14 grid items-center gap-6 rounded-[2rem] bg-cream p-8 ring-1 ring-line sm:p-10 lg:grid-cols-[1fr_auto]">
            <div>
              <h3 className="text-xl font-semibold">Your gift turns compassion into action.</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {funds.map((f) => (
                  <li key={f} className="rounded-full bg-white px-4 py-1.5 text-sm font-medium ring-1 ring-line">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <Button href={links.donate} size="lg">
              Donate to Collaborising Cares
            </Button>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready to rise with us?"
        body={
          <>
            Get support for yourself, or help someone else take their next step.{" "}
            <Link href="/leadership" className="underline underline-offset-4">
              Meet the people behind the work.
            </Link>
          </>
        }
      >
        <Button href="/#get-support" size="lg">
          Get Support
        </Button>
        <Button href="/#help" variant="light" size="lg">
          Ways to help
        </Button>
      </CtaBand>
    </>
  );
}

function Photo(props: { src: StaticImageData; alt: string; caption?: string }) {
  const ratio = props.src.width / props.src.height;
  return (
    // flex-grow = aspect ratio → photos in a row share one height, uncropped
    <figure
      className="relative overflow-hidden rounded-3xl md:min-w-0 md:[flex:var(--ratio)_1_0%]"
      style={{ "--ratio": ratio } as React.CSSProperties}
    >
      <Image
        src={props.src}
        alt={props.alt}
        placeholder="blur"
        sizes="(min-width: 768px) 60vw, 100vw"
        className="h-auto w-full"
      />
      {props.caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10 text-sm text-white">
          {props.caption}
        </figcaption>
      )}
    </figure>
  );
}

function Fact({ ok, title, body }: { ok?: boolean; title: string; body: string }) {
  return (
    <div className="flex gap-5 rounded-2xl bg-cream p-6 ring-1 ring-line">
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-full ${ok ? "bg-ocean text-white" : "bg-ink/10 text-ink"}`}
        aria-hidden
      >
        {ok ? <Check /> : "✕"}
      </span>
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-1 text-muted">{body}</p>
      </div>
    </div>
  );
}
