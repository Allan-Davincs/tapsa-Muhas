import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2 } from 'lucide-react';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

const feedbackSchema = z.object({
  name: z.string().optional(),
  email: z.string().optional(),
  subject: z.string().min(3, 'Feedback subject required'),
  message: z.string().min(10, 'Feedback message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;
type FeedbackFormData = z.infer<typeof feedbackSchema>;

export const ContactPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'contact' | 'feedback'>('contact');
  const [contactSuccess, setContactSuccess] = useState(false);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  const {
    register: regContact,
    handleSubmit: handleContactSubmit,
    formState: { errors: errContact, isSubmitting: subContact },
    reset: resetContact,
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const {
    register: regFeedback,
    handleSubmit: handleFeedbackSubmit,
    formState: { errors: errFeedback, isSubmitting: subFeedback },
    reset: resetFeedback,
  } = useForm<FeedbackFormData>({ resolver: zodResolver(feedbackSchema) });

  const onContact = (data: ContactFormData) => {
    console.log('Contact submitted:', data);
    setContactSuccess(true);
    resetContact();
    setTimeout(() => setContactSuccess(false), 5000);
  };

  const onFeedback = (data: FeedbackFormData) => {
    console.log('Feedback submitted:', data);
    setFeedbackSuccess(true);
    resetFeedback();
    setTimeout(() => setFeedbackSuccess(false), 5000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Header */}
      <section className="bg-dark-green text-on-dark-green py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4 items-center text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-on-dark-green-muted px-3 py-1 bg-primary/30 rounded-full border border-outline/30">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white">
            Contact TAPSA MUHAS Chapter
          </h1>
          <p className="text-base text-on-dark-green-muted max-w-2xl font-body">
            Have questions about memberships, library resources, or partnerships? Reach out to our executive team.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 flex-1">
        {/* Contact Info Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-mint/40 border border-outline rounded-2xl p-8 shadow-sm flex flex-col gap-6">
            <h3 className="text-xl font-bold text-dark-green font-display">Chapter Office</h3>
            <ul className="space-y-4 text-sm text-body-grey font-body">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>MUHAS Campus, Upanga, Dar es Salaam, Tanzania</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href="mailto:tapsamuhas2019@gmail.com" className="hover:underline text-dark-green font-medium">
                  tapsamuhas2019@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a href="tel:+255761964341" className="hover:underline text-dark-green font-medium">
                  +255 761 964 341
                </a>
              </li>
            </ul>
            <div className="pt-4 border-t border-outline/60 text-xs text-body-grey">
              Office Hours: Monday - Friday, 08:00 AM - 05:00 PM EAT.
            </div>
          </div>
        </div>

        {/* Forms Area */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Tab switchers */}
          <div className="flex items-center gap-2 bg-mint/50 p-1.5 rounded-xl border border-outline w-max">
            <button
              onClick={() => setActiveTab('contact')}
              className={`px-5 py-2 text-xs font-bold rounded-lg transition-colors min-h-[38px] ${
                activeTab === 'contact' ? 'bg-primary text-on-primary shadow-xs' : 'text-body-grey hover:text-dark-green'
              }`}
            >
              General Inquiry Form
            </button>
            <button
              onClick={() => setActiveTab('feedback')}
              className={`px-5 py-2 text-xs font-bold rounded-lg transition-colors min-h-[38px] ${
                activeTab === 'feedback' ? 'bg-primary text-on-primary shadow-xs' : 'text-body-grey hover:text-dark-green'
              }`}
            >
              Anonymous Suggestion / Feedback
            </button>
          </div>

          {activeTab === 'contact' ? (
            <form onSubmit={handleContactSubmit(onContact)} className="bg-surface border border-outline rounded-2xl p-8 shadow-sm flex flex-col gap-6 animate-in fade-in duration-200">
              <div className="flex items-center gap-3 border-b border-outline pb-4">
                <Mail className="w-6 h-6 text-primary" />
                <div>
                  <h3 className="text-lg font-bold text-dark-green font-display">Send a Message</h3>
                  <p className="text-xs text-body-grey">We typically respond within 24 business hours.</p>
                </div>
              </div>

              {contactSuccess && (
                <div className="p-4 bg-mint border border-outline text-dark-green rounded-xl text-sm font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>Your message has been sent successfully! Thank you for contacting TAPSA MUHAS.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-dark-green">Your Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. John Doe"
                    {...regContact('name')}
                    className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {errContact.name && <span className="text-xs text-error">{errContact.name.message}</span>}
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-dark-green">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    {...regContact('email')}
                    className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {errContact.email && <span className="text-xs text-error">{errContact.email.message}</span>}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-dark-green">Subject</label>
                <input
                  type="text"
                  placeholder="e.g. Inquiry on Pharmacy Week Sponsorship"
                  {...regContact('subject')}
                  className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errContact.subject && <span className="text-xs text-error">{errContact.subject.message}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-dark-green">Message</label>
                <textarea
                  rows={5}
                  placeholder="Write your message here..."
                  {...regContact('message')}
                  className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
                {errContact.message && <span className="text-xs text-error">{errContact.message.message}</span>}
              </div>

              <div className="pt-4 border-t border-outline flex justify-end">
                <button
                  type="submit"
                  disabled={subContact}
                  className="px-8 py-3 bg-primary text-on-primary font-bold text-sm rounded-lg hover:bg-primary-hover transition-colors shadow-md flex items-center gap-2 min-h-[44px]"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleFeedbackSubmit(onFeedback)} className="bg-surface border border-outline rounded-2xl p-8 shadow-sm flex flex-col gap-6 animate-in fade-in duration-200">
              <div className="flex items-center gap-3 border-b border-outline pb-4">
                <MessageSquare className="w-6 h-6 text-primary" />
                <div>
                  <h3 className="text-lg font-bold text-dark-green font-display">Anonymous Suggestion Box</h3>
                  <p className="text-xs text-body-grey">Submit anonymous ideas, feedback, or concerns for the executive committee.</p>
                </div>
              </div>

              {feedbackSuccess && (
                <div className="p-4 bg-mint border border-outline text-dark-green rounded-xl text-sm font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span>Your anonymous feedback has been securely submitted. Thank you!</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-dark-green">Your Name (Optional / Leave Blank)</label>
                  <input
                    type="text"
                    placeholder="Anonymous"
                    {...regFeedback('name')}
                    className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-dark-green">Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="anonymous@example.com"
                    {...regFeedback('email')}
                    className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-dark-green">Feedback Subject</label>
                <input
                  type="text"
                  placeholder="e.g. Suggestion for library notes update"
                  {...regFeedback('subject')}
                  className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
                {errFeedback.subject && <span className="text-xs text-error">{errFeedback.subject.message}</span>}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-dark-green">Feedback / Suggestion Message</label>
                <textarea
                  rows={5}
                  placeholder="Share your thoughts anonymously..."
                  {...regFeedback('message')}
                  className="px-4 py-2.5 bg-mint/30 border border-outline rounded-lg text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
                {errFeedback.message && <span className="text-xs text-error">{errFeedback.message.message}</span>}
              </div>

              <div className="pt-4 border-t border-outline flex justify-end">
                <button
                  type="submit"
                  disabled={subFeedback}
                  className="px-8 py-3 bg-primary text-on-primary font-bold text-sm rounded-lg hover:bg-primary-hover transition-colors shadow-md flex items-center gap-2 min-h-[44px]"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Anonymously</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
