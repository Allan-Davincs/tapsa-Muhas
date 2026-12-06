import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen } from 'lucide-react';
import { sampleResources } from '../data/mockData';
import { HeroSlideshow } from '../components/home/HeroSlideshow';
import { ScrollReveal } from '../components/home/ScrollReveal';
import { BackToTop } from '../components/home/BackToTop';

const services = [
  {
    title: 'Stationery & Printing',
    description: 'Information about student stationery and printing services.',
    image: '/images/portal/stationery.jpeg',
    alt: 'TAPSA MUHAS Stationery promotional artwork',
    position: '50% 12%',
  },
  {
    title: 'Academic Mentorship',
    description: 'Learn about peer mentorship opportunities.',
    image: '/images/portal/students-activity.webp',
    alt: 'Students taking part in a TAPSA outreach activity',
    position: '50% 52%',
  },
  {
    title: 'Clinical Placement & Career Guidance',
    description: 'Explore placement and career guidance information listed by the chapter.',
    image: '/images/tapsa-day/tapsa-pharmacy-in-a-room.webp',
    alt: 'Pharmacy students in white coats gathered in a lecture room',
    position: '50% 64%',
  },
];

function SectionTitle({ eyebrow, title, detail }: { eyebrow: string; title: string; detail?: string }) {
  return <div className="mb-8 max-w-2xl">
    <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">{eyebrow}</p>
    <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-forest-950 sm:text-4xl">{title}</h2>
    {detail && <p className="mt-3 leading-7 text-body-grey">{detail}</p>}
  </div>;
}

export const HomePage: React.FC = () => {
  const libraryResources = sampleResources.filter((resource) => Boolean(resource.fileUrl));

  return (
    <div className="flex min-h-screen flex-col">
      <HeroSlideshow />

      <div id="home-content" className="flex flex-col">
        <section className="border-y border-outline bg-mint/45 py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-10">
            <ScrollReveal className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Who we are</p>
              <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight text-forest-950 sm:text-4xl">A pharmacy student chapter at MUHAS</h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-body-grey">TAPSA MUHAS is the Muhimbili University of Health and Allied Sciences chapter of the Tanzania Pharmaceutical Students’ Association. This portal brings together chapter information, learning resources, news, and ways to participate.</p>
            </ScrollReveal>
            <ScrollReveal className="lg:col-span-4">
              <Link href="/about" className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-emerald-800 px-5 py-3 font-bold text-forest-950 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                About the chapter <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </ScrollReveal>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <ScrollReveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionTitle eyebrow="Chapter bulletin" title="News & updates" detail="Official updates will appear here when published." />
                <Link href="/news" className="mb-8 inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline">All news <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
              <div className="rounded-xl border border-outline bg-mint/35 p-6 text-sm text-body-grey">No updates have been published yet.</div>
            </ScrollReveal>
          </div>
        </section>

        <section className="border-y border-outline bg-mint/45 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <ScrollReveal>
              <SectionTitle eyebrow="Chapter calendar" title="Upcoming events" detail="Confirmed event details will be posted here." />
              <div className="rounded-xl border border-outline bg-white p-6 text-body-grey">No upcoming events have been published.</div>
              <Link href="/news" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline">Check news and announcements <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </ScrollReveal>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <ScrollReveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionTitle eyebrow="Study resources" title="Library" detail="Browse the verified documents currently available." />
                <Link href="/publication/library" className="mb-8 inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline">Browse library <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {libraryResources.map((resource) => (
                  <Link key={resource.id} href={`/publication/library/${resource.id}`} className="group flex min-h-48 flex-col rounded-xl border border-outline bg-white p-5 transition-colors hover:border-emerald-500 hover:bg-mint/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <BookOpen className="h-5 w-5 text-emerald-800" aria-hidden="true" />
                    </div>
                    <span className="font-display font-bold leading-snug text-forest-950">{resource.title}</span>
                    <span className="mt-auto pt-4 text-xs text-body-grey">{resource.category} · {resource.yearOfStudy}</span>
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <ScrollReveal>
              <SectionTitle eyebrow="Student support" title="Services and participation" detail="Learn about the services listed by the chapter and find the right contact route." />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {services.map(({ title, description, image, alt, position }) => (
                  <article key={title} className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-outline bg-white shadow-sm">
                    <div className="relative aspect-[8/5] overflow-hidden bg-mint">
                      <Image
                        src={image}
                        alt={alt}
                        fill
                        sizes="(min-width: 1280px) 384px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
                        style={{ objectPosition: position }}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="font-display text-lg font-bold leading-snug text-forest-950">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-body-grey">{description}</p>
                      <div className="mt-auto pt-3">
                        <Link href="/services" aria-label={`Service details: ${title}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-emerald-800 hover:underline">
                          Service details <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="border-y border-outline bg-mint/45 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <ScrollReveal>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <SectionTitle eyebrow="TAPSA MUHAS" title="Leadership" detail="Current committee details will be posted here once confirmed." />
                <Link href="/about/leadership" className="mb-8 inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline">Full directory <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
              <div className="rounded-xl border border-outline bg-white p-6 text-sm text-body-grey">Committee roster is being updated.</div>
            </ScrollReveal>
          </div>
        </section>

      </div>
      <BackToTop />
    </div>
  );
};
