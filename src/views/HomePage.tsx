import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BookOpen, BriefcaseBusiness, CalendarDays, FileText, HeartHandshake, Mail, Users } from 'lucide-react';
import { sampleEvents, sampleLeaders, sampleNews, sampleResources } from '../data/mockData';
import { tapsaDayPhotos } from '../data/tapsaDayPhotos';
import { HeroSlideshow } from '../components/home/HeroSlideshow';
import { AnnouncementTicker } from '../components/home/AnnouncementTicker';
import { ScrollReveal } from '../components/home/ScrollReveal';
import { BackToTop } from '../components/home/BackToTop';

const quickLinks = [
  { title: 'Library', description: 'Study materials and resources', href: '/publication/library', Icon: BookOpen },
  { title: 'Events', description: 'News and chapter updates', href: '/news', Icon: CalendarDays },
  { title: 'Constitution', description: 'Chapter governing document', href: '/about/constitution', Icon: FileText },
  { title: 'Contact', description: 'Get in touch with TAPSA MUHAS', href: '/contact', Icon: Mail },
  { title: 'Join TAPSA', description: 'Membership information', href: '/membership', Icon: Users },
];

const services = [
  { title: 'Stationery & Printing', description: 'Information about student stationery and printing services.', Icon: BriefcaseBusiness },
  { title: 'Academic Mentorship', description: 'Learn about peer mentorship opportunities.', Icon: HeartHandshake },
  { title: 'Clinical Placement & Career Guidance', description: 'Explore placement and career guidance information listed by the chapter.', Icon: Users },
];

function SectionTitle({ eyebrow, title, detail }: { eyebrow: string; title: string; detail?: string }) {
  return <div className="mb-8 max-w-2xl">
    <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">{eyebrow}</p>
    <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-forest-950 sm:text-4xl">{title}</h2>
    {detail && <p className="mt-3 leading-7 text-body-grey">{detail}</p>}
  </div>;
}

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('');
}

