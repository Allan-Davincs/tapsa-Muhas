"use client";

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, CheckCircle2, Copy, ArrowRight, UserPlus } from 'lucide-react';
import { DotMatrixBackground } from '../components/membership/DotMatrixBackground';

const DRAFT_KEY = 'tapsa-membership-draft-v1';
const REGISTRATIONS_KEY = 'tapsa-membership-reg-numbers-v1';
const membershipSchema = z.object({
  fullName: z.string().trim().min(3, 'Enter at least 3 characters.'),
  regNumber: z.string().trim().min(5, 'Enter a valid MUHAS registration number.'),
  email: z.string().email('Enter a valid email address.'),
  phone: z.string().min(10, 'Enter a valid phone number.'),
  yearOfStudy: z.string().min(1, 'Select your year of study.'),
  gender: z.string().min(1, 'Select an option.'),
});
type MembershipFormData = z.infer<typeof membershipSchema>;
const whatsappNumber = '255761964341';

export const MembershipPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [submittedData, setSubmittedData] = useState<MembershipFormData | null>(null);
  const [copied, setCopied] = useState('');
  const [reference, setReference] = useState('');
  const [whatsappOpened, setWhatsappOpened] = useState(false);
  const [draftLoaded, setDraftLoaded] = useState(false);
  const { register, handleSubmit, watch, reset, setError, formState: { errors, isSubmitting } } = useForm<MembershipFormData>({ resolver: zodResolver(membershipSchema), defaultValues: { fullName: '', regNumber: '', email: '', phone: '', yearOfStudy: '', gender: '' } });
  const formValues = watch();

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) reset(JSON.parse(saved) as MembershipFormData);
    } catch { /* Ignore an unavailable or malformed draft. */ }
    setDraftLoaded(true);
  }, [reset]);
  useEffect(() => {
    if (!draftLoaded || step >= 4) return;
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(formValues)); } catch { /* Storage may be disabled. */ }
  }, [draftLoaded, formValues, step]);

  const copyValue = async (value: string, label: string) => {
    try { await navigator.clipboard.writeText(value); setCopied(label); window.setTimeout(() => setCopied(''), 1800); }
    catch { setCopied(`Could not copy ${label.toLowerCase()}; select it manually.`); }
  };

  const onSubmit = (data: MembershipFormData) => {
    try {
      const previouslyRegistered = JSON.parse(localStorage.getItem(REGISTRATIONS_KEY) ?? '[]') as string[];
      if (previouslyRegistered.some((reg) => reg.toLowerCase() === data.regNumber.toLowerCase())) {
        setError('regNumber', { type: 'duplicate', message: 'This registration number has already been used in this browser.' });
        setStep(1);
        return;
      }
    } catch { /* Continue when browser storage is unavailable. */ }
    setSubmittedData(data);
    setStep(2);
  };

  const finishRegistration = () => {
    if (!submittedData) return;
    const nextReference = `TAPSA-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    setReference(nextReference);
    try {
      const registered = JSON.parse(localStorage.getItem(REGISTRATIONS_KEY) ?? '[]') as string[];
      if (!registered.some((reg) => reg.toLowerCase() === submittedData.regNumber.toLowerCase())) registered.push(submittedData.regNumber);
      localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registered));
      localStorage.removeItem(DRAFT_KEY);
    } catch { /* Reference remains available in this page session. */ }
    setStep(4);
  };

  const resetForm = () => { reset({ fullName: '', regNumber: '', email: '', phone: '', yearOfStudy: '', gender: '' }); setSubmittedData(null); setReference(''); setStep(1); };
  const steps = ['Your details', 'Payment details', 'Send receipt', 'Confirmation'];
  const whatsappText = `Hello TAPSA MUHAS, I am ${submittedData?.fullName ?? ''} (${submittedData?.regNumber ?? ''}). I have paid the membership fee. My reference is ${reference || 'to be generated'}. I am sending my receipt for review.`;

  return <div className="relative isolate flex min-h-screen flex-col overflow-hidden bg-[#f7f7f5]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-[0.40]"><DotMatrixBackground /><div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#f7f7f5]/10 to-[#f7f7f5]/20" /></div>
    <header className="relative z-10 border-b border-white/10 bg-forest-950/90 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-9 sm:flex-row sm:items-center sm:justify-between sm:py-11 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lime-accent">Membership application</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">Join TAPSA MUHAS</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">Start your membership application with your current MUHAS student details.</p>
        </div>
        {step === 1 && <a href="#registration-form" className="inline-flex min-h-12 w-fit shrink-0 items-center gap-2 rounded-lg bg-white px-5 text-sm font-bold text-forest-950 transition-colors hover:bg-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest-950">Start your application<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>}
      </div>
    </header>
    <section aria-label="Registration progress" className="relative z-10 border-b border-white/60 bg-white/35 py-5 backdrop-blur-sm"><ol className="mx-auto flex max-w-4xl items-start justify-between gap-2 px-5">{steps.map((label, index) => <li key={label} aria-current={step === index + 1 ? 'step' : undefined} className={`flex flex-1 flex-col items-center gap-2 text-center text-[11px] font-semibold sm:flex-row sm:text-sm ${step >= index + 1 ? 'text-forest-950' : 'text-body-grey'}`}><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${step >= index + 1 ? 'bg-forest-950 text-white' : 'bg-outline text-forest-950'}`}>{step > index + 1 ? <Check className="h-4 w-4" /> : index + 1}</span><span>{label}</span></li>)}</ol><div className="mx-auto mt-4 h-1 max-w-4xl overflow-hidden rounded-full bg-outline"><div className="h-full bg-emerald-700 transition-[width] motion-reduce:transition-none" style={{ width: `${step * 25}%` }} /></div></section>

    <section className="relative z-10 mx-auto w-full max-w-3xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
      {step === 1 && <form id="registration-form" onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6 rounded-2xl border border-white/70 bg-white/35 p-6 shadow-[0_18px_60px_rgba(25,33,49,.12)] backdrop-blur-sm sm:p-8"><div className="flex items-center gap-3 border-b border-outline pb-4"><UserPlus className="h-6 w-6 text-emerald-800" /><div><h2 className="font-display text-xl font-bold text-forest-950">Student registration details</h2><p className="mt-1 text-xs text-body-grey">Provide your current MUHAS details.</p></div></div><div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={errors.fullName?.message}><input autoComplete="name" {...register('fullName')} className="input-base bg-white/30 backdrop-blur-sm" /></Field>
        <Field label="MUHAS registration number" error={errors.regNumber?.message}><input autoComplete="off" {...register('regNumber')} className="input-base bg-white/30 backdrop-blur-sm uppercase" /></Field>
        <Field label="Email address" error={errors.email?.message}><input type="email" autoComplete="email" {...register('email')} className="input-base bg-white/30 backdrop-blur-sm" /></Field>
        <Field label="Phone / WhatsApp" error={errors.phone?.message}><input type="tel" autoComplete="tel" {...register('phone')} className="input-base bg-white/30 backdrop-blur-sm" /></Field>
        <Field label="Year of study" error={errors.yearOfStudy?.message}><select {...register('yearOfStudy')} className="input-base bg-white/30 backdrop-blur-sm"><option value="">Select year</option>{[1,2,3,4].map((year) => <option key={year} value={`Year ${year}`}>Year {year}</option>)}</select></Field>
        <Field label="Gender" error={errors.gender?.message}><select {...register('gender')} className="input-base bg-white/30 backdrop-blur-sm"><option value="">Select option</option><option value="Female">Female</option><option value="Male">Male</option><option value="Prefer not to say">Prefer not to say</option></select></Field>
      </div><p className="text-xs leading-5 text-body-grey">This draft and duplicate check stay in this browser. Clearing browser storage removes them. There is no server-side registration check yet.</p><div className="flex justify-end border-t border-outline pt-4"><button disabled={isSubmitting} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest-950 px-6 text-sm font-bold text-white">Continue<ArrowRight className="h-4 w-4" /></button></div></form>}

      {step === 2 && <div className="flex flex-col gap-6 rounded-2xl border border-white/70 bg-white/35 p-6 shadow-[0_18px_60px_rgba(25,33,49,.12)] backdrop-blur-sm sm:p-8"><div><h2 className="font-display text-xl font-bold text-forest-950">Payment instructions</h2><p className="mt-2 text-sm leading-6 text-body-grey">Please confirm the current membership fee and official payment details with TAPSA before paying.</p></div><div className="rounded-xl border border-outline/80 bg-white/28 p-5 backdrop-blur-sm"><span className="text-xs font-bold uppercase tracking-wide text-body-grey">Payment information</span><p className="mt-2 text-sm leading-6 text-forest-950">Contact TAPSA to confirm the current fee and payment method. The details previously displayed on this page have not been verified.</p><a href="https://wa.me/255761964341?text=Hello%20TAPSA%20MUHAS%2C%20please%20share%20the%20current%20membership%20fee%20and%20official%20payment%20instructions." target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-forest-950 px-4 text-sm font-bold text-white">Ask TAPSA on WhatsApp</a></div><div className="flex justify-between border-t border-outline pt-4"><button type="button" onClick={() => setStep(1)} className="min-h-11 rounded-lg px-4 text-sm font-bold text-forest-950">Back to details</button><button type="button" onClick={() => setStep(3)} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-forest-950 px-5 text-sm font-bold text-white">Continue<ArrowRight className="h-4 w-4" /></button></div></div>}

      {step === 3 && <div className="flex flex-col gap-6 rounded-2xl border border-white/70 bg-white/35 p-6 text-center shadow-[0_18px_60px_rgba(25,33,49,.12)] backdrop-blur-sm sm:p-8"><CheckCircle2 className="mx-auto h-12 w-12 text-emerald-800" /><h2 className="font-display text-2xl font-bold text-forest-950">Send payment receipt</h2><p className="mx-auto max-w-lg text-sm leading-6 text-body-grey">Your details are still a local draft. Open WhatsApp to send the receipt for review, then return here and generate a reference. This site cannot verify payment or submit your registration.</p><div className="mx-auto w-full max-w-md rounded-xl border border-white/70 bg-white/28 p-5 text-left backdrop-blur-sm"><p className="text-sm font-bold text-forest-950">{submittedData?.fullName}</p><p className="mt-1 text-xs text-body-grey">{submittedData?.regNumber} · {submittedData?.email}</p></div><a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`} target="_blank" rel="noreferrer" onClick={() => setWhatsappOpened(true)} className="mx-auto inline-flex min-h-12 items-center justify-center rounded-lg bg-emerald-800 px-6 text-sm font-bold text-white">Open WhatsApp to send receipt</a>{whatsappOpened && <button type="button" onClick={finishRegistration} className="mx-auto inline-flex min-h-12 items-center gap-2 rounded-lg bg-forest-950 px-6 text-sm font-bold text-white">I sent the receipt · Generate reference<ArrowRight className="h-4 w-4" /></button>}<button type="button" onClick={() => setStep(2)} className="mx-auto min-h-11 px-4 text-sm font-semibold text-forest-950">Back to payment details</button></div>}

      {step === 4 && <div className="flex flex-col items-center gap-5 rounded-2xl border border-white/70 bg-white/35 p-8 text-center shadow-[0_18px_60px_rgba(25,33,49,.12)] backdrop-blur-sm"><span className="grid h-16 w-16 place-items-center rounded-full bg-mint text-emerald-800"><CheckCircle2 className="h-9 w-9" /></span><h2 className="font-display text-2xl font-bold text-forest-950">Reference created</h2><p className="max-w-lg text-sm leading-6 text-body-grey">This confirms only that a local reference was generated. TAPSA must receive and verify your payment before membership is approved.</p><p className="rounded-lg border border-outline bg-white/35 px-6 py-3 font-mono text-lg font-bold text-forest-950" aria-label={`Reference number ${reference}`}>{reference}</p><button type="button" onClick={() => void copyValue(reference, 'Reference')} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-outline px-4 text-sm font-bold text-forest-950"><Copy className="h-4 w-4" />{copied === 'Reference' ? 'Copied' : 'Copy reference'}</button><button type="button" onClick={resetForm} className="mt-2 min-h-11 rounded-lg bg-forest-950 px-5 text-sm font-bold text-white">Start another application</button></div>}
    </section>
  </div>;
};

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className="flex flex-col gap-1.5 text-xs font-bold text-forest-950">{label}{children}{error && <span role="alert" className="font-medium text-error">{error}</span>}</label>;
}
