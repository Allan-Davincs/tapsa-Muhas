import Link from 'next/link';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';

const sphereArt = 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/6e8f5228-3a76-453d-a3de-610a8f8cfc09.webp';

const columns = [
  { title: 'Chapter', links: [{ label: 'About TAPSA MUHAS', href: '/about' }, { label: 'Leadership', href: '/about/leadership' }, { label: 'Constitution', href: '/about/constitution' }] },
  { title: 'Explore', links: [{ label: 'Library', href: '/publication/library' }, { label: 'News & Events', href: '/news' }, { label: 'Photo Gallery', href: '/publication/gallery' }, { label: 'Services', href: '/services' }] },
];

export function Footer() {
  return (
    <footer className="relative isolate flex min-h-screen flex-col overflow-hidden border-t border-sky-300/15 bg-[#080a0e] text-neutral-200">
      <div aria-hidden="true" className="footer-orbit-art pointer-events-none absolute -inset-[12%] -z-20 bg-cover bg-right-bottom bg-no-repeat" style={{ backgroundImage: `url("${sphereArt}")` }} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,10,14,0.98)_0%,rgba(8,10,14,0.93)_29%,rgba(8,10,14,0.72)_52%,rgba(8,10,14,0.22)_100%),linear-gradient(0deg,rgba(8,10,14,0.88)_0%,transparent_48%),radial-gradient(ellipse_at_78%_66%,rgba(49,118,228,0.16),transparent_42%)]" />

      <div aria-hidden="true" className="footer-orbit-glow pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto flex w-full max-w-[1596px] flex-1 flex-col px-5 pb-6 pt-14 sm:px-8 sm:pt-16 lg:px-12 lg:pt-12">
        <h2 className="mx-auto max-w-6xl text-center font-display text-[clamp(3rem,7.2vw,6.5rem)] font-semibold leading-[.98] tracking-[-.055em]">
          <span className="block bg-gradient-to-r from-white via-slate-100 to-sky-200 bg-clip-text text-transparent">A community for</span>
          <span className="block bg-gradient-to-r from-slate-400 via-blue-200 to-slate-400 bg-clip-text text-transparent">pharmacy students.</span>
        </h2>

        <div className="mt-[clamp(4rem,10vh,7.5rem)] grid flex-1 items-start gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
              {columns.map((column) => <nav key={column.title} aria-label={`${column.title} links`}>
                <h3 className="mb-4 font-display text-sm font-semibold text-white">{column.title}</h3>
                <ul className="space-y-3 text-sm text-neutral-300/80">
                  {column.links.map((link) => <li key={link.href}><Link href={link.href} className="transition-colors duration-200 hover:text-white focus-visible:text-white motion-reduce:transition-none">{link.label}</Link></li>)}
                </ul>
              </nav>)}
              <section aria-labelledby="footer-contact-title">
                <h3 id="footer-contact-title" className="mb-4 font-display text-sm font-semibold text-white">Contact</h3>
                <ul className="space-y-3 text-sm leading-5 text-neutral-300/80">
                  <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-200" aria-hidden="true" /><span>MUHAS Campus, Upanga,<br />Dar es Salaam, Tanzania</span></li>
                  <li><a href="mailto:tapsamuhas2019@gmail.com" className="flex items-center gap-2 transition-colors hover:text-white"><Mail className="h-4 w-4 shrink-0 text-sky-200" aria-hidden="true" /><span className="break-all">tapsamuhas2019@gmail.com</span></a></li>
                  <li><a href="tel:+255761964341" className="flex items-center gap-2 transition-colors hover:text-white"><Phone className="h-4 w-4 shrink-0 text-sky-200" aria-hidden="true" /><span>+255 761 964 341</span></a></li>
                </ul>
              </section>
            </div>

            <div className="mt-8 flex flex-col items-start gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:gap-5">
              <Link href="/membership" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#101319] shadow-[0_0_28px_rgba(70,139,255,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-sky-100 hover:shadow-[0_0_38px_rgba(70,139,255,0.48)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200 focus-visible:ring-offset-4 focus-visible:ring-offset-[#080a0e] motion-reduce:transform-none motion-reduce:transition-none">
                Join TAPSA <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
              </Link>
              <span className="text-xs text-neutral-400">Start your membership application</span>
            </div>
          </div>

        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-5 text-xs text-neutral-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} TAPSA MUHAS Chapter</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/about/constitution" className="transition-colors hover:text-white">Constitution</Link>
            <Link href="/contact" className="transition-colors hover:text-white">Contact</Link>
            <Link href="/console-x" className="transition-colors hover:text-white">Admin access</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
