import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

/**
 * /seo-proposal-generator — exact-intent landing page for the SEO proposal
 * cluster (Option A, approved 2026-10-24). Copy is the approved draft in
 * the growth goal workspace (proposal-generator-landing-draft-2026-10-23).
 * The primary CTA mirrors FeatureDetailPage: signed-in users go to the
 * proposals workspace, visitors go to signup.
 */
export const ProposalGeneratorView: React.FC = () => {
  const { setActiveTab, user } = useApp();

  const handleGenerate = () => {
    if (user) {
      setActiveTab('proposals');
    } else {
      setActiveTab('signup');
    }
  };

  const included = [
    {
      title: 'Live audit findings',
      desc: "The prospect's actual visibility issues, so the proposal opens with their problems, not your pitch.",
    },
    {
      title: 'Structured scope of work',
      desc: 'Deliverables broken down by phase, so the client sees exactly what happens and when.',
    },
    {
      title: 'Tiered pricing',
      desc: 'Basic / Growth / Enterprise-style options that let the client pick a level instead of yes/no.',
    },
    {
      title: 'Milestone schedule',
      desc: 'What happens in weeks 1–4 and beyond, set out in the document itself.',
    },
    {
      title: 'Terms that protect your margins',
      desc: 'Payment schedule, revision and scope boundaries included from the start.',
    },
    {
      title: 'Your branding',
      desc: 'Agency Elite white-labels proposals with your logo, so the document looks like your firm produced it.',
    },
  ];

  const steps = [
    {
      title: "Enter the prospect's website",
      desc: 'LocoraAI runs the same 40-point checkup and pulls their real issues.',
    },
    {
      title: 'Pick the services and tier structure',
      desc: 'The generator drafts scope, timeline and pricing around your choices.',
    },
    {
      title: 'Edit, brand, send',
      desc: 'Edit anything, apply your branding, send. The client lands in your CRM either way.',
    },
  ];

  const faqs = [
    {
      q: 'Is the proposal based on real data about my prospect?',
      a: 'Yes — it starts from a live checkup of their website and public listings, so the findings section cites their actual issues.',
    },
    {
      q: 'Can I change the pricing and scope?',
      a: 'Everything is editable before you send. Tiers, deliverables, timelines and terms are drafts you control, not locked templates.',
    },
    {
      q: 'Does it white-label?',
      a: 'Agency Elite ($99/mo) applies your agency logo and branding to proposals, report cards and invoices. Pro ($29/mo) generates proposals under LocoraAI branding.',
    },
    {
      q: 'What does it cost to try?',
      a: 'The Free plan includes 25 AI credits a month — enough to generate real proposals and see if it fits your workflow. No credit card required.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#04241c] px-6 py-20 sm:py-24">
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#10b981]/15 border border-[#10b981]/30 text-[#6ee7b7] text-xs font-semibold font-heading tracking-wider uppercase">
            <Sparkles className="w-4 h-4 text-[#6ee7b7]" />
            <span>SEO Proposal Generator</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-white tracking-tight leading-[1.12]">
            SEO Proposal Generator — Win the Client Before the Call Ends
          </h1>

          <p className="text-base sm:text-lg text-emerald-100/90 max-w-2xl mx-auto leading-relaxed font-sans">
            Turn a prospect&apos;s website into a polished, tiered local SEO proposal in about a minute: live audit findings, a structured scope of work, tiered pricing and terms. SEO proposal software that drafts the document for you — finished by you, sent from the same tool that runs your CRM and invoicing.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleGenerate}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold font-heading shadow-lg transition-colors cursor-pointer"
            >
              <span>Generate a proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="/resources/how-to-create-seo-proposal"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/25 text-white text-sm font-bold font-heading hover:bg-white/15 transition-colors"
            >
              <span>Read the guide — How to Create an SEO Proposal</span>
            </a>
          </div>
        </div>
      </section>

      {/* What goes into every proposal */}
      <section className="max-w-5xl mx-auto px-6 py-16 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900">
            What Goes Into Every Proposal
          </h2>
          <p className="text-sm sm:text-sm text-slate-500 leading-relaxed">
            Built from the product&apos;s real capabilities — the same generator that powers the LocoraAI proposals workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {included.map((item) => (
            <div key={item.title} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#059669] flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 font-heading">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-base font-bold text-slate-900 font-heading">How it works</h3>
            <ol className="text-sm sm:text-sm text-slate-600 leading-relaxed space-y-2 list-decimal list-inside">
              {steps.map((s) => (
                <li key={s.title}>
                  <strong className="text-slate-800">{s.title}</strong> — {s.desc}
                </li>
              ))}
            </ol>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-base font-bold text-slate-900 font-heading">Who it&apos;s for</h3>
            <p className="text-sm sm:text-sm text-slate-600 leading-relaxed">
              This SEO proposal tool is built for freelancers and small agencies who write proposals in Google Docs at midnight — and local businesses quoting larger jobs who want a professional document without the blank page. Create SEO proposals from live audit data instead of starting from a template and a guess.
            </p>
            <p className="text-sm sm:text-sm text-slate-600 leading-relaxed">
              New to proposals? Start with the guide: <a href="/resources/how-to-create-seo-proposal" className="text-[#059669] underline">How to Create an SEO Proposal</a> — then generate yours from a live audit.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 pb-16 space-y-6">
        <div className="text-center space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-slate-900">
            Common Questions
          </h2>
        </div>
        <div className="space-y-4">
          {faqs.map((f) => (
            <div key={f.q} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
              <h3 className="text-sm font-bold text-slate-900 font-heading">{f.q}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <div className="text-center pt-4 space-y-3">
          <button
            onClick={handleGenerate}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-sm font-bold font-heading shadow-lg transition-colors cursor-pointer"
          >
            <span>Generate a proposal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="text-sm text-slate-500">
            See <a href="/pricing" className="text-[#059669] underline">pricing</a> or run the <a href="/checkup" className="text-[#059669] underline">free 40-point checkup</a> first.
          </p>
        </div>
      </section>
    </div>
  );
};
