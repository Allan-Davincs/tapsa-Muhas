"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AlertCircle, CheckCircle2, Mail, MapPin, MessageSquare, Phone, Send, Star } from 'lucide-react';

const contactSchema = z.object({ name: z.string().min(2, 'Enter your name.'), email: z.string().email('Enter a valid email.'), subject: z.string().min(3, 'Enter a subject.'), message: z.string().min(10, 'Write at least 10 characters.'), website: z.string().optional() });
const feedbackSchema = z.object({ name: z.string().optional(), email: z.string().optional(), subject: z.string().min(3, 'Enter a subject.'), message: z.string().min(10, 'Write at least 10 characters.'), rating: z.number().min(1, 'Choose a rating.'), website: z.string().optional() });
type ContactData = z.infer<typeof contactSchema>;
type FeedbackData = z.infer<typeof feedbackSchema>;

export const ContactPage: React.FC = () => {
  const [tab, setTab] = useState<'contact' | 'feedback'>('contact');
  const [anonymous, setAnonymous] = useState(true);
  const [mapAllowed, setMapAllowed] = useState(false);
  const [toast, setToast] = useState<{ message: string; kind: 'success' | 'error' } | null>(null);
  const contactForm = useForm<ContactData>({ resolver: zodResolver(contactSchema), defaultValues: { name: '', email: '', subject: '', message: '', website: '' } });
  const feedbackForm = useForm<FeedbackData>({ resolver: zodResolver(feedbackSchema), defaultValues: { name: '', email: '', subject: '', message: '', rating: 0, website: '' } });

  const contactSubmit = (data: ContactData) => {
    if (data.website) { setToast({ message: 'The message could not be processed.', kind: 'error' }); return; }
    const body = `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`;
    window.location.href = `mailto:tapsamuhas2019@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
    contactForm.reset();
    setToast({ message: 'Email draft prepared. Review it and press Send in your email app.', kind: 'success' });
  };

  const feedbackSubmit = (data: FeedbackData) => {
    if (data.website) { setToast({ message: 'The feedback could not be processed.', kind: 'error' }); return; }
    if (anonymous) {
      setToast({ message: 'Anonymous feedback is not sent or stored yet because this site has no feedback backend. Please contact TAPSA directly.', kind: 'error' });
      return;
    }
    const body = `Name: ${data.name || '(not provided)'}\nEmail: ${data.email || '(not provided)'}\nRating: ${data.rating}/5\n\n${data.message}`;
    window.location.href = `mailto:tapsamuhas2019@gmail.com?subject=${encodeURIComponent(`Feedback: ${data.subject}`)}&body=${encodeURIComponent(body)}`;
    feedbackForm.reset();
    setToast({ message: 'Email draft prepared. Review it and press Send in your email app.', kind: 'success' });
  };

  return <div className="flex min-h-screen flex-col bg-surface">
    <section className="bg-forest-950 py-14 text-white lg:py-20"><div className="mx-auto max-w-7xl px-6 text-center"><span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider">Get in touch</span><h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">Contact TAPSA MUHAS</h1><p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/85">Reach out with questions, suggestions, or partnership inquiries.</p></div></section>
    <section className="mx-auto grid w-full max-w-7xl flex-1 gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-12 lg:px-10">
      <aside className="space-y-5 lg:col-span-4"><div className="rounded-2xl border border-outline bg-mint/50 p-6"><h2 className="font-display text-xl font-bold text-forest-950">Chapter contact</h2><ul className="mt-5 space-y-4 text-sm text-body-grey"><li className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-emerald-800" /><span>MUHAS Campus, Upanga, Dar es Salaam, Tanzania</span></li><li className="flex gap-3"><Mail className="h-5 w-5 shrink-0 text-emerald-800" /><a className="break-all text-forest-950 underline" href="mailto:tapsamuhas2019@gmail.com">tapsamuhas2019@gmail.com</a></li><li className="flex gap-3"><Phone className="h-5 w-5 shrink-0 text-emerald-800" /><a className="text-forest-950 underline" href="tel:+255761964341">+255 761 964 341</a></li></ul><p className="mt-5 border-t border-outline pt-4 text-xs text-body-grey">Office hours and location details should be confirmed with TAPSA.</p></div>
        <div className="overflow-hidden rounded-2xl border border-outline bg-white"><div className="p-5"><h3 className="font-display font-bold text-forest-950">Campus map</h3>{mapAllowed ? <p className="mt-2 text-xs text-body-grey">The map below is loaded from Google Maps after your request.</p> : <p className="mt-2 text-xs leading-5 text-body-grey">An external Google Maps request will be made only after you choose to load the map.</p>}<button type="button" onClick={() => setMapAllowed(true)} className="mt-3 min-h-11 rounded-lg border border-outline px-4 text-xs font-bold text-forest-950">{mapAllowed ? 'Map loaded' : 'Load map'}</button></div>{mapAllowed && <iframe title="Map showing MUHAS Campus in Upanga, Dar es Salaam" src="https://www.google.com/maps?q=MUHAS%20Upanga%20Dar%20es%20Salaam&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-64 w-full border-0" />}</div>
      </aside>

      <div className="space-y-5 lg:col-span-8"><div role="tablist" aria-label="Contact forms" className="flex flex-wrap gap-2 rounded-xl border border-outline bg-mint/50 p-1.5"><button role="tab" aria-selected={tab === 'contact'} type="button" onClick={() => setTab('contact')} className={`min-h-11 rounded-lg px-4 text-xs font-bold ${tab === 'contact' ? 'bg-forest-950 text-white' : 'text-body-grey'}`}>General inquiry</button><button role="tab" aria-selected={tab === 'feedback'} type="button" onClick={() => setTab('feedback')} className={`min-h-11 rounded-lg px-4 text-xs font-bold ${tab === 'feedback' ? 'bg-forest-950 text-white' : 'text-body-grey'}`}>Feedback</button></div>

        {tab === 'contact' ? <form noValidate onSubmit={contactForm.handleSubmit(contactSubmit)} className="flex flex-col gap-5 rounded-2xl border border-outline bg-white p-6 sm:p-8"><div className="flex items-center gap-3 border-b border-outline pb-4"><Mail className="h-6 w-6 text-emerald-800" /><div><h2 className="font-display text-lg font-bold text-forest-950">Send a message</h2><p className="text-xs text-body-grey">This opens a draft in your email app; the website does not send or store it.</p></div></div><input aria-hidden="true" tabIndex={-1} autoComplete="off" className="pointer-events-none absolute -left-[10000px] h-px w-px" {...contactForm.register('website')} />
          <div className="grid gap-4 sm:grid-cols-2"><FormField label="Your name" error={contactForm.formState.errors.name?.message}><input autoComplete="name" {...contactForm.register('name')} className="form-input" /></FormField><FormField label="Email address" error={contactForm.formState.errors.email?.message}><input type="email" autoComplete="email" {...contactForm.register('email')} className="form-input" /></FormField></div><FormField label="Subject" error={contactForm.formState.errors.subject?.message}><input {...contactForm.register('subject')} className="form-input" /></FormField><FormField label="Message" error={contactForm.formState.errors.message?.message}><textarea rows={5} {...contactForm.register('message')} className="form-input resize-y" /></FormField><div className="flex justify-end border-t border-outline pt-4"><button className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest-950 px-5 text-sm font-bold text-white"><Send className="h-4 w-4" />Prepare email</button></div>
        </form> : <form noValidate onSubmit={feedbackForm.handleSubmit(feedbackSubmit)} className="flex flex-col gap-5 rounded-2xl border border-outline bg-white p-6 sm:p-8"><div className="flex items-center gap-3 border-b border-outline pb-4"><MessageSquare className="h-6 w-6 text-emerald-800" /><div><h2 className="font-display text-lg font-bold text-forest-950">Student feedback</h2><p className="text-xs text-body-grey">Anonymous feedback cannot be submitted until a private backend is configured.</p></div></div><input aria-hidden="true" tabIndex={-1} autoComplete="off" className="pointer-events-none absolute -left-[10000px] h-px w-px" {...feedbackForm.register('website')} />
          <label className="flex min-h-11 items-center gap-3 text-sm font-semibold text-forest-950"><input type="checkbox" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)} className="h-4 w-4 accent-emerald-800" />Submit anonymously</label>{!anonymous && <div className="grid gap-4 sm:grid-cols-2"><FormField label="Name (optional)" error={feedbackForm.formState.errors.name?.message}><input {...feedbackForm.register('name')} className="form-input" /></FormField><FormField label="Email (optional)" error={feedbackForm.formState.errors.email?.message}><input type="email" {...feedbackForm.register('email')} className="form-input" /></FormField></div>}
          <fieldset><legend className="text-xs font-bold text-forest-950">Rating</legend><div className="mt-2 flex gap-1">{[1,2,3,4,5].map((rating) => <label key={rating} className="relative grid min-h-11 min-w-11 cursor-pointer place-items-center rounded-lg hover:bg-mint focus-within:ring-2 focus-within:ring-emerald-700"><input type="radio" value={rating} aria-label={`${rating} ${rating === 1 ? 'star' : 'stars'}`} className="peer sr-only" {...feedbackForm.register('rating', { valueAsNumber: true })} /><Star aria-hidden="true" className={`pointer-events-none absolute h-6 w-6 ${Number(feedbackForm.watch('rating')) >= rating ? 'fill-gold-accent text-amber-600' : 'text-body-grey'} peer-focus-visible:rounded peer-focus-visible:outline peer-focus-visible:outline-2`} /><span className="sr-only">{rating} {rating === 1 ? 'star' : 'stars'}</span></label>)}</div>{feedbackForm.formState.errors.rating?.message && <p role="alert" className="mt-1 text-xs text-error">{feedbackForm.formState.errors.rating.message}</p>}</fieldset>
          <FormField label="Subject" error={feedbackForm.formState.errors.subject?.message}><input {...feedbackForm.register('subject')} className="form-input" /></FormField><FormField label="Feedback" error={feedbackForm.formState.errors.message?.message}><textarea rows={5} {...feedbackForm.register('message')} className="form-input resize-y" /></FormField><p className="text-xs leading-5 text-body-grey">When not anonymous, submit prepares an email draft for your review. Anonymous submissions are not transmitted or saved by this demo.</p><div className="flex justify-end border-t border-outline pt-4"><button className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest-950 px-5 text-sm font-bold text-white"><Send className="h-4 w-4" />{anonymous ? 'Check feedback setup' : 'Prepare feedback email'}</button></div>
        </form>}
      </div>
    </section>
    {toast && <div role={toast.kind === 'error' ? 'alert' : 'status'} className={`fixed bottom-5 left-1/2 z-50 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 rounded-xl px-5 py-4 text-sm font-semibold shadow-xl ${toast.kind === 'error' ? 'bg-error text-white' : 'bg-forest-950 text-white'}`}>{toast.kind === 'error' ? <AlertCircle className="h-5 w-5 shrink-0" /> : <CheckCircle2 className="h-5 w-5 shrink-0" />}{toast.message}<button type="button" onClick={() => setToast(null)} className="ml-2 min-h-8 px-2" aria-label="Dismiss notification">×</button></div>}
  </div>;
};

function FormField({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className="flex flex-col gap-1.5 text-xs font-bold text-forest-950">{label}{children}{error && <span role="alert" className="font-medium text-error">{error}</span>}</label>;
}
