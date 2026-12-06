'use client';

import { useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, CheckCircle2, Copy, UserPlus } from 'lucide-react';
import { DotMatrixBackground } from '../components/membership/DotMatrixBackground';
import { sendPortalForm } from '../lib/portal/forms';
import { membershipAccountName, membershipAccountNumber, membershipBank, membershipWhatsApp } from '../lib/portal/membership-payment';
import { photoAccept, photoLimit } from '../lib/portal/photos';

const membershipSchema = z.object({
  fullName: z.string().trim().min(3, 'Enter your full name.').max(120),
  regNumber: z.string().trim().min(5, 'Enter your MUHAS registration number.').max(64),
  email: z.string().trim().email('Enter a valid email address.').max(254),
  phone: z.string().trim().regex(/^[+0-9 .()-]{10,32}$/, 'Enter a valid phone number.'),
  yearOfStudy: z.string().min(1, 'Select your year of study.'),
  gender: z.string().min(1, 'Select an option.'),
});
type MembershipFormData = z.infer<typeof membershipSchema>;
type ReceiptChannel = 'portal' | 'whatsapp';
const steps = ['Your details', 'Payment details', 'Send receipt', 'Confirmation'];
const formCard = 'flex min-w-0 flex-col gap-5 rounded-2xl p-5 membership-glass sm:p-8';
const button = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors';
const mainButton = button + ' membership-action disabled:cursor-not-allowed disabled:opacity-50';
const secondary = button + ' border border-emerald-100/40 text-emerald-50 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50';
const helper = 'text-sm leading-6 text-emerald-100/90';

function whatsApp(text: string) {
  return 'https://wa.me/' + membershipWhatsApp + '?text=' + encodeURIComponent(text);
}

