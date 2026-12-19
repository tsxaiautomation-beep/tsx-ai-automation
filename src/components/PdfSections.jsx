import React, { useState } from 'react';
import {
  Check,
  X,
  ArrowRight,
  MessageSquare,
  PhoneCall,
  LayoutDashboard,
  Workflow,
  Globe,
  Mail,
  Plug,
  ShieldCheck,
  DollarSign,
  Headphones,
  ChevronDown,
  Calculator,
} from 'lucide-react';
import { FAQS } from '../data/companyData';

const WITHOUT_ITEMS = [
  'Customer inquiries sit unread overnight and wait until staff arrive the next day',
  'Hot leads vanish across scattered WhatsApp threads, Instagram DMs, and spreadsheets',
  'Repetitive FAQ and pricing messages drain hours of skilled team time every week',
  'Slow follow-ups hand ready-to-buy customers directly to faster competitors',
];

const WITH_ITEMS = [
  'Every WhatsApp, website, and voice inquiry receives an accurate reply in seconds, 24/7',
  'Every prospect is automatically qualified and logged into your live CRM pipeline',
  'AI appointment booking bot schedules meetings, clinic slots, or table visits on autopilot',
  'Instant multi-step follow-ups convert leads without expanding your support payroll',
];

const CORE_SYSTEMS = [
  {
    icon: MessageSquare,
    title: 'WhatsApp AI Agent',
    badge: 'Official WhatsApp Cloud API',
    desc: 'Custom WhatsApp chatbot built on the official Meta Business API for Pakistan (Karachi, Lahore, Islamabad) and global businesses. Understands text and voice notes in English, Urdu, and Roman Urdu, shares catalogs, qualifies buyers, and books appointments live.',
    path: '/whatsapp-chatbot/',
    cta: 'Explore WhatsApp AI Agent',
  },
  {
    icon: PhoneCall,
    title: 'AI Voice Agent',
    badge: 'Inbound and outbound calls',
    desc: '24/7 AI receptionist and AI call agent that answers phone calls naturally with near-zero latency, qualifies property, clinic, or service callers, books appointments, and triggers instant outbound confirmations.',
    path: '/ai-voice-agents/',
    cta: 'Explore AI Voice Agents',
  },
  {
    icon: LayoutDashboard,
    title: 'CRM Dashboard & Web Chat',
    badge: 'Built around your business',
    desc: 'Complete AI chatbot development paired with CRM automation and AI sales automation pipelines—capturing every lead generation touchpoint from website chat, Instagram, or Meta Ads without manual copy-pasting.',
    path: '/ai-chatbots/',
    cta: 'Explore Custom Chatbots & CRM',
  },
];

const SUPPORTING_SYSTEMS = [
  {
    icon: Workflow,
    title: 'Workflow automation',
    desc: 'End-to-end n8n, Make.com, and Zapier automation workflows eliminating manual data entry across invoices, alerts, and team approvals.',
    path: '/workflow-automation/',
  },
  {
    icon: Globe,
    title: 'AI-powered websites',
    desc: 'Fast AI powered website engineering and custom ecommerce website with AI chatbot built in—delivering live support, order tracking, and checkout recovery on Shopify, WooCommerce, and custom React stores.',
    path: '/ai-web-development/',
  },
  {
    icon: Mail,
    title: 'Email follow-ups',
    desc: 'Automated AI email sequences that follow up quotes, recover abandoned carts, nurture dormant leads, and book repeat sales.',
    path: '/ai-email-marketing/',
  },
  {
    icon: Plug,
    title: 'Custom integrations',
    desc: 'Clean API connections across Shopify, Stripe, HubSpot, GoHighLevel, Google Sheets, Slack, Firebase, and internal ERPs.',
    path: '/contact/',
  },
];

