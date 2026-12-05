import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { UserPlus, Copy, Check, Send, Phone, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

const membershipSchema = z.object({
  fullName: z.string().min(3, 'Full name is required (at least 3 characters)'),
  regNumber: z.string().min(5, 'Valid MUHAS registration number is required'),
  email: z.string().email('Valid email address is required'),
  phone: z.string().min(10, 'Valid phone number required (e.g. +255...)'),
  yearOfStudy: z.string().min(1, 'Please select your year of study'),
  gender: z.string().min(1, 'Please select your gender'),
});

type MembershipFormData = z.infer<typeof membershipSchema>;

export const MembershipPage: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [submittedData, setSubmittedData] = useState<MembershipFormData | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<MembershipFormData>({
    resolver: zodResolver(membershipSchema),
  });

  const onSubmit = (data: MembershipFormData) => {
    setSubmittedData(data);
    setStep(3); // Move to payment step
  };

  const handleCopyNumber = () => {
    navigator.clipboard.writeText('660517069');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Header */}
      <section className="bg-dark-green text-on-dark-green py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4 items-center text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-on-dark-green-muted px-3 py-1 bg-primary/30 rounded-full border border-outline/30">
            Membership Portal
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            Join TAPSA MUHAS Chapter
          </h1>
          <p className="text-base text-on-dark-green-muted max-w-2xl font-body">
            Become an official member today. Annual subscription fee: <strong className="text-white">TSHS 5,000</strong>.
          </p>
        </div>
      </section>

      {/* Steps Indicator Bar */}
      <section className="bg-mint border-b border-outline py-4">
        <div className="max-w-4xl mx-auto px-6 flex items-center justify-between text-xs sm:text-sm font-semibold text-dark-green">
          <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary font-bold' : ''}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 1 ? 'bg-primary text-white' : 'bg-outline text-dark-green'}`}>1</span>
            <span>Fill Details</span>
          </div>
          <div className="h-0.5 flex-1 bg-outline mx-2" />
          <div className={`flex items-center gap-2 ${step >= 2 ? 'text-primary font-bold' : ''}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 2 ? 'bg-primary text-white' : 'bg-outline text-dark-green'}`}>2</span>
            <span>Submit Form</span>
          </div>
          <div className="h-0.5 flex-1 bg-outline mx-2" />
          <div className={`flex items-center gap-2 ${step >= 3 ? 'text-primary font-bold' : ''}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 3 ? 'bg-primary text-white' : 'bg-outline text-dark-green'}`}>3</span>
            <span>Pay Fee (TSHS 5k)</span>
          </div>
          <div className="h-0.5 flex-1 bg-outline mx-2" />
          <div className={`flex items-center gap-2 ${step >= 4 ? 'text-primary font-bold' : ''}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 4 ? 'bg-primary text-white' : 'bg-outline text-dark-green'}`}>4</span>
            <span>WhatsApp Receipt</span>
          </div>
        </div>
      </section>

      {/* Main Form Container */}
      <section className="py-16 max-w-3xl mx-auto px-6 w-full flex-1">
        {step < 3 && (
          <form onSubmit={handleSubmit(onSubmit)} className="bg-surface border border-outline rounded-2xl p-8 shadow-sm flex flex-col gap-6">
            <div className="flex items-center gap-3 border-b border-outline pb-4">
              <UserPlus className="w-6 h-6 text-primary" />
              <div>
                <h3 className="text-lg font-bold text-dark-green font-display">Student Membership Registration</h3>
                <p className="text-xs text-body-grey">Please enter your accurate MUHAS academic details.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-dark-green">Full Name (As in University ID)</label>
                <input
                  type="text"
                  placeholder="e.g. Baraka John Masanja"
                  {...register('fullName')}
                  className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.fullName && <span className="text-xs text-error">{errors.fullName.message}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-dark-green">MUHAS Registration Number</label>
                <input
                  type="text"
                  placeholder="e.g. T2024-03-12345"
                  {...register('regNumber')}
                  className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.regNumber && <span className="text-xs text-error">{errors.regNumber.message}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-dark-green">Email Address</label>
                <input
                  type="email"
                  placeholder="student@example.com"
                  {...register('email')}
                  className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.email && <span className="text-xs text-error">{errors.email.message}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-dark-green">Phone Number (WhatsApp)</label>
                <input
                  type="text"
                  placeholder="+255 7XX XXX XXX"
                  {...register('phone')}
                  className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errors.phone && <span className="text-xs text-error">{errors.phone.message}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-dark-green">Year of Study</label>
                <select
                  {...register('yearOfStudy')}
                  className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select Year</option>
                  <option value="Year 1">Year 1</option>
                  <option value="Year 2">Year 2</option>
                  <option value="Year 3">Year 3</option>
                  <option value="Year 4">Year 4</option>
                </select>
                {errors.yearOfStudy && <span className="text-xs text-error">{errors.yearOfStudy.message}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-dark-green">Gender</label>
                <select
                  {...register('gender')}
                  className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
                {errors.gender && <span className="text-xs text-error">{errors.gender.message}</span>}
              </div>
            </div>

            <div className="pt-4 border-t border-outline flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3 bg-primary text-on-primary font-bold text-sm rounded-lg hover:bg-primary-hover transition-colors shadow-md flex items-center gap-2 min-h-[44px]"
              >
                <span>Proceed to Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="bg-surface border border-outline rounded-2xl p-8 shadow-sm flex flex-col gap-8 animate-in fade-in duration-200">
            <div className="flex items-center gap-3 border-b border-outline pb-4">
              <CheckCircle2 className="w-8 h-8 text-primary" />
              <div>
                <h3 className="text-lg font-bold text-dark-green font-display">Step 3: Manual Payment Instructions</h3>
                <p className="text-xs text-body-grey">Pay the annual membership fee of <strong className="text-dark-green">TSHS 5,000</strong> using any method below.</p>
              </div>
            </div>

            <div className="bg-mint/60 border border-outline rounded-xl p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-body-grey uppercase">Airtel Lipa / Till Number</span>
                  <div className="text-2xl font-extrabold text-dark-green font-display tracking-wide mt-0.5">660517069</div>
                </div>
                <button
                  onClick={handleCopyNumber}
                  className="px-4 py-2 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary-hover transition-colors flex items-center gap-1.5 shadow-xs"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied Number!' : 'Copy Number'}</span>
                </button>
              </div>
              <div className="text-xs text-body-grey pt-2 border-t border-outline/40">
                Account Name: <strong className="text-dark-green">TAPSA MUHAS</strong>
              </div>
            </div>

            <div className="space-y-3 text-sm text-body-grey">
              <h4 className="font-bold text-dark-green font-display">Alternative Payment Options:</h4>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>M-Pesa / Tigo Pesa:</strong> Send money to 0761964341 (TAPSA Treasurer).</li>
                <li><strong>Bank Transfer:</strong> CRDB Bank / NMB Bank (Contact treasurer for bank details).</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-outline flex items-center justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-2.5 bg-mint text-dark-green rounded-lg text-xs font-bold hover:bg-mint/80 transition-colors"
              >
                Back to Edit Form
              </button>
              <button
                onClick={() => setStep(4)}
                className="px-8 py-3 bg-primary text-on-primary font-bold text-sm rounded-lg hover:bg-primary-hover transition-colors shadow-md flex items-center gap-2 min-h-[44px]"
              >
                <span>I Have Paid — Send Screenshot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="bg-surface border border-outline rounded-2xl p-8 shadow-sm flex flex-col gap-8 text-center animate-in fade-in duration-200">
            <div className="w-16 h-16 rounded-full bg-mint text-primary flex items-center justify-center mx-auto border-2 border-primary/30">
              <Send className="w-8 h-8" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-bold text-dark-green font-display">Step 4: Send Payment Screenshot to WhatsApp</h3>
              <p className="text-sm text-body-grey max-w-lg mx-auto">
                Thank you, <strong>{submittedData?.fullName}</strong>! Your registration details have been recorded. Please send your payment confirmation SMS / screenshot via WhatsApp to complete verification.
              </p>
            </div>

            <div className="bg-mint/40 border border-outline rounded-xl p-6 max-w-md mx-auto w-full flex flex-col gap-3">
              <span className="text-xs font-bold text-body-grey">Official TAPSA WhatsApp Verification Line</span>
              <div className="text-xl font-extrabold text-dark-green font-display">+255 761 964 341</div>
              <a
                href={`https://wa.me/255761964341?text=Hello%20TAPSA%20Treasurer,%20I%20have%20paid%20TSHS%205,000%20membership%20fee%20for%20${encodeURIComponent(submittedData?.fullName || '')}%20(${encodeURIComponent(submittedData?.regNumber || '')}).%20Here%20is%20my%20receipt:`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 w-full py-3 bg-primary text-on-primary font-bold rounded-lg hover:bg-primary-hover transition-colors shadow-md flex items-center justify-center gap-2 min-h-[44px]"
              >
                <Phone className="w-5 h-5" />
                <span>Open WhatsApp Chat Now</span>
              </a>
            </div>

            <div className="pt-4">
              <button
                onClick={() => setStep(1)}
                className="text-xs text-primary font-bold hover:underline"
              >
                Submit another registration
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
