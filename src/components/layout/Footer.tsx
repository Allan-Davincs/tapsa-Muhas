'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useHomeMotion } from '../home/HomeMotion';
import { ScrollReveal } from '../home/ScrollReveal';

const sphereArt = 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/6e8f5228-3a76-453d-a3de-610a8f8cfc09.webp';

const columns = [
  { title: 'Chapter', links: [{ label: 'About TAPSA MUHAS', href: '/about' }, { label: 'Leadership', href: '/about/leadership' }, { label: 'Constitution', href: '/about/constitution' }] },
  { title: 'Resources', links: [{ label: 'Library', href: '/publication/library' }, { label: 'News & events', href: '/news' }, { label: 'Photo gallery', href: '/publication/gallery' }, { label: 'Services', href: '/services' }] },
];

const footerLink = 'inline-flex min-h-10 items-center rounded text-sm text-emerald-50/85 hover:text-lime-accent focus-visible:outline-lime-accent';

export function Footer({ showMotionSetting = false }: { showMotionSetting?: boolean }) {
  const { paused, reducedMotion, toggleMotion } = useHomeMotion();

  return (
    <footer data-paused={paused} className="portal-footer relative isolate overflow-hidden bg-forest-950 text-white">
      <div aria-hidden="true" className="footer-orbit-art pointer-events-none absolute -inset-[12%] -z-20 bg-cover bg-right-bottom bg-no-repeat" style={{ backgroundImage: `url("${sphereArt}")` }} />
      <div aria-hidden="true" className="footer-orbit-scrim pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden="true" className="footer-orbit-glow pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto max-w-7xl px-5 pb-5 pt-10 sm:px-8 sm:pt-14 lg:px-10">
        <div className="grid grid-cols-2 gap-x-5 gap-y-6 lg:grid-cols-[1.35fr_.8fr_.8fr_1.1fr] lg:gap-8">
          <ScrollReveal className="col-span-2 min-w-0 lg:col-span-1">
            <Link href="/" className="inline-flex min-h-11 items-center gap-3 rounded-lg focus-visible:outline-lime-accent">
              <Image src="/images/tapsa-day/tapsa-logo.jpeg" width={42} height={42} alt="" className="size-[42px] rounded-full object-cover" />
              <span className="font-display text-lg font-extrabold">TAPSA MUHAS</span>
            </Link>
            <p className="mt-3 max-w-[17rem] text-sm leading-6 text-emerald-50/85">A community for pharmacy students.</p>
            <Link href="/membership" className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-lime-accent px-5 text-sm font-bold text-forest-950 hover:bg-lime-300 focus-visible:outline-white">Join TAPSA</Link>
          </ScrollReveal>

          {columns.map(({ title, links }, index) => (
            <ScrollReveal key={title} className="min-w-0" delay={(index + 1) * 0.04}>
              <nav aria-label={`${title} links`}>
                <h2 className="font-display text-sm font-bold text-white">{title}</h2>
                <ul className="mt-2 space-y-0.5">
                  {links.map(({ href, label }) => <li key={href}><Link href={href} className={footerLink}>{label}</Link></li>)}
                </ul>
              </nav>
            </ScrollReveal>
          ))}

          <ScrollReveal className="col-span-2 min-w-0 lg:col-span-1" delay={0.12}>
            <section aria-labelledby="footer-contact-title">
              <h2 id="footer-contact-title" className="font-display text-sm font-bold text-white">Contact</h2>
              <address className="mt-3 text-sm leading-6 text-emerald-50/85 not-italic">MUHAS Campus, Upanga<br />Dar es Salaam, Tanzania</address>
              <ul className="mt-1">
                <li><a href="mailto:tapsamuhas2019@gmail.com" className={`${footerLink} break-all`}>tapsamuhas2019@gmail.com</a></li>
                <li><a href="tel:+255761964341" className={footerLink}>+255 761 964 341</a></li>
              </ul>
            </section>
          </ScrollReveal>
        </div>

        <div className="footer-utility mt-7 flex flex-col gap-1 pt-3 text-sm text-emerald-100/85 sm:flex-row sm:items-center sm:justify-between sm:gap-5 lg:mt-10">
          <p>© {new Date().getFullYear()} TAPSA MUHAS Chapter</p>
          <div className="flex flex-wrap items-center gap-x-5">
            <Link href="/contact" className={footerLink}>Contact page</Link>
            <Link href="/console-x" className={footerLink}>Admin access</Link>
            {showMotionSetting && !reducedMotion && (
              <button type="button" className={`${footerLink} aria-pressed:font-bold aria-pressed:text-lime-accent`} aria-pressed={paused} onClick={toggleMotion}>
                Reduce motion
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}