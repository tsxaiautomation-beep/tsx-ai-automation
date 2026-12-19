import React, { useState, useEffect } from 'react';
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
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { FAQS } from '../data/companyData';
import Reveal from './Reveal';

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
    desc: 'Custom WhatsApp chatbot built on the official Meta Business API for the UAE (Dubai, Abu Dhabi), Saudi Arabia, Qatar, UK, US, and Canada. Understands text and voice notes in English, Arabic, and international languages, shares catalogs, qualifies buyers, and books appointments live.',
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
    desc: 'Trained strictly on your catalog and rules, your agent responds naturally in English, Arabic, or your customer’s language.',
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
  { name: 'Sarah M. (New York)', source: 'WhatsApp Business API', stage: 'Booked', time: 'Just now', tone: 'emerald' },
  { name: 'James W. (London)', source: 'Instagram message', stage: 'Qualified', time: '2m ago', tone: 'amber' },
  { name: 'Tariq A. (Dubai, UAE)', source: 'Website form', stage: 'New', time: '5m ago', tone: 'zinc' },
  { name: 'Liam K. (Toronto)', source: 'Phone call', stage: 'Booked', time: '12m ago', tone: 'emerald' },
];

const INDUSTRIES_DATA = [
  {
    name: 'Restaurants',
    summary: 'Automated WhatsApp menu ordering, instant table reservations, branch timing answers, and post-meal feedback.',
    outcome: 'Instant table & delivery orders 24/7',
  },
  {
    name: 'Clinics',
    summary: '24/7 patient appointment booking, doctor schedule checks, lab report FAQs, and WhatsApp reminder confirmations.',
    outcome: 'Up to 60% fewer missed clinic calls',
  },
  {
    name: 'Real estate',
    summary: 'Instant buyer qualification by budget & location on WhatsApp ads, automated brochure PDFs, and site visit scheduling.',
    outcome: 'Every ad lead responded in < 5 sec',
  },
  {
    name: 'E-commerce',
    summary: 'Shopify Plus & WooCommerce parcel lookup, instant sizing advice, abandoned cart recovery, and VIP WhatsApp support.',
    outcome: 'Higher checkouts & fewer tickets',
  },
  {
    name: 'Education',
    summary: 'Admissions inquiries, cohort schedules, program PDF delivery, and advisor call booking across international timezones.',
    outcome: 'Zero unanswered enrollment inquiries',
  },
  {
    name: 'Auto dealerships',
    summary: 'Test-drive scheduling, inventory spec lookup, trade-in lead capture, and service center reminders via AI voice & WhatsApp.',
    outcome: 'More booked showroom test drives',
  },
  {
    name: 'Fashion and retail',
    summary: 'Multi-item catalog browsing on Instagram DMs and WhatsApp, size recommendations, and exchange policy handling.',
    outcome: 'Faster checkouts across IG & WhatsApp',
  },
  {
    name: 'Consulting',
    summary: 'Smart discovery questionnaires, budget screening, and direct Google Calendar call booking before partners step in.',
    outcome: 'Pre-qualified calls only on your calendar',
  },
  {
    name: 'Manufacturing',
    summary: 'B2B RFQ intake, bulk dealer catalog replies, shipment status webhooks, and ERP CRM pipeline syncing.',
    outcome: 'Structured dealer inquiries 24/7',
  },
];

const WHY_HTM = [
  {
    icon: Globe,
    title: 'Multilingual & Timezone-Ready',
    desc: 'Fluent across English, Arabic, French, and Spanish—serving New York, London, Toronto, Dubai, and Riyadh round the clock.',
  },
  {
    icon: ShieldCheck,
    title: 'Official WhatsApp API',
    desc: 'Compliant Meta Cloud API architecture engineered for enterprise reliability, approved templates, and multi-agent escalation.',
  },
  {
    icon: DollarSign,
    title: 'Fixed Scope (USD / GBP / AED)',
    desc: 'Clear milestone pricing aligned to your business case—never open-ended hourly retainers or agency lock-in.',
  },
  {
    icon: Headphones,
    title: 'Direct Engineering Support',
    desc: 'Work directly with the automation engineers building your voice agents, bots, HubSpot/GoHighLevel CRM webhooks, and storefronts.',
  },
];

