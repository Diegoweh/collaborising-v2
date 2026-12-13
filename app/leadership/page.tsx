import type { Metadata } from "next";
import Image from "next/image";

import leadership from "@/public/images/leadership.jpg";
import lea from "@/public/images/lea.jpg";
import ramon from "@/public/images/ramon.jpg";
import { links } from "../content";
import { Button, Check, CtaBand, Eyebrow, H2, PageHero } from "../components/ui";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Meet Collaborising co-leaders Lea Murray Quintana, MPH, MA, and Ramon Quintana, USMC veteran, and the advocacy work behind our mission.",
};

const leaders = [
  {
    name: "Lea Murray Quintana",
    credentials: "MPH, MA",
    role: "Co-Leader & Founder",
    focus: "Prophetic healing coach",
    photo: lea,
    summary:
      "After a personal turning point through deliverance and inner healing, Lea now coaches people to break cycles of emotional and spiritual bondage, blending academics, justice work, and Spirit-led discernment.",
    facts: [
      "Years of social justice advocacy serving unhoused communities and challenging the systems that harmed them",
      "Served on multiple city boards and commissions on racial equity, community health, and restorative justice",
      "MA in African Diaspora Studies, Florida International University",
      "MPH in Nutrition, UC Berkeley",
    ],
  },
  {
    name: "Ramon Quintana",
    credentials: "Disabled Veteran, USMC",
    role: "Co-Leader",
    focus: "Advocate & travel strategist",
    photo: ramon,
    summary:
      "A U.S. Marine Corps veteran, Ramon teaches individuals, families, and business owners how to use credit card points to travel, after a twenty-year career in real estate.",
    facts: [
      "Spent years serving unhoused communities in the Bay Area alongside Lea",
      "Advocacy focused on housing, justice, and access to travel",
      'Created "Travel Smarter: The Business Owner’s Guide to Free Travel" with lessons and weekly 1:1 coaching',
      "Has traveled on points with Lea, from African safaris to Paris",
    ],
  },
];

const advocacy = [
  {
    date: "2025",
    title: "San Francisco Bay Restoration Authority",
    body: "Appointed to the Advisory Committee for a four-year term, advising on Bay restoration funding and equity.",
  },
  {
    date: "2025",
    title: "Racial Equity Inventory Working Group",
    body: "Community partner member assessing the California Air Resources Board's climate and air policies. Two-year term.",
  },
  {
    date: "Dec 2023",
    title: "Emerge California",
    body: "Accepted into the long-term candidate training program for Democratic women.",
  },
  {
    date: "Nov 2023",
    title: "Build the Bench",
    body: "Completed the East Bay Leadership Council's nonpartisan candidate training program.",
  },
  {
    date: "Jun 2023",
    title: "Boards Commissions Leadership Institute",
    body: "Completed BCLI, which connects emerging leaders to commissions to advance community-led solutions.",
  },
  {
    date: "Mar 2023",
    title: "BUSD Reparations Taskforce",
    body: "Appointed by the Berkeley Unified superintendent to explore reparations for students whose ancestors were enslaved in the U.S.",
  },
  {
    date: "Feb 2023",
    title: "Reimagine Public Safety Taskforce",
    body: "Appointed by the Mayor of Richmond to help shape the city's approach to public safety.",
  },
];

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title={
          <>
            Led by people who&apos;ve <span className="text-ocean">walked the road</span>.
          </>
        }
        intro="Lea and Ramon have spent years serving unhoused neighbors in the Bay Area. Today they lead Collaborising together, bringing faith, finance, and advocacy to everyone they walk with."
        image={leadership}
        imageAlt="Co-leaders Lea Murray Quintana and Ramon Quintana"
      >
        <Button href={`mailto:${links.email}`} size="lg">
          Get in touch
        </Button>
        <Button href="#advocacy" variant="outline" size="lg">
          Our advocacy
        </Button>
      </PageHero>

      <section className="bg-white px-5 py-24 sm:px-8 lg:py-28">
        <div data-reveal-group className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          {leaders.map((l) => (
            <article key={l.name} className="flex flex-col rounded-[2rem] bg-cream p-8 ring-1 ring-line sm:p-10">
              <div className="flex items-center gap-5">
                <Image
                  src={l.photo}
                  alt={`Portrait of ${l.name}`}
                  placeholder="blur"
                  sizes="112px"
                  className={`size-28 shrink-0 rounded-full object-cover ring-4 ring-white`}
                />
                <div>
                  <p className="text-sm font-semibold text-sun-dark">{l.role}</p>
                  <h2 className="text-2xl font-semibold tracking-tight">{l.name}</h2>
                  <p className="text-sm text-muted">{l.credentials} · {l.focus}</p>
                </div>
              </div>
              <p className="mt-8 text-lg leading-relaxed text-ink/85">{l.summary}</p>
              <ul className="mt-8 space-y-3">
                {l.facts.map((f) => (
                  <li key={f} className="flex gap-3 text-muted">
                    <Check className="mt-0.5 text-ocean" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="advocacy" className="px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>Empowering change</Eyebrow>
            <H2>Advocacy that shapes policy.</H2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Our history of advocacy has driven positive change in our
              communities and opened doors for Lea to help shape policy at the
              city, school district, and regional level.
            </p>
            <figure className="mt-10 border-l-4 border-sun pl-6">
              <blockquote className="text-xl font-medium leading-snug">
                &ldquo;What we don&apos;t see, we assume can&apos;t be.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-sm text-muted">Octavia E. Butler</figcaption>
            </figure>
          </div>

          <ol data-reveal-group className="relative space-y-4 before:absolute before:bottom-6 before:left-[7px] before:top-6 before:w-px before:bg-line">
            {advocacy.map((a) => (
              <li key={a.title} className="relative pl-10">
                <span className="absolute left-0 top-7 size-[15px] rounded-full border-4 border-cream bg-sun" aria-hidden />
                <div className="rounded-2xl bg-white p-6 ring-1 ring-line">
                  <p className="text-sm font-semibold text-ocean">{a.date}</p>
                  <h3 className="mt-1 text-lg font-semibold">{a.title}</h3>
                  <p className="mt-2 text-muted">{a.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Work with Lea and Ramon."
        body="Join a program, or partner with Collaborising to help more families rise."
      >
        <Button href="/programs" size="lg">
          Explore programs
        </Button>
        <Button href={`mailto:${links.email}?subject=Partnership`} variant="light" size="lg">
          Partner with us
        </Button>
      </CtaBand>
    </>
  );
}