const PROCESS_STEPS = [
  {
    num: '1',
    title: 'Discovery call',
    desc: 'We audit where leads currently slow down across WhatsApp, voice calls, Instagram, and your website in a focused 30-minute call.',
  },
  {
    num: '2',
    title: 'Plan and quote',
    desc: 'You receive a written system blueprint, exact integrations list, delivery schedule, and fixed milestone pricing.',
  },
  {
    num: '3',
    title: 'Build and test',
    desc: 'Our AI agent development engineers build, connect, and stress-test your WhatsApp bot, voice receptionist, and CRM workflows in 7 to 14 days.',
  },
  {
    num: '4',
    title: 'Launch and support',
    desc: 'Your front desk goes live with clean handoff training, ongoing response tuning, and responsive support after launch.',
  },
];

const PIPELINE_STEPS = [
  {
    step: '01',
    title: 'Customer reaches out',
    desc: 'A prospect sends a WhatsApp voice note, Instagram DM, website inquiry, or phone call at any hour.',
  },
  {
    step: '02',
    title: 'AI replies in seconds',
    desc: 'Trained strictly on your catalog and rules, your agent answers clearly in English, Urdu, or the customer’s language.',
  },
  {
    step: '03',
    title: 'Saved and scored automatically',
    desc: 'Name, contact, intent, and transcript sync directly into your CRM pipeline—no spreadsheets or copy-pasting.',
  },
  {
    step: '04',
    title: 'Appointment booked or escalated',
    desc: 'Qualified buyers book confirmed calendar slots directly while complex VIP requests route straight to your team.',
  },
];

const PIPELINE_SAMPLE = [
  { name: 'Ayesha K.', source: 'WhatsApp', stage: 'Booked', tone: 'emerald' },
  { name: 'Bilal R.', source: 'Instagram message', stage: 'Qualified', tone: 'amber' },
  { name: 'Hina S.', source: 'Website form', stage: 'New', tone: 'zinc' },
  { name: 'Usman T.', source: 'Phone call', stage: 'Booked', tone: 'emerald' },
];

const INDUSTRIES_LIST = [
  'Restaurants',
  'Clinics',
  'Real estate',
  'E-commerce',
  'Education',
  'Auto dealerships',
  'Fashion and retail',
  'Consulting',
  'Manufacturing',
];

const WHY_HTM = [
  {
    icon: Globe,
    title: 'Multilingual',
    desc: 'Fluent across English, Urdu, Roman Urdu, and Arabic—answering voice notes and real buyer questions from "WhatsApp chatbot banwana hai" to "customer support automate kaise karein".',
  },
  {
    icon: ShieldCheck,
    title: 'Official WhatsApp API',
    desc: 'Compliant Meta Cloud API architecture built for reliable uptime, approved templates, and multi-agent escalation.',
  },
  {
    icon: DollarSign,
    title: 'Fixed scope and price',
    desc: 'Every deliverable and milestone is agreed upfront—no runaway hourly retainers or unexpected add-ons.',
  },
  {
    icon: Headphones,
    title: 'Direct support',
    desc: 'Talk directly with the engineering team building your bots, CRM webhooks, and website integrations.',
  },
];

const PRICING_TIERS = [
  {
    name: 'Starter',
    tagline: 'Focused single-channel automation',
    desc: 'Ideal for launching a custom AI chatbot on your website or an official WhatsApp Cloud API FAQ & lead-capture assistant.',
    features: [
      'Custom website AI chatbot or WhatsApp AI bot',
      'Trained on your catalog, pricing & FAQs',
      'Google Sheets / email lead notifications',
      'English + Roman Urdu language support',
      '3 to 7 day rapid launch',
    ],
    recommended: false,
    cta: 'Ask about Starter',
    modalContext: 'Starter Package Inquiry',
  },
  {
    name: 'Growth',
    tagline: 'Complete AI front desk + CRM',
    desc: 'Our most popular package for businesses automating WhatsApp sales, appointment booking, CRM syncing, and automated follow-ups.',
    features: [
      'Official WhatsApp Cloud API AI sales & support agent',
      'Custom CRM lead pipeline dashboard',
      'Automated Google Calendar / appointment booking',
      'n8n / Make.com workflow & webhook automations',
      'Voice note understanding & human escalation',
    ],
    recommended: true,
    cta: 'Ask about Growth',
    modalContext: 'Growth Package Inquiry',
  },
  {
    name: 'Custom',
    tagline: 'Voice agents, stores & enterprise',
    desc: 'Tailored engineering for multi-channel AI call agents, AI-powered e-commerce websites, ERP sync, and custom AI software.',
    features: [
      '24/7 AI voice receptionist & outbound call agents',
      'AI-powered website or Shopify/WooCommerce build',
      'Deep Stripe, HubSpot, ERP & custom REST APIs',
      'Dedicated engineer channel & post-launch tuning',
      'Fixed milestone roadmap & SLA',
    ],
    recommended: false,
    cta: 'Describe your project',
    modalContext: 'Custom Automation Inquiry',
  },
];