export const HomePage: React.FC = () => {
  const upcomingEvents = sampleEvents.filter((event) => {
    const date = new Date(event.date);
    return !Number.isNaN(date.getTime()) && date >= new Date(new Date().setHours(0, 0, 0, 0));
  }).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col">
      <HeroSlideshow />
      <AnnouncementTicker items={sampleNews} />

      <div id="home-content" className="flex flex-col">
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <ScrollReveal>
              <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Explore TAPSA MUHAS</p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-forest-950 sm:text-3xl">Quick links</h2>
                </div>
                <p className="text-sm text-body-grey">Go straight to what you need.</p>
              </div>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
                {quickLinks.map(({ title, description, href, Icon }, index) => (
                  <Link key={title} href={href} className={`group flex min-h-36 flex-col justify-between rounded-xl border border-outline bg-mint/45 p-4 transition-colors hover:border-emerald-500 hover:bg-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${index === 0 ? 'md:col-span-2' : index === 4 ? 'col-span-2 md:col-span-1' : 'md:col-span-1'}`}>
                    <Icon className="h-6 w-6 text-emerald-800" aria-hidden="true" />
                    <span>
                      <span className="block font-display font-bold text-forest-950">{title}</span>
                      <span className="mt-1 block text-xs leading-5 text-body-grey">{description}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 self-end text-emerald-800 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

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
                <SectionTitle eyebrow="From the sample dataset" title="Latest news" detail="These sample stories are for layout preview and are not a current official bulletin." />
                <Link href="/news" className="mb-8 inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline">All news <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {sampleNews.slice(0, 3).map((item) => (
                  <article key={item.id} className="flex h-full flex-col rounded-xl border border-outline bg-white p-5">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-forest-950">{item.category}</span>
                      <span className="text-xs font-semibold text-body-grey">Sample</span>
                    </div>
                    <h3 className="font-display text-lg font-bold leading-snug text-forest-950">{item.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-body-grey">{item.excerpt}</p>
                    <Link href={`/news/${item.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline">Read sample story <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                  </article>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="border-y border-outline bg-mint/45 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <ScrollReveal>
              <SectionTitle eyebrow="Chapter calendar" title="Upcoming events" detail="Only published future dates should appear here. The available sample event dates have passed." />
              {upcomingEvents.length ? <div className="grid gap-5 md:grid-cols-3">
                {upcomingEvents.map((event) => <article key={event.id} className="rounded-xl border border-outline bg-white p-5">
                  <p className="text-sm font-bold text-emerald-800">{event.date} · {event.time}</p>
                  <h3 className="mt-2 font-display text-lg font-bold text-forest-950">{event.title}</h3>
                  <p className="mt-2 text-sm text-body-grey">{event.location}</p>
                </article>)}
              </div> : <div className="rounded-xl border border-outline bg-white p-6 text-body-grey">No upcoming events have been published.</div>}
              <Link href="/news" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline">Check news and announcements <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            </ScrollReveal>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <ScrollReveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionTitle eyebrow="Sample materials" title="New in the library" detail="The repository currently displays sample records; downloadable files are not connected yet." />
                <Link href="/publication/library" className="mb-8 inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline">Browse library <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {sampleResources.slice(0, 4).map((resource) => (
                  <Link key={resource.id} href={`/publication/library/${resource.id}`} className="group flex min-h-48 flex-col rounded-xl border border-outline bg-white p-5 transition-colors hover:border-emerald-500 hover:bg-mint/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <BookOpen className="h-5 w-5 text-emerald-800" aria-hidden="true" />
                      <span className="rounded-full bg-mint px-2.5 py-1 text-[11px] font-bold text-forest-950">Sample material</span>
                    </div>
                    <span className="font-display font-bold leading-snug text-forest-950">{resource.title}</span>
                    <span className="mt-auto pt-4 text-xs text-body-grey">{resource.category} · {resource.yearOfStudy}</span>
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="border-y border-outline bg-mint/45 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <ScrollReveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionTitle eyebrow="From the supplied photo archive" title="TAPSA Day gallery" detail="Five supplied photos are used in the hero. These highlights link to the gallery archive." />
                <Link href="/publication/gallery" className="mb-8 inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline">Open gallery <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {tapsaDayPhotos.slice(0, 4).map((photo, index) => (
                  <Link key={photo.src} href="/publication/gallery" className={`group relative block overflow-hidden rounded-xl border border-outline bg-forest-900 ${index === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'}`}>
                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 50vw, 25vw" loading="lazy" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" style={{ objectPosition: photo.position }} />
                    <span className="absolute bottom-3 left-3 rounded-full bg-forest-950/90 px-3 py-1.5 text-xs font-semibold text-white">TAPSA Day photo {index + 1}</span>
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
              <div className="grid gap-5 md:grid-cols-3">
                {services.map(({ title, description, Icon }) => <article key={title} className="rounded-xl border border-outline bg-white p-6">
                  <Icon className="h-7 w-7 text-emerald-800" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-lg font-bold text-forest-950">{title}</h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-body-grey">{description}</p>
                  <Link href="/services" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline">Service details <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                </article>)}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="border-y border-outline bg-mint/45 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <ScrollReveal>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <SectionTitle eyebrow="Sample roster" title="Leadership preview" detail="Names and roles below come from sample data and need confirmation before publication." />
                <Link href="/about/leadership" className="mb-8 inline-flex min-h-11 items-center gap-2 font-semibold text-link-blue hover:underline">Full directory <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {sampleLeaders.slice(0, 5).map((leader) => <article key={leader.id} className="flex flex-col items-center rounded-xl border border-outline bg-white p-5 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-outline bg-mint font-display text-lg font-bold text-forest-950" aria-hidden="true">{initials(leader.name)}</div>
                  <h3 className="mt-4 font-display text-sm font-bold text-forest-950">{leader.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-emerald-800">{leader.role}</p>
                  <p className="mt-1 text-xs text-body-grey">Sample record</p>
                </article>)}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="relative isolate overflow-hidden bg-gradient-to-br from-forest-950 via-forest-900 to-emerald-800 py-16 text-white sm:py-20">
          <svg className="absolute inset-0 -z-10 h-full w-full opacity-20" viewBox="0 0 640 320" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <pattern id="molecule-pattern" width="96" height="84" patternUnits="userSpaceOnUse">
              <path d="M12 42 36 20l24 22 24-22M36 20v44m24-22 24 22" fill="none" stroke="white" strokeWidth="1.5" />
              <circle cx="12" cy="42" r="5" fill="none" stroke="white" strokeWidth="1.5" />
              <circle cx="36" cy="20" r="5" fill="none" stroke="white" strokeWidth="1.5" />
              <circle cx="36" cy="64" r="5" fill="none" stroke="white" strokeWidth="1.5" />
              <circle cx="60" cy="42" r="5" fill="none" stroke="white" strokeWidth="1.5" />
              <circle cx="84" cy="20" r="5" fill="none" stroke="white" strokeWidth="1.5" />
              <circle cx="84" cy="64" r="5" fill="none" stroke="white" strokeWidth="1.5" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#molecule-pattern)" />
          </svg>
          <ScrollReveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 px-5 sm:px-8 md:flex-row md:items-center lg:px-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-lime-accent">Membership</p>
              <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Connect with TAPSA MUHAS</h2>
              <p className="mt-3 max-w-2xl leading-7 text-white/85">Review the membership information and contact the chapter if you need help.</p>
            </div>
            <Link href="/membership" className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 font-bold text-forest-950 transition-colors hover:bg-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950">Membership details <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </ScrollReveal>
        </section>
      </div>
      <BackToTop />
    </div>
  );
};
