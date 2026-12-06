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

  return <div className="flex min-h-[calc(100svh-5rem)] flex-col bg-forest-950">
    <h1 className="sr-only">TAPSA MUHAS membership</h1>
    <section aria-label="Registration progress" className="border-b border-emerald-100/20 bg-forest-950 py-3 sm:py-4"><ol className="mx-auto flex max-w-4xl items-start justify-between gap-2 px-5">{steps.map((label, index) => <li key={label} aria-current={step === index + 1 ? 'step' : undefined} className={`flex flex-1 flex-col items-center gap-2 text-center text-[11px] font-semibold sm:flex-row sm:text-sm ${step >= index + 1 ? 'text-emerald-50' : 'text-emerald-100/80'}`}><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${step >= index + 1 ? 'bg-lime-accent text-forest-950' : 'bg-white/12 text-emerald-50'}`}>{step > index + 1 ? <Check className="h-4 w-4" /> : index + 1}</span><span>{label}</span></li>)}</ol><div className="mx-auto mt-3 h-1 w-[calc(100%-2.5rem)] max-w-4xl overflow-hidden rounded-full bg-white/15"><div className="h-full bg-lime-accent transition-[width] motion-reduce:transition-none" style={{ width: `${step * 25}%` }} /></div></section>

    <div className="relative isolate flex flex-1 items-start overflow-hidden membership-stage">
      <DotMatrixBackground />
      <section aria-label="Membership form" className="relative mx-auto w-full max-w-3xl px-4 py-5 sm:px-8 sm:py-8 lg:py-10">
      {step === 1 && <form id="registration-form" onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-6 membership-glass min-w-0 rounded-2xl p-6 sm:p-8"><div className="flex items-center gap-3 border-b border-emerald-100/25 pb-4"><UserPlus className="h-6 w-6 text-lime-accent" /><div><h2 className="font-display text-xl font-extrabold tracking-tight text-emerald-50 sm:text-2xl">Student registration details</h2></div></div><div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={errors.fullName?.message}><input autoComplete="name" {...register('fullName')} className="input-base" /></Field>
        <Field label="MUHAS registration number" error={errors.regNumber?.message}><input autoComplete="off" {...register('regNumber')} className="input-base uppercase" /></Field>
        <Field label="Email address" error={errors.email?.message}><input type="email" autoComplete="email" {...register('email')} className="input-base" /></Field>
        <Field label="Phone / WhatsApp" error={errors.phone?.message}><input type="tel" autoComplete="tel" {...register('phone')} className="input-base" /></Field>
        <Field label="Year of study" error={errors.yearOfStudy?.message}><select {...register('yearOfStudy')} className="input-base"><option value="">Select year</option>{[1,2,3,4].map((year) => <option key={year} value={`Year ${year}`}>Year {year}</option>)}</select></Field>
        <Field label="Gender" error={errors.gender?.message}><select {...register('gender')} className="input-base"><option value="">Select option</option><option value="Female">Female</option><option value="Male">Male</option><option value="Prefer not to say">Prefer not to say</option></select></Field>
      </div><p className="text-xs leading-5 text-emerald-100/85">This draft and duplicate check stay in this browser. Clearing browser storage removes them. There is no server-side registration check yet.</p><div className="flex justify-end border-t border-emerald-100/25 pt-4"><button disabled={isSubmitting} className="inline-flex min-h-11 items-center gap-2 rounded-lg membership-action px-6 text-sm font-bold">Continue<ArrowRight className="h-4 w-4" /></button></div></form>}

      {step === 2 && <div className="flex flex-col gap-6 membership-glass min-w-0 rounded-2xl p-6 sm:p-8"><div><h2 className="font-display text-xl font-bold text-emerald-50">Payment instructions</h2><p className="mt-2 text-sm leading-6 text-emerald-100/85">Please confirm the current membership fee and official payment details with TAPSA before paying.</p></div><div className="rounded-xl border membership-detail p-5 backdrop-blur-sm"><span className="text-xs font-bold uppercase tracking-wide text-emerald-100/85">Payment information</span><p className="mt-2 text-sm leading-6 text-emerald-50">Contact TAPSA to confirm the current fee and payment method. The details previously displayed on this page have not been verified.</p><a href="https://wa.me/255761964341?text=Hello%20TAPSA%20MUHAS%2C%20please%20share%20the%20current%20membership%20fee%20and%20official%20payment%20instructions." target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center rounded-lg membership-action px-4 text-sm font-bold">Ask TAPSA on WhatsApp</a></div><div className="flex flex-wrap justify-between gap-2 border-t border-emerald-100/25 pt-4"><button type="button" onClick={() => setStep(1)} className="min-h-11 rounded-lg px-4 text-sm font-bold text-emerald-50">Back to details</button><button type="button" onClick={() => setStep(3)} className="inline-flex min-h-11 items-center gap-2 rounded-lg membership-action px-5 text-sm font-bold">Continue<ArrowRight className="h-4 w-4" /></button></div></div>}

      {step === 3 && <div className="flex flex-col gap-6 membership-glass min-w-0 rounded-2xl p-6 text-center sm:p-8"><CheckCircle2 className="mx-auto h-12 w-12 text-lime-accent" /><h2 className="font-display text-2xl font-bold text-emerald-50">Send payment receipt</h2><p className="mx-auto max-w-lg text-sm leading-6 text-emerald-100/85">Your details are still a local draft. Open WhatsApp to send the receipt for review, then return here and generate a reference. This site cannot verify payment or submit your registration.</p><div className="mx-auto w-full max-w-md rounded-xl border membership-detail p-5 text-left backdrop-blur-sm"><p className="text-sm font-bold text-emerald-50">{submittedData?.fullName}</p><p className="mt-1 text-xs text-emerald-100/85">{submittedData?.regNumber} · {submittedData?.email}</p></div><a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`} target="_blank" rel="noreferrer" onClick={() => setWhatsappOpened(true)} className="mx-auto inline-flex min-h-12 items-center justify-center rounded-lg membership-action px-6 text-sm font-bold">Open WhatsApp to send receipt</a>{whatsappOpened && <button type="button" onClick={finishRegistration} className="mx-auto inline-flex min-h-12 items-center gap-2 rounded-lg membership-action px-6 text-sm font-bold">I sent the receipt · Generate reference<ArrowRight className="h-4 w-4" /></button>}<button type="button" onClick={() => setStep(2)} className="mx-auto min-h-11 px-4 text-sm font-semibold text-emerald-50">Back to payment details</button></div>}

      {step === 4 && <div className="flex flex-col items-center gap-5 membership-glass min-w-0 rounded-2xl p-8 text-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-lime-accent/15 text-lime-accent"><CheckCircle2 className="h-9 w-9" /></span><h2 className="font-display text-2xl font-bold text-emerald-50">Reference created</h2><p className="max-w-lg text-sm leading-6 text-emerald-100/85">This confirms only that a local reference was generated. TAPSA must receive and verify your payment before membership is approved.</p><p className="rounded-lg border membership-detail px-6 py-3 font-mono text-lg font-bold text-emerald-50" aria-label={`Reference number ${reference}`}>{reference}</p><button type="button" onClick={() => void copyValue(reference, 'Reference')} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-emerald-100/40 px-4 text-sm font-bold text-emerald-50"><Copy className="h-4 w-4" />{copied === 'Reference' ? 'Copied' : 'Copy reference'}</button><button type="button" onClick={resetForm} className="mt-2 min-h-11 rounded-lg membership-action px-5 text-sm font-bold">Start another application</button></div>}
      </section>
    </div>
  </div>;
};

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className="flex flex-col gap-1.5 text-xs font-bold text-emerald-50">{label}{children}{error && <span role="alert" className="font-medium text-[#ffb8bb]">{error}</span>}</label>;
}