function linkNav(e, path, onNavigate) {
  if (!onNavigate) return;
  e.preventDefault();
  onNavigate(path);
}

export default function PdfSections({ onOpenModal, onNavigate }) {
  // Interactive Cost Calculator State (Defaults reproduce exact $5,400 from ht.pdf Page 7)
  const [dailyMsgs, setDailyMsgs] = useState(30);
  const [latePct, setLatePct] = useState(30);
  const [buyPct, setBuyPct] = useState(10);
  const [avgSale, setAvgSale] = useState(200);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(0);

  const monthlyLostSales = Math.round(
    30 * dailyMsgs * (latePct / 100) * (buyPct / 100) * avgSale
  );

  const formattedLost = `$${monthlyLostSales.toLocaleString('en-US')}`;

  return (
    <>
      {/* SECTION 2: Problem vs Solution (ht.pdf Page 2) */}
      <section className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Late replies quietly cost you customers.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-zinc-400 leading-relaxed">
              A customer who messages at night and hears back at noon has often already bought from someone else. Automation closes that gap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Without Automation */}
            <div className="rounded-2xl bg-[#121215] border border-white/[0.08] p-6 sm:p-8">
              <div className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-5">
                Without automation
              </div>
              <ul className="space-y-4">
                {WITHOUT_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-zinc-300 leading-relaxed">
                    <span className="w-6 h-6 rounded-full bg-zinc-800 border border-white/10 text-zinc-400 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* With HTM AI Automation (Crimson Glow Card) */}
            <div
              className="rounded-2xl p-6 sm:p-8 border border-red-500/35 relative overflow-hidden"
              style={{
                background: 'linear-gradient(155deg, rgba(225,29,72,0.12) 0%, #121215 65%)',
                boxShadow: '0 16px 50px rgba(225, 29, 72, 0.12)',
              }}
            >
              <div className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-5">
                With HTM AI Automation
              </div>
              <ul className="space-y-4">
                {WITH_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-zinc-100 leading-relaxed">
                    <span className="w-6 h-6 rounded-full bg-red-500/20 border border-red-500/45 text-red-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Three Systems + 2x2 Engineering Grid (ht.pdf Pages 3-4) */}
      <section id="services" className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Three systems that run your front desk.
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Built for reliability across customer support, AI lead generation, and automated sales pipelines—tailored by our AI automation agency for Pakistan, Karachi, and international markets.
            </p>
          </div>

          {/* 3 Stacked Core Cards */}
          <div className="space-y-4 mb-6">
            {CORE_SYSTEMS.map((sys) => {
              const Icon = sys.icon;
              return (
                <div
                  key={sys.title}
                  className="htm-card p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex items-start gap-4 max-w-3xl">
                    <div className="w-11 h-11 rounded-xl bg-red-500/12 border border-red-500/30 text-red-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <h3 className="text-xl font-bold text-white">{sys.title}</h3>
                        <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300">
                          {sys.badge}
                        </span>
                      </div>
                      <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed">
                        {sys.desc}
                      </p>
                    </div>
                  </div>

                  <a
                    href={sys.path}
                    onClick={(e) => linkNav(e, sys.path, onNavigate)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-red-400 hover:text-red-300 shrink-0 group"
                  >
                    <span>{sys.cta}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              );
            })}
          </div>

          {/* 2x2 Supporting Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SUPPORTING_SYSTEMS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.path}
                  onClick={(e) => linkNav(e, item.path, onNavigate)}
                  className="htm-card p-6 block group"
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 text-red-400 flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-red-400 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-red-400 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: Four Steps (ht.pdf Page 4) */}
      <section id="how-it-works" className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              From first call to live system in four steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl bg-[#121215] border border-white/[0.08] p-6 sm:p-7 relative overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-red-500/80 via-rose-500/40 to-transparent"
                />
                <div className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-lg bg-red-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1.5">{item.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Tracked Lead Pipeline (ht.pdf Pages 4-5) */}
      <section className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Every message becomes a tracked lead.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                Whether prospects message via WhatsApp Business API, Instagram DM, website AI chatbot, or inbound phone calls, your CRM dashboard tracks every interaction live.
              </p>
            </div>

            <div className="space-y-4">
              {PIPELINE_STEPS.map((st) => (
                <div key={st.step} className="flex items-start gap-3.5">
                  <span className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/25 px-2 py-1 rounded-md shrink-0 mt-0.5">
                    {st.step}
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-white">{st.title}</h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-0.5 leading-relaxed">{st.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#121215] border border-white/10 p-5 sm:p-6 shadow-2xl">
              <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.07]">
                <div className="text-sm font-bold text-white">Lead pipeline</div>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.05] text-zinc-400 border border-white/10">
                  Sample data
                </span>
              </div>

              <div className="space-y-2.5">
                {PIPELINE_SAMPLE.map((row) => {
                  const pillClass =
                    row.tone === 'emerald'
                      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                      : row.tone === 'amber'
                      ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                      : 'bg-white/[0.06] text-zinc-300 border-white/10';
                  return (
                    <div
                      key={row.name}
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#0D0D10] border border-white/[0.06]"
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">{row.name}</div>
                        <div className="text-xs text-zinc-400 mt-0.5">{row.source}</div>
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${pillClass}`}>
                        {row.stage}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 text-[11px] text-zinc-500">
                Names and entries above are examples.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Industries & Why Businesses Choose HTM (ht.pdf Pages 5-6) */}
      <section className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
          {/* Industries Pills */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Built for businesses that live on messaging.
                </h2>
                <p className="mt-2 text-sm sm:text-base text-zinc-400">
                  Proven AI chatbot and appointment automation setups for restaurants, clinics, real estate agencies, e-commerce brands, and high-growth B2B teams across Pakistan and worldwide.
                </p>
              </div>
              <a
                href="/industries/"
                onClick={(e) => linkNav(e, '/industries/', onNavigate)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 hover:text-red-300 shrink-0"
              >
                <span>See industry solutions</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {INDUSTRIES_LIST.map((ind) => (
                <a
                  key={ind}
                  href="/industries/"
                  onClick={(e) => linkNav(e, '/industries/', onNavigate)}
                  className="px-4 py-2.5 rounded-full bg-[#121215] border border-white/10 hover:border-red-500/45 text-sm font-medium text-zinc-200 hover:text-white transition-colors"
                >
                  {ind}
                </a>
              ))}
            </div>
          </div>

          {/* Why HTM 2x2 Cards */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-8">
              Why businesses choose HTM.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_HTM.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="htm-card p-6 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-red-500/12 border border-red-500/30 text-red-400 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white mb-1">{item.title}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Interactive Slow Replies Cost Calculator (ht.pdf Pages 6-7) */}
      <section id="calculator" className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              How much are slow replies costing you?
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-zinc-400">
              Move the sliders below to estimate how much monthly revenue is slipping through late responses or missed calls.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 rounded-2xl bg-[#121215] border border-white/[0.08] p-6 sm:p-8 space-y-6">
              {/* Slider 1 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="calc-daily" className="text-zinc-300 font-medium">
                    Customer messages per day
                  </label>
                  <span className="font-bold text-white">{dailyMsgs}</span>
                </div>
                <input
                  id="calc-daily"
                  type="range"
                  min={5}
                  max={250}
                  step={5}
                  value={dailyMsgs}
                  onChange={(e) => setDailyMsgs(Number(e.target.value))}
                  className="htm-slider bg-zinc-800"
                />
              </div>

              {/* Slider 2 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="calc-late" className="text-zinc-300 font-medium">
                    Answered late or missed
                  </label>
                  <span className="font-bold text-white">{latePct}%</span>
                </div>
                <input
                  id="calc-late"
                  type="range"
                  min={5}
                  max={90}
                  step={5}
                  value={latePct}
                  onChange={(e) => setLatePct(Number(e.target.value))}
                  className="htm-slider bg-zinc-800"
                />
              </div>

              {/* Slider 3 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="calc-conv" className="text-zinc-300 font-medium">
                    Of those, would have bought
                  </label>
                  <span className="font-bold text-white">{buyPct}%</span>
                </div>
                <input
                  id="calc-conv"
                  type="range"
                  min={2}
                  max={50}
                  step={1}
                  value={buyPct}
                  onChange={(e) => setBuyPct(Number(e.target.value))}
                  className="htm-slider bg-zinc-800"
                />
              </div>

              {/* Slider 4 */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="calc-sale" className="text-zinc-300 font-medium">
                    Average sale ($)
                  </label>
                  <span className="font-bold text-white">${avgSale.toLocaleString('en-US')}</span>
                </div>
                <input
                  id="calc-sale"
                  type="range"
                  min={20}
                  max={2000}
                  step={10}
                  value={avgSale}
                  onChange={(e) => setAvgSale(Number(e.target.value))}
                  className="htm-slider bg-zinc-800"
                />
              </div>
            </div>

            {/* Result Card */}
            <div
              className="lg:col-span-5 rounded-2xl p-7 sm:p-8 border border-red-500/35 text-center sm:text-left"
              style={{
                background: 'linear-gradient(155deg, rgba(225,29,72,0.16) 0%, #121215 70%)',
                boxShadow: '0 20px 60px rgba(225, 29, 72, 0.14)',
              }}
            >
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400 mb-3">
                <Calculator className="w-4 h-4" />
                <span>Estimated sales lost every month</span>
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-3">
                {formattedLost}
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                An instant-response WhatsApp AI agent, voice receptionist, and automated booking flow typically pays for itself in the very first month.
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenModal &&
                  onOpenModal(`Free Recovery Plan (Est. ${formattedLost}/mo lost)`)
                }
                className="w-full htm-btn-primary py-3.5 px-6 rounded-xl text-sm sm:text-base font-semibold cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>Get my free plan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: Clear Scope & Pricing Tiers (ht.pdf Pages 7-8) */}
      <section id="pricing" className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Clear scope. Fixed milestones. No surprises.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-zinc-400">
                Transparent engagement tiers for startups, clinics, stores, and growing international brands.
              </p>
            </div>
            <a
              href="/pricing/"
              onClick={(e) => linkNav(e, '/pricing/', onNavigate)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 hover:text-red-300 shrink-0"
            >
              <span>Full pricing breakdown</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative ${
                  tier.recommended
                    ? 'border border-red-500/50 bg-[#141013]'
                    : 'border border-white/[0.08] bg-[#121215]'
                }`}
                style={
                  tier.recommended
                    ? { boxShadow: '0 18px 50px rgba(225, 29, 72, 0.16)' }
                    : undefined
                }
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                    {tier.recommended && (
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-600 text-white">
                        Recommended
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-semibold text-red-400 mb-3">{tier.tagline}</div>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">{tier.desc}</p>

                  <ul className="space-y-3 mb-7">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <Check className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModal && onOpenModal(tier.modalContext)}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-semibold cursor-pointer ${
                    tier.recommended ? 'htm-btn-primary' : 'htm-btn-secondary'
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: Before You Book a Call FAQ Accordion (ht.pdf Pages 8-9, Synced with Schema) */}
      <section id="faq" className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Before you book a call.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-zinc-400">
              Clear answers about timeline, WhatsApp Cloud API compliance, n8n/Make workflows, pricing, and international support.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl bg-[#121215] border border-white/[0.08] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-semibold text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-red-400' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-zinc-400 leading-relaxed border-t border-white/[0.05]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