const PRICING_TIERS = [
  {
    name: 'Starter',
    tagline: 'Focused single-channel automation',
    desc: 'Ideal for launching a custom AI chatbot on your website or an official WhatsApp Cloud API FAQ & lead-capture assistant.',
    features: [
      'Custom website AI chatbot or WhatsApp AI bot',
      'Trained on your catalog, pricing & SOPs',
      'HubSpot / Google Sheets lead notifications',
      'English, Arabic & multilingual support',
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

const GLOBAL_CAPABILITIES = [
  {
    title: 'AI Automation Agency & Custom AI Software',
    desc: 'Done-for-you AI agency engineering, AI agent development, autonomous AI workflows, enterprise process automation, and AI consulting built cleanly around your internal team.',
    path: '/ai-chatbots/',
    tags: ['AI Agent Development', 'Autonomous Agents', 'AI Consulting'],
  },
  {
    title: 'Custom ChatGPT, Claude & RAG Chatbots',
    desc: 'Website AI chatbots, OpenAI GPT-4o assistants, knowledge-base RAG bots, and multilingual AI customer support resolving 78%+ of queries across SaaS, portals, and websites.',
    path: '/ai-chatbots/',
    tags: ['Custom AI Chatbot', 'ChatGPT Website Bot', 'RAG Support AI'],
  },
  {
    title: 'WhatsApp Cloud API & Social DM Automation',
    desc: 'Official WhatsApp Business API chatbot, WhatsApp order & appointment bots, Instagram DM automation, Messenger AI, and English + Arabic voice note responders.',
    path: '/whatsapp-chatbot/',
    tags: ['WhatsApp Cloud API', 'Instagram DM Bot', 'Appointment Booking'],
  },
  {
    title: '24/7 AI Voice Agents & Phone Receptionists',
    desc: 'Human-sounding inbound AI receptionist, outbound AI sales & appointment-confirmation calling bots, real-time transcription, and instant calendar scheduling.',
    path: '/ai-voice-agents/',
    tags: ['AI Voice Agent', 'AI Receptionist', 'Outbound AI Calls'],
  },
  {
    title: 'n8n, Make.com, Zapier & CRM Automation',
    desc: 'Self-hosted n8n workflows, Make.com scenarios, Zapier integrations, HubSpot, GoHighLevel, Salesforce, Zoho, Airtable & Google Sheets CRM automation, AI lead generation, and B2B cold email.',
    path: '/workflow-automation/',
    tags: ['n8n & Make.com', 'HubSpot / GHL CRM', 'AI Sales & Cold Email'],
  },
  {
    title: 'AI-Powered Websites & Global Markets',
    desc: 'Fast React & Next.js business websites, Shopify Plus & WooCommerce stores with built-in AI shopping assistants — tailored for the USA, UK, Canada, Dubai UAE, Saudi Arabia, Qatar & worldwide.',
    path: '/ai-web-development/',
    tags: ['Shopify / React AI', 'US • UK • Canada', 'Dubai • Saudi • Gulf'],
  },
];

function linkNav(e, path, onNavigate) {
  if (!onNavigate) return;
  e.preventDefault();
  onNavigate(path);
}

function sliderTrackStyle(val, min, max) {
  const pct = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
  return {
    background: `linear-gradient(90deg, #E11D48 0%, #EF4444 ${pct}%, #27272A ${pct}%, #27272A 100%)`,
  };
}

export default function PdfSections({ onOpenModal, onNavigate }) {
  // Interactive Cost Calculator State (Defaults reproduce exact $5,400 from ht.pdf Page 7)
  const [dailyMsgs, setDailyMsgs] = useState(30);
  const [latePct, setLatePct] = useState(30);
  const [buyPct, setBuyPct] = useState(10);
  const [avgSale, setAvgSale] = useState(200);

  // Interactive Industry Selector & FAQ State
  const [selectedIndustry, setSelectedIndustry] = useState(INDUSTRIES_DATA[0].name);
  const [activePipelineIdx, setActivePipelineIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  // Gently highlight Lead Pipeline rows so visitors see live CRM activity
  useEffect(() => {
    const id = setInterval(() => {
      setActivePipelineIdx((prev) => (prev + 1) % PIPELINE_SAMPLE.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  const monthlyLostSales = Math.round(
    30 * dailyMsgs * (latePct / 100) * (buyPct / 100) * avgSale
  );
  const formattedLost = `$${monthlyLostSales.toLocaleString('en-US')}`;
  const activeIndustryObj =
    INDUSTRIES_DATA.find((item) => item.name === selectedIndustry) || INDUSTRIES_DATA[0];

  return (
    <>
      {/* SECTION 2: Problem vs Solution (ht.pdf Page 2) */}
      <section className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl mb-10 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Late replies quietly cost you customers.
              </h2>
              <p className="mt-3 text-base sm:text-lg text-zinc-400 leading-relaxed">
                A customer who messages at night and hears back at noon has often already bought from someone else. Automation closes that gap.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal delay={40}>
              <div className="rounded-2xl bg-[#121215] border border-white/[0.08] p-6 sm:p-8 h-full">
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
            </Reveal>

            <Reveal delay={120}>
              <div
                className="htm-glow-featured rounded-2xl p-6 sm:p-8 border border-red-500/40 relative overflow-hidden h-full"
                style={{
                  background: 'linear-gradient(155deg, rgba(225,29,72,0.13) 0%, #121215 68%)',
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: Three Systems + 2x2 Engineering Grid (ht.pdf Pages 3-4) */}
      <section id="services" className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl mb-10 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Three systems that run your front desk.
              </h2>
              <p className="mt-3 text-base text-zinc-400">
                Built for reliability across customer support, AI lead generation, and automated sales pipelines—tailored by our AI automation agency for high-growth teams in the US, UK, Canada, UAE, and Gulf countries.
              </p>
            </div>
          </Reveal>

          <div className="space-y-4 mb-6">
            {CORE_SYSTEMS.map((sys, idx) => {
              const Icon = sys.icon;
              return (
                <Reveal key={sys.title} delay={idx * 70}>
                  <div className="htm-card p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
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
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SUPPORTING_SYSTEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 55}>
                  <a
                    href={item.path}
                    onClick={(e) => linkNav(e, item.path, onNavigate)}
                    className="htm-card p-6 block group h-full"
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
                      <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-red-400 group-hover:translate-x-1 transition-all" />
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: Four Steps (ht.pdf Page 4) */}
      <section id="how-it-works" className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl mb-10 sm:mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                From first call to live system in four steps.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 70}>
                <div className="htm-card p-6 sm:p-7 relative overflow-hidden h-full">
                  <div
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-red-500/80 via-rose-500/40 to-transparent"
                  />
                  <div className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-lg bg-red-600 text-white font-bold text-sm flex items-center justify-center shrink-0 shadow-[0_4px_14px_rgba(225,29,72,0.4)]">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1.5">{item.title}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Tracked Lead Pipeline (ht.pdf Pages 4-5) */}
      <section className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Every message becomes a tracked lead.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Whether prospects message via WhatsApp Business API, Instagram DM, website AI chatbot, or inbound phone calls, your CRM dashboard tracks every interaction live.
                </p>
              </div>
            </Reveal>

            <div className="space-y-4">
              {PIPELINE_STEPS.map((st, idx) => (
                <Reveal key={st.step} delay={idx * 65}>
                  <div className="flex items-start gap-3.5">
                    <span className="text-xs font-bold text-red-400 bg-red-500/10 border border-red-500/25 px-2 py-1 rounded-md shrink-0 mt-0.5">
                      {st.step}
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-white">{st.title}</h3>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-0.5 leading-relaxed">{st.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={100} className="lg:col-span-6">
            <div className="rounded-2xl bg-[#121215] border border-white/10 p-5 sm:p-6 shadow-2xl">
              <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.07]">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Lead pipeline</span>
                </div>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.05] text-zinc-400 border border-white/10">
                  Sample data
                </span>
              </div>

              <div className="space-y-2.5">
                {PIPELINE_SAMPLE.map((row, rIdx) => {
                  const isActive = activePipelineIdx === rIdx;
                  const pillClass =
                    row.tone === 'emerald'
                      ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                      : row.tone === 'amber'
                      ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                      : 'bg-white/[0.06] text-zinc-300 border-white/10';
                  return (
                    <button
                      key={row.name}
                      type="button"
                      onClick={() => setActivePipelineIdx(rIdx)}
                      className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#171217] border-red-500/40 shadow-[0_6px_20px_rgba(225,29,72,0.12)]'
                          : 'bg-[#0D0D10] border-white/[0.06] hover:border-white/15'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">{row.name}</div>
                        <div className="text-xs text-zinc-400 mt-0.5">
                          {row.source} • <span className="text-zinc-500">{row.time}</span>
                        </div>
                      </div>
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${pillClass}`}>
                        {row.stage}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-[11px] text-zinc-500">
                Names and entries above are examples.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 6: Interactive Industries & Why Businesses Choose HTM (ht.pdf Pages 5-6) */}
      <section className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
          <Reveal>
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                    Built for businesses that live on messaging.
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-zinc-400">
                    Click an industry below to see how HTM AI Automation handles inquiries, bookings, and sales across North America, the UK, Europe, and the Gulf.
                  </p>
                </div>
                <a
                  href="/industries/"
                  onClick={(e) => linkNav(e, '/industries/', onNavigate)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 hover:text-red-300 shrink-0"
                >
                  <span>See all industry blueprints</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="flex flex-wrap gap-2.5 mb-5">
                {INDUSTRIES_DATA.map((ind) => {
                  const selected = ind.name === selectedIndustry;
                  return (
                    <button
                      key={ind.name}
                      type="button"
                      onClick={() => setSelectedIndustry(ind.name)}
                      className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer border ${
                        selected
                          ? 'bg-red-600 border-red-500 text-white shadow-[0_6px_18px_rgba(225,29,72,0.35)]'
                          : 'bg-[#121215] border-white/10 hover:border-red-500/40 text-zinc-300 hover:text-white'
                      }`}
                    >
                      {ind.name}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Industry Blueprint Preview Box */}
              <div
                key={activeIndustryObj.name}
                className="htm-chat-bubble rounded-2xl bg-[#121215] border border-red-500/25 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{activeIndustryObj.name} Blueprint</span>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                    {activeIndustryObj.summary}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-500/12 border border-emerald-500/30 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {activeIndustryObj.outcome}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal && onOpenModal(`${activeIndustryObj.name} AI Automation`)
                    }
                    className="htm-btn-secondary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
                  >
                    Get demo
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Why HTM 2x2 Cards */}
          <div>
            <Reveal>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-8">
                Why businesses choose HTM.
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_HTM.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={idx * 65}>
                    <div className="htm-card p-6 flex items-start gap-4 h-full">
                      <div className="w-10 h-10 rounded-xl bg-red-500/12 border border-red-500/30 text-red-400 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-white mb-1">{item.title}</h3>
                        <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Interactive Slow Replies Cost Calculator (ht.pdf Pages 6-7) */}
      <section id="calculator" className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                How much are slow replies costing you?
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-zinc-400">
                Move the sliders below to estimate how much monthly revenue is slipping through late responses or missed calls.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <Reveal className="lg:col-span-7">
              <div className="rounded-2xl bg-[#121215] border border-white/[0.08] p-6 sm:p-8 space-y-6">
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
                    style={sliderTrackStyle(dailyMsgs, 5, 250)}
                    className="htm-slider"
                  />
                </div>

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
                    style={sliderTrackStyle(latePct, 5, 90)}
                    className="htm-slider"
                  />
                </div>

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
                    style={sliderTrackStyle(buyPct, 2, 50)}
                    className="htm-slider"
                  />
                </div>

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
                    style={sliderTrackStyle(avgSale, 20, 2000)}
                    className="htm-slider"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-5">
              <div
                className="htm-glow-featured rounded-2xl p-7 sm:p-8 border border-red-500/40 text-center sm:text-left"
                style={{
                  background: 'linear-gradient(155deg, rgba(225,29,72,0.18) 0%, #121215 70%)',
                }}
              >
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400 mb-3">
                  <Calculator className="w-4 h-4" />
                  <span>Estimated sales lost every month</span>
                </div>
                <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-3 tabular-nums">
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 8: Clear Scope & Pricing Tiers (ht.pdf Pages 7-8) */}
      <section id="pricing" className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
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
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING_TIERS.map((tier, idx) => (
              <Reveal key={tier.name} delay={idx * 75}>
                <div
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between relative h-full transition-transform duration-200 hover:-translate-y-1 ${
                    tier.recommended
                      ? 'htm-glow-featured border border-red-500/55 bg-[#151014]'
                      : 'border border-white/[0.08] bg-[#121215] hover:border-white/20'
                  }`}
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
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: Before You Book a Call FAQ Accordion (ht.pdf Pages 8-9, Synced with Schema) */}
      <section id="faq" className="py-16 sm:py-20 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Before you book a call.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-zinc-400">
                Clear answers about timeline, WhatsApp Cloud API compliance, n8n/Make workflows, pricing, and international support.
              </p>
            </div>
          </Reveal>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-xl bg-[#121215] border transition-colors overflow-hidden ${
                    isOpen ? 'border-red-500/35' : 'border-white/[0.08] hover:border-white/15'
                  }`}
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
                    <div className="htm-chat-bubble px-5 pb-5 pt-1 text-sm text-zinc-400 leading-relaxed border-t border-white/[0.05]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: Global AI Solutions & Worldwide Coverage Directory */}
      <section className="py-14 sm:py-16 bg-[#09090B] border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-red-400 mb-2">
                  Complete Engineering Stack & Global Markets
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Everything we automate across channels, tools, and regions.
                </h2>
              </div>
              <a
                href="/contact/"
                onClick={(e) => linkNav(e, '/contact/', onNavigate)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 hover:text-red-300 shrink-0"
              >
                <span>Request custom integration</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {GLOBAL_CAPABILITIES.map((cap, idx) => (
              <Reveal key={cap.title} delay={idx * 45}>
                <a
                  href={cap.path}
                  onClick={(e) => linkNav(e, cap.path, onNavigate)}
                  className="htm-card p-5 flex flex-col justify-between gap-4 h-full group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-base font-bold text-white group-hover:text-red-400 transition-colors leading-snug">
                        {cap.title}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-red-400 shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
                      {cap.desc}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.06]">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