export function MembershipPage() {
  const [step, setStep] = useState(1);
  const [details, setDetails] = useState<MembershipFormData | null>(null);
  const [receipt, setReceipt] = useState<File | null>(null);
  const [channel, setChannel] = useState<ReceiptChannel>('portal');
  const [reference, setReference] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copyStatus, setCopyStatus] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm<MembershipFormData>({
    resolver: zodResolver(membershipSchema),
    defaultValues: { fullName: '', regNumber: '', email: '', phone: '', yearOfStudy: '', gender: '' },
  });

  async function copyValue(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(label + ' copied.');
    } catch {
      setCopyStatus('Select and copy the ' + label.toLowerCase() + ' manually.');
    }
  }

  function goTo(next: number) {
    setError('');
    setCopyStatus('');
    setStep(next);
  }

  async function submitPayment() {
    if (!details || busy) return;
    setError('');
    if (channel === 'portal' && !receipt) {
      setError('Choose your payment screenshot first.');
      return;
    }
    if (channel === 'portal' && receipt && (!photoAccept.split(',').includes(receipt.type) || receipt.size > photoLimit)) {
      setError('Choose a JPEG, PNG or WebP screenshot up to 4 MB.');
      return;
    }

    setBusy(true);
    try {
      let code: string;
      if (channel === 'portal' && receipt) {
        const data = new FormData();
        data.set('submission', JSON.stringify({ kind: 'membership', payload: details }));
        data.set('receipt', receipt);
        const response = await fetch('/api/portal/submit', { method: 'POST', body: data });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || typeof result.reference !== 'string') throw Error(result.error || 'Could not submit your receipt. Please try again.');
        code = result.reference;
      } else {
        code = await sendPortalForm('membership', details);
      }
      setReference(code);
      setReceipt(null);
      setDetails(null);
      goTo(4);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not submit your application. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return <div className="flex min-h-[calc(100svh-5rem)] flex-col bg-forest-950">
    <h1 className="sr-only">TAPSA MUHAS membership</h1>
    <section aria-label="Registration progress" className="border-b border-emerald-100/20 bg-forest-950 py-3 sm:py-4">
      <ol className="mx-auto flex max-w-4xl items-start justify-between gap-2 px-4 sm:px-5">
        {steps.map((label, index) => <li key={label} aria-current={step === index + 1 ? 'step' : undefined}
          className={'flex flex-1 flex-col items-center gap-2 text-center text-xs font-semibold sm:flex-row sm:text-sm ' + (step >= index + 1 ? 'text-emerald-50' : 'text-emerald-100/80')}>
          <span className={'grid size-8 shrink-0 place-items-center rounded-full ' + (step >= index + 1 ? 'bg-lime-accent text-forest-950' : 'bg-white/12 text-emerald-50')}>
            {step > index + 1 ? <Check size={16} aria-hidden="true" /> : index + 1}
          </span>
          <span>{label}</span>
        </li>)}
      </ol>
      <div className="mx-auto mt-3 h-1 w-[calc(100%-2.5rem)] max-w-4xl overflow-hidden rounded-full bg-white/15">
        <div className="h-full bg-lime-accent transition-[width] motion-reduce:transition-none" style={{ width: (step * 25) + '%' }} />
      </div>
    </section>

    <div className="relative isolate flex flex-1 items-start overflow-hidden membership-stage">
      <DotMatrixBackground />
      <section aria-label="Membership form" className="relative mx-auto w-full max-w-3xl px-3.5 py-5 sm:px-8 sm:py-8 lg:py-10">
        {step === 1 && <form id="registration-form" onSubmit={handleSubmit(values => { setDetails(values); goTo(2); })} noValidate className={formCard}>
          <div className="flex items-center gap-3 border-b border-emerald-100/25 pb-4">
            <UserPlus size={24} className="shrink-0 text-lime-accent" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold text-emerald-50 sm:text-2xl">Student registration details</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <Field label="Full name" error={errors.fullName?.message}><input placeholder="Amina Hassan" autoComplete="name" maxLength={120} {...register('fullName')} className="input-base" /></Field>
            <Field label="MUHAS registration number" error={errors.regNumber?.message}><input placeholder="MUHAS/2026/01234" autoComplete="off" maxLength={64} {...register('regNumber')} className="input-base uppercase" /></Field>
            <Field label="Email address" error={errors.email?.message}><input placeholder="student@example.com" type="email" autoComplete="email" {...register('email')} className="input-base" /></Field>
            <Field label="Phone / WhatsApp" error={errors.phone?.message}><input placeholder="+255 700 000 000" type="tel" autoComplete="tel" {...register('phone')} className="input-base" /></Field>
            <Field label="Year of study" error={errors.yearOfStudy?.message}><select {...register('yearOfStudy')} className="input-base">
              <option value="">Select year</option>{[1, 2, 3, 4].map(year => <option key={year} value={'Year ' + year}>Year {year}</option>)}
            </select></Field>
            <Field label="Gender" error={errors.gender?.message}><select {...register('gender')} className="input-base">
              <option value="">Select option</option><option>Female</option><option>Male</option><option>Prefer not to say</option>
            </select></Field>
          </div>
          <p className={helper}>You’ll submit these details when you choose how to send your payment receipt.</p>
          <div className="flex justify-end border-t border-emerald-100/25 pt-4"><button className={mainButton}>Continue to payment</button></div>
        </form>}

        {step === 2 && <div className={formCard}>
          <div><h2 className="font-display text-xl font-extrabold text-emerald-50">Payment details</h2>
            <p className={'mt-2 ' + helper}>Confirm the current membership fee with TAPSA before making your bank transfer. Keep the transaction screenshot for review.</p>
          </div>
          <div className="rounded-xl border membership-detail p-4 sm:p-5">
            <dl className="grid gap-3 text-emerald-50 sm:grid-cols-2">
              <div><dt className="text-xs font-semibold text-emerald-100/80">Bank</dt><dd className="mt-1 text-base font-bold">{membershipBank}</dd></div>
              <div><dt className="text-xs font-semibold text-emerald-100/80">Account name</dt><dd className="mt-1 text-base font-bold">{membershipAccountName}</dd></div>
              <div className="sm:col-span-2"><dt className="text-xs font-semibold text-emerald-100/80">Account number</dt><dd className="mt-1 break-all font-mono text-2xl font-bold tracking-wide">{membershipAccountNumber}</dd></div>
            </dl>
            <button type="button" onClick={() => void copyValue(membershipAccountNumber, 'Account number')} className={secondary + ' mt-4'}>
              <Copy size={16} aria-hidden="true" /> Copy account number
            </button>
            {copyStatus && <p role="status" className={'mt-2 ' + helper}>{copyStatus}</p>}
          </div>
          <a href={whatsApp('Hello TAPSA MUHAS, please confirm the current membership fee.')} target="_blank" rel="noreferrer"
            className="inline-flex min-h-11 w-fit items-center font-semibold text-emerald-50 underline underline-offset-4">Ask TAPSA for the current fee on WhatsApp</a>
          <div className="flex flex-wrap justify-between gap-2 border-t border-emerald-100/25 pt-4">
            <button type="button" className={secondary} onClick={() => goTo(1)}>Back</button>
            <button type="button" className={mainButton} onClick={() => goTo(3)}>Continue to receipt</button>
          </div>
        </div>}

        {step === 3 && <form className={formCard} aria-busy={busy} onSubmit={event => { event.preventDefault(); void submitPayment(); }}>
          <div><h2 className="font-display text-xl font-extrabold text-emerald-50">Send your payment receipt</h2>
            <p className={'mt-2 ' + helper}>Choose how to share the screenshot. Your application will be pending until TAPSA verifies the payment.</p>
          </div>
          <fieldset className="grid min-w-0 gap-2 sm:grid-cols-2" disabled={busy}>
            <legend className="sr-only">Receipt submission method</legend>
            {(['portal', 'whatsapp'] as const).map(option => <label key={option} className="flex min-h-12 min-w-0 cursor-pointer items-center gap-3 rounded-lg border border-emerald-100/40 bg-white/5 p-3 text-sm font-bold text-emerald-50 has-[:checked]:border-lime-300 has-[:checked]:bg-emerald-700/40">
              <input type="radio" name="channel" value={option} checked={option === channel} onChange={() => { setChannel(option); setError(''); }} className="accent-lime-accent" />
              {option === 'portal' ? 'Upload to this portal' : 'Send on WhatsApp'}
            </label>)}
          </fieldset>
          {channel === 'portal' ? <div>
            <Field label="Payment screenshot"><input type="file" accept={photoAccept} disabled={busy}
              className="block min-h-11 w-full min-w-0 rounded-lg border border-emerald-100/40 p-2 text-sm file:mr-2 file:cursor-pointer file:rounded-md file:border-0 file:bg-emerald-100 file:px-3 file:py-2 file:font-bold file:text-forest-950"
              onChange={event => { setReceipt(event.target.files?.[0] ?? null); setError(''); }} /></Field>
            {receipt && <p className="mt-2 break-all text-sm text-emerald-50">Selected: {receipt.name}</p>}
            <p className={'mt-2 ' + helper}>JPEG, PNG or WebP, up to 4 MB. Crop out unrelated transactions and account balances.</p>
          </div> : <p className={helper}>Submit the application to get your reference. Then open the TAPSA chat and attach the screenshot to the prepared message.</p>}
          {error && <p role="alert" className="rounded-lg border border-red-200/40 bg-red-950/50 p-3 text-sm font-semibold text-red-100">{error}</p>}
          <div className="flex flex-wrap justify-between gap-2 border-t border-emerald-100/25 pt-4">
            <button type="button" className={secondary} disabled={busy} onClick={() => goTo(2)}>Back</button>
            <button className={mainButton} disabled={busy}>{busy ? 'Submitting…' : channel === 'portal' ? 'Submit with screenshot' : 'Get my WhatsApp reference'}</button>
          </div>
        </form>}

        {step === 4 && <div className={formCard}>
          <CheckCircle2 size={38} className="text-lime-accent" aria-hidden="true" />
          <div>
            <h2 className="font-display text-2xl font-extrabold text-emerald-50">{channel === 'portal' ? 'Application and receipt received' : 'Application received · send your receipt'}</h2>
            <p className={'mt-2 ' + helper}>{channel === 'portal'
              ? 'TAPSA will review the screenshot and confirm your membership and community access after payment is verified.'
              : 'Open WhatsApp, attach your screenshot and send the message with your reference so TAPSA can match it to your application.'}</p>
          </div>
          <div className="rounded-xl border membership-detail p-4 text-emerald-50">
            <p className="text-xs font-bold text-emerald-100/85">Application reference</p>
            <p className="mt-1 break-all font-mono text-base font-bold sm:text-lg">{reference}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={secondary} onClick={() => void copyValue(reference, 'Reference')}><Copy size={16} aria-hidden="true" /> Copy reference</button>
            {channel === 'whatsapp' && <a className={mainButton} href={whatsApp('Hello TAPSA MUHAS, please review my membership payment. My application reference is ' + reference + '.')} target="_blank" rel="noreferrer">Open WhatsApp to send receipt</a>}
          </div>
          {copyStatus && <p role="status" className={helper}>{copyStatus}</p>}
        </div>}
      </section>
    </div>
  </div>;
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return <label className="flex min-w-0 flex-col gap-1.5 text-sm font-bold text-emerald-50">{label}{children}
    {error && <span role="alert" className="text-xs font-medium text-[#ffb8bb]">{error}</span>}
  </label>;
}
