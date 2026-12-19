import { COMPANY_INFO, FAQS } from './companyData';

export const SITE_URL = 'https://htmaiautomation.com';

// Permanent 301 redirect mapping preserving previously indexed historical URLs
export const LEGACY_REDIRECTS = {
  '/ai-automation-and-website-development-company-pakistan.html': '/ai-web-development/',
  '/ai-automation-and-website-development-company-pakistan/': '/ai-web-development/',
  '/blog-whatsapp-ai-chatbots-karachi/': '/whatsapp-chatbot/',
};

export function normalizePath(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  const rawClean = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
  if (rawClean.endsWith('.html')) {
    return LEGACY_REDIRECTS[rawClean] || '/';
  }
  const normalized = rawClean === '/' ? '/' : `${rawClean}/`;
  return LEGACY_REDIRECTS[normalized] || normalized;
}

export const SEO_ROUTES = [
  {
    id: 'home',
    path: '/',
    navLabel: 'Home',
    shortLabel: 'Overview',
    priority: '1.0',
    changefreq: 'weekly',
    title: 'HTM AI Automation — AI Automation Agency (US, UK, Canada & Gulf)',
    description:
      'AI automation agency for US, UK, Canada & Gulf teams. Official WhatsApp AI bots, 24/7 voice agents, n8n & CRM pipelines built in 7–14 days.',
    keywords:
      'HTM AI Automation, AI automation agency, best AI automation agency USA, AI automation agency UK, AI automation agency Canada, AI automation agency Dubai UAE, AI automation agency Saudi Arabia Riyadh Qatar Gulf GCC, AI automation company, business automation agency, AI agent development company, autonomous AI agents, custom AI chatbot development, ChatGPT chatbot for website, OpenAI GPT-4o Claude agent, RAG AI chatbot, customer support automation, WhatsApp AI agent, WhatsApp Business API chatbot, WhatsApp Cloud API automation, Instagram DM automation bot, AI voice agent, 24/7 AI receptionist, AI calling agent, inbound outbound AI phone agent, AI appointment booking bot, n8n automation expert, Make.com automation consultant, Zapier workflow automation, CRM automation HubSpot GoHighLevel Salesforce, AI lead generation, AI sales automation, AI SDR agent, AI email marketing automation, B2B cold email automation, AI powered website development, ecommerce website with AI chatbot Shopify WooCommerce',
    badge: 'US • UK • CANADA • GULF AI AUTOMATION',
    h1: 'AI Automation Agency for Custom Chatbots, Voice Agents & Web Systems',
    heroLead: '',
    serviceName: 'AI Automation, Chatbots, Voice Agents & Web Systems',
    faqs: FAQS,
  },
  {
    id: 'ai-chatbots',
    path: '/ai-chatbots/',
    navLabel: 'AI Chatbots',
    shortLabel: 'Custom AI Chatbots',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Custom AI Chatbot & Agent Agency | US, UK, Canada & UAE | HTM',
    description:
      'Custom AI chatbot & AI agent development for US, UK, Canada & Gulf companies. ChatGPT & Claude bots automating 78%+ support & CRM leads.',
    keywords:
      'custom AI chatbot development, AI agent development agency, ChatGPT chatbot for website, OpenAI GPT-4o business assistant, Claude AI chatbot, RAG knowledge base bot, AI customer support chatbot, AI chatbot agency USA UK Canada, AI chatbot development Dubai UAE Saudi Arabia, multilingual Arabic English AI chatbot, SaaS AI assistant',
    badge: 'CUSTOM AI CHATBOT & AGENT ENGINEERING',
    h1: 'Custom AI Chatbot & AI Agent Development for Websites & Support',
    heroLead:
      'Deploy intelligent, brand-trained GPT-4o and Claude chatbots across your website, WhatsApp, and Instagram to answer questions accurately, qualify high-ticket buyers, capture leads, and resolve 78%+ of customer support tickets automatically across US, UK, Canadian, and Gulf markets.',
    highlights: [
      { metric: '< 3 sec', label: 'Instant Response Speed' },
      { metric: '78%+', label: 'Support Tickets Deflected' },
      { metric: '24/7', label: 'English, Arabic & More' },
      { metric: '5–7 Days', label: 'Typical Go-Live Time' },
    ],
    deliverables: [
      {
        title: 'Knowledge-Base RAG ChatGPT & Claude Agents',
        desc: 'Trained strictly on your catalogs, PDFs, pricing sheets, and policies so your AI quotes exact figures and never fabricates terms.',
      },
      {
        title: 'Website Lead Capture & Calendar Booking Widget',
        desc: 'High-converting branded AI sales assistant that qualifies buyer budget, collects verified work emails, and books Calendly / Cal.com calls automatically.',
      },
      {
        title: 'Omnichannel Support Automation',
        desc: 'Connects Website Chat, WhatsApp, Instagram DMs, and Messenger into one unified AI inbox with seamless team escalation.',
      },
      {
        title: 'Live Order & CRM Lookup Integration',
        desc: 'Connects directly with Shopify Plus, WooCommerce, HubSpot, Salesforce, GoHighLevel, and SQL backends for real-time order and account status.',
      },
    ],
    useCases: [
      'Customer Support Deflection: Instantly answer FAQs, refund terms, sizing, and order tracking 24/7 across timezones.',
      'High-Ticket B2B Qualification: Screen enterprise prospects on budget, timeline, and use case before booking founder calendar slots.',
      'SaaS & Portal Onboarding: Walk trial signups through features and surface upgrade intent to sales reps live.',
      'Cross-Border Multilingual Fluency: Switch effortlessly between US/UK English, Modern Standard Arabic, French, and Spanish.',
    ],
    processNote:
      'Share your website URL or product catalog during a free 30-minute discovery call, and our engineers deploy and connect your custom AI chatbot within 5–7 days.',
    serviceName: 'Custom AI Chatbot Development',
    faqs: [
      {
        question: 'How does a custom ChatGPT or Claude chatbot differ from standard template bots?',
        answer:
          'Decision-tree widgets frustrate buyers whenever questions deviate from fixed buttons. HTM AI Automation engineers RAG-powered AI agents that understand natural intent, reference your verified company documents, respect guardrails, and push structured data into your CRM automatically.',
      },
      {
        question: 'Can you integrate an AI customer support chatbot into our existing site or Shopify store?',
        answer:
          'Yes! Whether your stack runs on React, Next.js, Webflow, WordPress, Shopify Plus, or HubSpot CMS, we embed a lightweight, zero-bloat AI widget engineered to keep Core Web Vitals crisp.',
      },
      {
        question: 'Can the chatbot escalate high-value deals to human sales reps?',
        answer:
          'Yes. Whenever a buyer asks for custom enterprise pricing or requests a human specialist, the bot alerts Slack, Microsoft Teams, WhatsApp, or your inbox with the full conversation summary.',
      },
      {
        question: 'How fast does custom AI chatbot development launch?',
        answer:
          'Most website and customer support AI chatbots go live within 5 to 7 business days, including knowledge ingestion, tone tuning, and CRM webhook testing.',
      },
    ],
  },
  {
    id: 'whatsapp-chatbot',
    path: '/whatsapp-chatbot/',
    navLabel: 'WhatsApp AI',
    shortLabel: 'WhatsApp Business Bots',
    priority: '0.95',
    changefreq: 'weekly',
    title: 'WhatsApp Business API & AI Bots | UAE, UK, US & Gulf | HTM',
    description:
      'Official WhatsApp Business API AI chatbots for Dubai, Saudi Arabia, UK, US & Canada. Reply in <3s in English & Arabic, transcribe audio & book 24/7.',
    keywords:
      'WhatsApp Business API chatbot, WhatsApp Cloud API automation, WhatsApp AI agent Dubai UAE, WhatsApp chatbot Saudi Arabia Qatar Gulf, WhatsApp AI bot UK US Canada, official WhatsApp AI booking bot, Arabic English WhatsApp chatbot, voice note AI chatbot, Instagram DM automation, omnichannel AI messaging',
    badge: 'OFFICIAL META WHATSAPP CLOUD API',
    h1: 'Official WhatsApp Business API Chatbot & Appointment Booking Bot',
    heroLead:
      'Convert high-intent leads across Dubai, Abu Dhabi, Riyadh, London, Toronto, and Miami on WhatsApp. Our official Meta Cloud API bots converse fluently in English, Arabic, French, and global languages—transcribing voice notes and booking qualified appointments in under 10 seconds.',
    highlights: [
      { metric: '< 10s', label: 'Meta Ad to WhatsApp Reply' },
      { metric: 'Voice', label: 'Audio Note Understanding' },
      { metric: '100%', label: 'Official Meta Cloud API' },
      { metric: '24/7', label: 'English & Arabic Support' },
    ],
    deliverables: [
      {
        title: 'Multilingual English, Arabic & Voice-Note NLP',
        desc: 'Reads real buyer questions and incoming audio voice notes, replying naturally in English, Gulf/Standard Arabic, French, or Spanish.',
      },
      {
        title: 'AI Appointment & Calendar Booking Bot',
        desc: 'Checks live slot availability on Google Calendar, Cal.com, or GoHighLevel and locks property viewings, clinic visits, or sales calls automatically.',
      },
      {
        title: 'Interactive Catalogs, Quotes & Payment Links',
        desc: 'Shares WhatsApp product catalogs, property floor plans, pricing PDFs, and Stripe payment or booking links inside chat.',
      },
      {
        title: 'Compliant Template Follow-Ups',
        desc: 'Sends Meta-approved reminders for abandoned checkouts, upcoming appointments, and quiet pipeline leads.',
      },
    ],
    useCases: [
      'Click-to-WhatsApp Meta Ads (Dubai, UK, Gulf): Engage property, clinic, and luxury buyers in under 5 seconds.',
      'Clinic & MedSpa Scheduling: Automated consultation booking, rescheduling, and 24-hour reminder pings.',
      'Real Estate Brokerages: Instant brochure PDFs, off-plan specs, budget screening, and tour scheduling.',
      'D2C E-Commerce Support: Automate shipment tracking, size help, and order confirmation in seconds.',
    ],
    processNote:
      'We handle Meta Business Manager verification, Cloud API setup, multilingual AI prompt engineering, and direct CRM synchronization end-to-end.',
    serviceName: 'WhatsApp Business API AI Chatbot',
    faqs: [
      {
        question: 'Is your WhatsApp AI bot compliant with official Meta WhatsApp Business API rules?',
        answer:
          'Yes, 100%. Every system is engineered strictly on the official Meta WhatsApp Cloud API so your business number remains compliant, reliable, and eligible for official verified badge status.',
      },
      {
        question: 'Can the WhatsApp chatbot understand voice notes and Arabic alongside English?',
        answer:
          'Yes! Incoming voice notes are automatically transcribed in real time, and our agents converse naturally across English, Arabic, French, Spanish, and regional phrasing.',
      },
      {
        question: 'How does automated appointment booking work inside WhatsApp?',
        answer:
          'The bot checks your real-time calendar rules across timezones (EST, GMT, GST), presents open slots to the client in WhatsApp, collects their name and email, sends the calendar invite, and schedules automated reminders.',
      },
      {
        question: 'How quickly can we launch an official WhatsApp Cloud API AI agent?',
        answer:
          'Most businesses go live within 4 to 7 business days once Meta Business verification and phone registration are ready.',
      },
    ],
  },
  {
    id: 'ai-voice-agents',
    path: '/ai-voice-agents/',
    navLabel: 'Voice AI',
    shortLabel: 'AI Voice & Call Agents',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'AI Voice Agent & 24/7 Receptionist | US, UK, Canada & UAE',
    description:
      'Human-sounding AI voice agents, 24/7 AI receptionists & outbound call agents for US, UK, Canada & Gulf teams. Zero missed calls & instant CRM sync.',
    keywords:
      'AI voice agent, 24/7 AI receptionist USA UK Canada, AI calling agent Dubai UAE, automated inbound phone AI, outbound AI sales calls, conversational voice AI, AI appointment booking phone bot, Vapi Retell Twilio AI voice agent, healthcare dental real estate AI receptionist',
    badge: 'SUB-600MS CONVERSATIONAL VOICE AI',
    h1: 'AI Voice Agents, AI Receptionist & 24/7 Automated AI Call Agents',
    heroLead:
      'Never lose high-value inbound callers in New York, London, Toronto, or Dubai to voicemail again. HTM AI Automation engineers human-sounding AI phone receptionists and outbound qualification callers with sub-600ms latency, live interruption handling, and instant CRM sync.',
    highlights: [
      { metric: '< 600ms', label: 'Ultra-Low Voice Latency' },
      { metric: '500+', label: 'Concurrent Live Calls' },
      { metric: '24/7', label: 'Zero Voicemail Drop-Off' },
      { metric: '100%', label: 'Transcript & CRM Sync' },
    ],
    deliverables: [
      {
        title: '24/7 Inbound AI Phone Receptionist',
        desc: 'Answers every business call in clear American, British, Canadian, or Arabic accents, handles FAQs, routes VIP callers, and books appointments live.',
      },
      {
        title: 'Speed-to-Lead Outbound Calling Agent',
        desc: 'Calls new web or ad form leads within 30 seconds of submission to qualify budget, confirm availability, and book sales demos automatically.',
      },
      {
        title: 'Natural Turn-Taking & Accent Adaptation',
        desc: 'Handles caller interruptions gracefully, adjusts cadence, and confirms names, phone numbers, and dates accurately.',
      },
      {
        title: 'Call Recording, Summary & CRM Dispatch',
        desc: 'Logs every call recording, transcript, sentiment tag, and booking straight into HubSpot, Salesforce, GoHighLevel, or Slack.',
      },
    ],
    useCases: [
      'Medical, Dental & MedSpa Clinics (US/UK/UAE): Answer 100% of patient calls during peak hours and fill open consultation slots.',
      'Real Estate & Home Services (HVAC, Plumbing, Roofing): Capture emergency and buyer calls after hours with instant job booking.',
      'High-Ticket B2B & SaaS Agencies: Call inbound form submissions within 30 seconds to lock discovery calls.',
      'Restaurants & Hospitality: Take table bookings and catering inquiries over the phone during busy service.',
    ],
    processNote:
      'Want to hear a live US, UK, or Gulf AI receptionist voice sample? Book a 30-minute consultation or message us directly on WhatsApp +92 336 3925950.',
    serviceName: 'AI Voice Agents & AI Receptionist',
    faqs: [
      {
        question: 'Do your AI voice agents sound robotic or awkward on phone calls?',
        answer:
          'No. We build sub-600ms conversational voice pipelines with realistic pacing, natural turn-taking, interruption handling, and voice profiles tailored to US, UK, Canadian, or Gulf audiences.',
      },
      {
        question: 'How many phone calls can the AI receptionist answer at the same time?',
        answer:
          'Cloud telephony enables 500+ concurrent inbound and outbound calls simultaneously—eliminating hold music and missed-call revenue loss during ad spikes.',
      },
      {
        question: 'Can the AI call agent transfer calls to a live manager or clinic front desk?',
        answer:
          'Yes! Warm transfers route qualified callers straight to your office extension or mobile line along with an instant structured summary.',
      },
      {
        question: 'Which phone systems and CRMs integrate cleanly?',
        answer:
          'We integrate with Twilio, Vonage, RingCentral, SIP trunks, US/UK/CA/UAE local numbers, Google Calendar, HubSpot, Salesforce, GoHighLevel, and ServiceTitan.',
      },
    ],
  },
  {
    id: 'workflow-automation',
    path: '/workflow-automation/',
    navLabel: 'Workflow & CRM',
    shortLabel: 'n8n & CRM Automation',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'n8n, Make, Zapier & CRM Automation | US, UK, Canada & Gulf',
    description:
      'Done-for-you n8n workflows, Make.com, Zapier & HubSpot/Salesforce/GoHighLevel CRM automation for US, UK, Canada & Gulf teams. Save 40+ hrs weekly.',
    keywords:
      'n8n automation expert, n8n workflow agency USA UK Canada UAE, Make.com automation consultant, Zapier automation expert, CRM automation, HubSpot AI automation, GoHighLevel automation expert, Salesforce workflow integration, Airtable Google Sheets automation, AI lead generation, AI sales automation, Stripe Xero QuickBooks automation',
    badge: 'N8N • MAKE • ZAPIER • SALES & CRM AI',
    h1: 'AI Sales, Lead Generation, n8n, Make.com & CRM Workflow Automation',
    heroLead:
      'Eliminate manual copy-pasting across leads, proposals, invoices, Shopify, Slack, and your CRM. HTM AI Automation architects fault-tolerant n8n, Make.com, Zapier, and custom API workflows engineered to save fast-moving US, UK, Canadian, and Gulf teams 40+ hours every week.',
    highlights: [
      { metric: '85%+', label: 'Manual Tasks Eliminated' },
      { metric: '0.28s', label: 'Real-Time Webhook Sync' },
      { metric: '40+ hrs', label: 'Saved Per Team Weekly' },
      { metric: '99.9%', label: 'Monitored Uptime' },
    ],
    deliverables: [
      {
        title: 'Private Self-Hosted n8n Enterprise Workflows',
        desc: 'Run high-volume AI and API pipelines on private servers with full data control and dramatically lower software costs than Zapier task tiers.',
      },
      {
        title: 'Make.com & Zapier Revenue Stacks',
        desc: 'Reliable integrations linking Typeform, HubSpot, Salesforce, GoHighLevel, Pipedrive, Notion, Slack, Stripe, Xero, and QuickBooks.',
      },
      {
        title: 'AI Lead Generation & Sales Automation',
        desc: 'Sub-10-second capture from Meta Lead Ads, Google Ads, and LinkedIn Forms with AI enrichment, scoring, and instant multi-channel outreach.',
      },
      {
        title: 'AI Document Parsing, Invoicing & ERP Sync',
        desc: 'Extract line items from PDF invoices and contracts automatically, reconcile Stripe/Xero entries, and trigger executive Slack alerts.',
      },
    ],
    useCases: [
      'Revenue Operations Autopilot: Auto-enrich inbound leads, assign territory reps (US/UK/UAE), log call notes, and schedule follow-ups.',
      'Finance & Contract Automation: Auto-generate DocuSign / PandaDoc agreements and Stripe invoices the moment a deal moves stages.',
      'E-Commerce Operations Sync: Keep Shopify Plus stock, fulfillment webhooks, and support tickets synchronized live.',
      'Executive Daily Digests: Automated 8:00 AM Slack/email snapshots of closed revenue, pipeline velocity, and open support queues.',
    ],
    processNote:
      'Whether migrating high-bill Zapier zaps to self-hosted n8n or building an end-to-end HubSpot/GoHighLevel automation engine from scratch, we ship in 7–14 days.',
    serviceName: 'Workflow, n8n & CRM Automation',
    faqs: [
      {
        question: 'Why migrate complex agency or SaaS workflows from Zapier to self-hosted n8n?',
        answer:
          'Self-hosted n8n provides complete data control, custom JavaScript/Python nodes, native AI Agent chains, and predictable flat infrastructure cost instead of escalating per-task SaaS fees. We engineer across n8n, Make.com, and Zapier depending on your goals.',
      },
      {
        question: 'Which CRMs and billing platforms do you integrate?',
        answer:
          'We automate HubSpot, GoHighLevel, Salesforce, Zoho CRM, Pipedrive, Monday.com, Airtable, Stripe, Xero, QuickBooks, DocuSign, and custom PostgreSQL/MongoDB APIs.',
      },
      {
        question: 'How fast does speed-to-lead automation reply to new Meta or Google Ads?',
        answer:
          'Under 10 seconds. Webhook triggers immediately qualify the prospect over WhatsApp, SMS, or email while ad buying intent is highest.',
      },
      {
        question: 'Do workflows include error monitoring and ongoing support?',
        answer:
          'Yes. Every production pipeline includes retry logic, dead-letter error notifications, clear documentation, and post-launch optimization.',
      },
    ],
  },
  {
    id: 'ai-web-development',
    path: '/ai-web-development/',
    navLabel: 'Web Systems',
    shortLabel: 'AI-Powered Websites',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'AI-Powered Websites & Shopify Chatbots | US, UK, UAE | HTM AI',
    description:
      'High-converting AI-powered React, Next.js & Shopify websites for US, UK, Canadian & Gulf brands. Built-in AI chatbots, top SEO & CRM sync.',
    keywords:
      'AI powered website development, business website with AI chatbot, ecommerce website with AI chatbot, Shopify Plus AI chatbot, WooCommerce AI assistant, custom React Next.js agency US UK Canada Dubai UAE, SaaS web app development, Core Web Vitals technical SEO agency',
    badge: 'NEXT-GEN WEB ARCHITECTURE + AI',
    h1: 'AI-Powered Business & E-Commerce Website Development with Chatbots',
    heroLead:
      'Static brochure sites leak ad spend. HTM AI Automation engineers lightning-fast React, Next.js, and Shopify experiences built for US, UK, Canadian, and Gulf brands—with integrated AI sales chatbots, instant calendar booking, and technical Google SEO baked in from day one.',
    highlights: [
      { metric: '99+', label: 'Speed & Technical SEO' },
      { metric: 'Built-In', label: 'AI Sales Chatbot Ready' },
      { metric: '< 0.5s', label: 'Global CDN Edge Load' },
      { metric: 'CRM Sync', label: 'Every Form & Chat Logged' },
    ],
    deliverables: [
      {
        title: 'Conversion-Focused Business Websites + AI Chatbot',
        desc: 'Modern editorial dark/light web interfaces engineered for buyer trust, international SEO, structured Schema.org, and interactive AI lead capture.',
      },
      {
        title: 'Shopify & E-Commerce Stores with AI Assistants',
        desc: 'Custom storefronts featuring 24/7 AI product advisors, instant parcel tracking chat, and automated cart recovery sequences.',
      },
      {
        title: 'Custom SaaS Dashboards & Client Portals',
        desc: 'Full-stack React, Next.js, Node.js, PostgreSQL, and MongoDB client portals with Stripe subscriptions and automated onboarding.',
      },
      {
        title: 'Zero-Leak Lead Routing to CRM & Email',
        desc: 'Every website form and AI chat transcript routes straight into HubSpot, GoHighLevel, Slack, WhatsApp, and team mailboxes.',
      },
    ],
    useCases: [
      'Consultancies & B2B Agencies (NYC, London, Dubai): Authority website + interactive ROI calculator + instant AI calendar booking.',
      'D2C & Retail Brands (US, UK, GCC): 24/7 AI sizing and product concierge lifting checkout conversion.',
      'Luxury Real Estate Developers: High-speed property showcases with WhatsApp AI brochure delivery and viewing booking.',
      'SaaS Founders: Clean production MVPs and marketing sites built to rank and convert globally.',
    ],
    processNote:
      'We design, engineer, optimize technical SEO, wire your AI chatbots and CRM webhooks, and launch in 7–14 days.',
    serviceName: 'AI-Powered Website & E-Commerce Development',
    faqs: [
      {
        question: 'Why choose an AI-powered website instead of a conventional template site?',
        answer:
          'Visitors hate digging through long pages or waiting 24 hours for email forms. An AI-powered site answers pricing and scope questions immediately, demonstrates value interactively, and routes ready buyers straight onto your calendar and CRM.',
      },
      {
        question: 'Can you upgrade our existing Webflow, WordPress, or Shopify website with AI?',
        answer:
          'Yes! We can either build a brand-new ultra-fast Next.js/React build from scratch OR embed our custom trained AI chatbot, CRM webhooks, and WhatsApp automation into your current site.',
      },
      {
        question: 'Are your builds optimized for international Google SEO and Core Web Vitals?',
        answer:
          'Yes. We ship pre-rendered semantic HTML, clean canonical/hreflang architecture, Schema.org JSON-LD, XML sitemaps, compressed assets, and accessible responsive layouts.',
      },
      {
        question: 'Do you support Stripe billing, CRMs, and multi-currency international flows?',
        answer:
          'Yes. We regularly integrate Stripe, Apple/Google Pay via Shopify, HubSpot, Salesforce, GoHighLevel, Firebase, and custom Node/Python backends.',
      },
    ],
  },
  {
    id: 'ai-email-marketing',
    path: '/ai-email-marketing/',
    navLabel: 'Email AI',
    shortLabel: 'AI Cold Email & Funnels',
    priority: '0.85',
    changefreq: 'weekly',
    title: 'B2B AI Cold Email & Outreach Agency | US, UK, Canada & UAE',
    description:
      'Autonomous B2B AI cold email outreach for US, UK, Canada & Gulf markets. Verified SPF/DKIM/DMARC deliverability, sequences & CRM sync.',
    keywords:
      'AI email marketing automation, B2B cold email automation US UK Canada, automated outbound SDR agency, AI lead generation outreach, SPF DKIM DMARC deliverability setup, abandoned cart email recovery',
    badge: '99.2% PRIMARY INBOX DELIVERABILITY',
    h1: 'AI Email Marketing & Autonomous B2B Cold Outreach Systems',
    heroLead:
      'Book predictable B2B sales meetings across the USA, UK, Canada, and Gulf markets without manual SDR busywork or landing in spam folders. We build AI-personalized outreach engines with multi-domain warm-up, behavioral follow-ups, and instant CRM sync.',
    highlights: [
      { metric: '99.2%', label: 'Inbox Deliverability Setup' },
      { metric: '68%+', label: 'Targeted Open Rates' },
      { metric: '3.8x', label: 'Outbound Pipeline Yield' },
      { metric: 'Auto', label: 'SPF / DKIM / DMARC Config' },
    ],
    deliverables: [
      {
        title: 'Dedicated Outbound Deliverability Infrastructure',
        desc: 'Isolated secondary sending domains authenticated with SPF, DKIM, DMARC, custom tracking domains, and automated warm-up.',
      },
      {
        title: 'AI Prospect Research & Personalization',
        desc: 'Enriches company profiles and generates natural, context-aware 1-to-1 emails tailored to US, UK, and GCC decision-makers.',
      },
      {
        title: 'Behavioral Follow-Up Drip Engines',
        desc: 'Smart multi-step sequences adapting automatically based on opens, clicks, and buyer persona.',
      },
      {
        title: 'Instant Warm-Reply Routing',
        desc: 'Filters out-of-office bounces cleanly and pushes interested prospect replies straight to HubSpot, Slack, email, and WhatsApp.',
      },
    ],
    useCases: [
      'B2B Agencies & SaaS Teams (US / UK / CA): Generate consistent discovery calls with funded founders and VPs.',
      'Dubai & GCC Trading / Logistics Firms: Win corporate procurement contracts across UAE, Saudi Arabia, and Europe.',
      'E-Commerce Lifecycle Flows: Personalized Klaviyo/Shopify win-back and post-purchase retention automation.',
    ],
    processNote:
      'Combine AI Email Outreach with AI Voice Receptionists and WhatsApp Cloud API agents for complete multi-channel revenue velocity.',
    serviceName: 'AI Email Marketing & Outreach',
    faqs: [
      {
        question: 'How do you keep B2B cold outreach emails out of Google & Microsoft spam folders?',
        answer:
          'We isolate sending onto dedicated secondary domains, enforce strict SPF/DKIM/DMARC authentication, warm mailboxes gradually, throttle daily send velocity cleanly, and craft genuine conversational copy.',
      },
      {
        question: 'How are positive replies handled once prospects respond?',
        answer:
          'Our AI classifier separates auto-replies from real interest and pushes hot conversations straight into your CRM pipeline, email inbox, and WhatsApp for fast closing.',
      },
    ],
  },
  {
    id: 'industries',
    path: '/industries/',
    navLabel: 'Industries',
    shortLabel: 'Industry Solutions',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'AI Automation: Real Estate, Clinics & E-Commerce | US, UK, UAE',
    description:
      'Industry-tuned AI chatbots, 24/7 voice receptionists & CRM pipelines for Real Estate, Clinics, Restaurants & E-Commerce in US, UK, Canada & Gulf.',
    keywords:
      'AI automation for real estate US UK Dubai, AI receptionist for medical dental clinics, restaurant AI booking bot, AI chatbot for Shopify ecommerce, education coaching AI automation, auto dealership AI lead bot, B2B consulting AI automation',
    badge: 'TAILORED INDUSTRY AI BLUEPRINTS',
    h1: 'AI Automation Solutions for Real Estate, Clinics, Restaurants & E-Commerce',
    heroLead:
      'Every sector leaks revenue differently. HTM AI Automation deploys industry-tuned AI chatbots, official WhatsApp agents, AI phone receptionists, and CRM pipelines built specifically for high-growth teams across the USA, UK, Canada, UAE, Saudi Arabia, and Qatar.',
    highlights: [
      { metric: 'Real Estate', label: '24/7 Tours & Buyer Screening' },
      { metric: 'Clinics', label: 'Zero Missed Patient Calls' },
      { metric: 'E-Commerce', label: '78% Support Deflection' },
      { metric: 'Hospitality', label: 'Instant Table & Orders' },
    ],
    deliverables: [
      {
        title: 'Real Estate Brokerages & Property Developers (US, UK, Dubai, Riyadh)',
        desc: 'Qualifies buyer budgets and timelines 24/7, delivers floor plans & payment plans instantly, and books on-site or virtual viewings automatically.',
      },
      {
        title: 'Medical, Dental, MedSpa & Aesthetics Clinics',
        desc: 'Answers treatment FAQs and consultation rates, eliminates missed patient calls with a 24/7 AI receptionist, and sends WhatsApp/SMS appointment reminders.',
      },
      {
        title: 'Restaurants, Cafes & Hospitality Groups',
        desc: 'Handles table reservations, private event inquiries, digital menu questions, and delivery routing automatically even during peak dinner rush.',
      },
      {
        title: 'E-Commerce & D2C Retail Brands (Shopify Plus / WooCommerce)',
        desc: 'Recommends products live, resolves parcel-tracking tickets in <3 seconds, and recovers abandoned checkouts via automated email and WhatsApp.',
      },
      {
        title: 'Education Institutes, Coaching & SaaS Onboarding',
        desc: 'Handles admissions/cohort inquiries, delivers syllabi, qualifies applicants, and books advisor calls cleanly across international timezones.',
      },
      {
        title: 'Auto Dealerships, Home Services & B2B Agencies',
        desc: 'Schedules showroom test drives or service calls, logs qualified leads directly into GoHighLevel/HubSpot, and triggers automated quote follow-ups.',
      },
    ],
    useCases: [
      'Capture After-Hours International Buyers: Convert weekend and cross-timezone inquiries across EST, GMT, and GST seamlessly.',
      'Slash Front-Desk Bottlenecks: Handle 100+ simultaneous calls and chat conversations during ad launches and seasonal promotions.',
      'Multilingual Cross-Border Fluency: Switch effortlessly between English, Arabic, French, and Spanish.',
    ],
    processNote:
      'Pick your industry on a Free 30-Minute Discovery Call and inspect working live prototypes tailored to your exact workflows.',
    serviceName: 'Industry-Specific AI Automation',
    faqs: [
      {
        question: 'Can a single AI setup handle restaurant reservations, private dining, and menu questions?',
        answer:
          'Yes! Your phone, website, and WhatsApp AI agent handles menu and allergen questions, checks table capacity, and logs confirmed reservations directly for your host team.',
      },
      {
        question: 'How do medical and aesthetics clinics cut no-shows and missed calls?',
        answer:
          'Patients never hit voicemail. Our 24/7 AI voice and chat agents book consultation slots directly onto your calendar and trigger automated 24-hour WhatsApp/SMS confirmation reminders.',
      },
      {
        question: 'Why do Dubai, UK, and US real estate brokerages automate lead qualification with HTM?',
        answer:
          'High-intent property buyers contact multiple agencies simultaneously. Responding in under 10 seconds with brochures, specs, and calendar links locks scheduled viewings before competitors pick up.',
      },
    ],
  },
  {
    id: 'pricing',
    path: '/pricing/',
    navLabel: 'Pricing & ROI',
    shortLabel: 'Cost & ROI Guide',
    priority: '0.85',
    changefreq: 'weekly',
    title: 'AI Automation & Chatbot Pricing (USD / GBP / AED) | HTM AI',
    description:
      'Transparent fixed-milestone pricing & 7–14 day timelines for AI chatbots, WhatsApp bots, voice agents & n8n CRM systems in US, UK, Canada & Gulf.',
    keywords:
      'AI chatbot pricing USA UK Canada UAE, AI automation agency pricing, AI receptionist cost, WhatsApp Business API bot cost, n8n Make development quote, fixed milestone AI development',
    badge: 'TRANSPARENT MILESTONE PRICING',
    h1: 'AI Chatbot & Business Automation Pricing, Timelines & ROI Guide',
    heroLead:
      'No bloated retainers or unpredictable hourly surprises. Every HTM AI Automation build starts with a free 30-minute workflow & ROI audit where we map your bottlenecks and deliver a clear fixed-milestone quote in USD, GBP, CAD, or AED.',
    highlights: [
      { metric: 'Free', label: '30-Min Architecture Audit' },
      { metric: 'Fixed', label: 'Transparent Milestone Scope' },
      { metric: '3.5x', label: 'Target 90-Day ROI' },
      { metric: '7–14 Days', label: 'Typical Production Launch' },
    ],
    deliverables: [
      {
        title: 'Starter Package — Single-Channel AI Assistant (3–7 Days)',
        desc: 'Focused website AI chatbot or Official WhatsApp Cloud API lead-capture assistant trained on your pricing, FAQs, and email/CRM alerts.',
      },
      {
        title: 'Growth Package — Full AI Front Desk + CRM (7–10 Days)',
        desc: 'Official WhatsApp + Instagram/Web AI sales agent, custom CRM pipeline dashboard, automated calendar booking, and n8n/Make workflow syncing.',
      },
      {
        title: 'AI Voice Agent + Omnichannel Stack (10–14 Days)',
        desc: '24/7 inbound/outbound AI voice receptionist paired with multi-channel chat, speed-to-lead calling, and automated follow-ups.',
      },
      {
        title: 'Custom Enterprise Web & ERP Automation (2–4 Weeks)',
        desc: 'Bespoke React/Next.js web application or Shopify store + self-hosted n8n automation connecting Stripe, HubSpot, Salesforce, and internal databases.',
      },
    ],
    useCases: [
      'Month-One Payback Potential: Reclaiming 40+ hours/week of manual support and capturing after-hours leads frequently covers project investment in the very first month.',
      'Full Infrastructure Ownership: Deployed cleanly on your domains, your Meta Business account, your CRM, and your private server—zero agency lock-in.',
      'Multi-Currency Milestone Billing: Flexible invoicing in USD, GBP, CAD, EUR, and AED/SAR.',
    ],
    processNote:
      'Book your Free 30-Minute Discovery Call or email tahir@htmaiautomation.com / htm69404@gmail.com for a written system blueprint and fixed quote within 24 hours.',
    serviceName: 'AI Automation & Chatbot Packages',
    faqs: [
      {
        question: 'How is pricing structured for US, UK, Canadian, and Gulf projects?',
        answer:
          'We scope each build upfront into clear fixed-price milestones rather than vague hourly billing. Once we review your channels (Web, WhatsApp, Voice) and CRM/Shopify stack on a free 30-minute audit call, you receive a written scope, timeline, and fixed USD/GBP/CAD/AED quote.',
      },
      {
        question: 'Do we have to pay permanent monthly lock-in fees?',
        answer:
          'No. Everything is built cleanly on accounts and workflows you own. Beyond standard third-party API usage (such as OpenAI, Anthropic, or Twilio), ongoing support/optimization retainers are completely optional.',
      },
      {
        question: 'What timezones do you align with for kickoff calls and delivery?',
        answer:
          'Our engineering desk aligns daily with US Eastern/Pacific, UK GMT/BST, Canadian timezones, and UAE/Saudi GST/AST business hours.',
      },
    ],
  },
  {
    id: 'contact',
    path: '/contact/',
    navLabel: 'Contact Us',
    shortLabel: 'Contact Us',
    priority: '0.9',
    changefreq: 'weekly',
    title: 'Contact HTM AI Automation — US, UK, Canada & Gulf Desk',
    description:
      'Contact HTM AI Automation (tahir@htmaiautomation.com, htm69404@gmail.com, WhatsApp +92 336 3925950) for US, UK, Canada & Gulf AI automation audits.',
    keywords:
      'Contact HTM AI Automation, hire AI automation agency USA UK Canada Dubai UAE, book free AI automation audit, tahir@htmaiautomation.com, htm69404@gmail.com',
    badge: '24/7 INTERNATIONAL CONSULTATION DESK',
    h1: 'Contact HTM AI Automation — Book Your Free Workflow Audit',
    heroLead:
      'Partner with our international AI engineering team across the US, UK, Canada, and Gulf markets. Every inquiry delivers straight to tahir@htmaiautomation.com and htm69404@gmail.com, with rapid replies aligned to EST, GMT, and GST hours.',
    serviceName: 'AI Automation Consultation & Support',
    faqs: [
      {
        question: 'What happens after I submit the Contact Us form?',
        answer:
          'Your inquiry routes immediately to tahir@htmaiautomation.com and htm69404@gmail.com with your workflow goals and stack details. An automation architect follows up fast via email or WhatsApp to schedule your free 30-minute discovery call.',
      },
      {
        question: 'Which email and WhatsApp channels reach the team fastest?',
        answer:
          'Email our official business desk at tahir@htmaiautomation.com (and htm69404@gmail.com) or message WhatsApp directly on +92 336 3925950 for immediate priority assistance.',
      },
      {
        question: 'Do you support timezone-aligned onboarding for US, UK, Canada, and Gulf companies?',
        answer:
          'Yes! All discovery calls, Slack/WhatsApp engineering channels, and sprint handoffs are scheduled directly during your local business hours across North America, the UK, Europe, and the GCC.',
      },
    ],
  },
];

export function getRouteConfig(pathname) {
  const norm = normalizePath(pathname);
  return SEO_ROUTES.find((r) => r.path === norm) || SEO_ROUTES[0];
}

export function buildSchemaGraph(pathname = '/') {
  const route = getRouteConfig(pathname);
  const canonical = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
  const isHome = route.id === 'home';

  const breadcrumbItems = isHome
    ? [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` }]
    : [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: route.shortLabel, item: canonical },
      ];

  const graph = [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': `${SITE_URL}/#organization`,
      name: COMPANY_INFO.name,
      alternateName: ['HTM AI', 'HTM Automation', 'htmaiautomation.com'],
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/htm-logo-512.png`,
        width: 512,
        height: 512,
      },
      image: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/htm-banner.jpg`,
        width: 1200,
        height: 630,
      },
      description: COMPANY_INFO.description,
      telephone: '+923363925950',
      email: COMPANY_INFO.email,
      priceRange: '$$',
      areaServed: [
        { '@type': 'Place', name: 'Worldwide' },
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'United Kingdom' },
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'Country', name: 'United Arab Emirates' },
        { '@type': 'Country', name: 'Saudi Arabia' },
        { '@type': 'Country', name: 'Qatar' },
        { '@type': 'Country', name: 'Kuwait' },
        { '@type': 'Country', name: 'Bahrain' },
        { '@type': 'Country', name: 'Oman' },
        { '@type': 'City', name: 'New York' },
        { '@type': 'City', name: 'Los Angeles' },
        { '@type': 'City', name: 'Austin' },
        { '@type': 'City', name: 'London' },
        { '@type': 'City', name: 'Toronto' },
        { '@type': 'City', name: 'Dubai' },
        { '@type': 'City', name: 'Abu Dhabi' },
        { '@type': 'City', name: 'Riyadh' },
        { '@type': 'City', name: 'Doha' },
      ],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+923363925950',
          contactType: 'sales',
          email: COMPANY_INFO.email,
          areaServed: ['US', 'GB', 'CA', 'AE', 'SA', 'QA', 'KW', 'BH', 'OM'],
          availableLanguage: ['English', 'Arabic'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+923363925950',
          contactType: 'customer support',
          email: COMPANY_INFO.secondaryEmail,
          areaServed: ['US', 'GB', 'CA', 'AE', 'SA', 'QA', 'KW', 'BH', 'OM'],
          availableLanguage: ['English', 'Arabic'],
        },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
      ],
      sameAs: [
        'https://www.instagram.com/htmautomation/',
        'https://wa.me/923363925950',
      ],
      knowsAbout: [
        'AI Automation Agency Services (US, UK, Canada & Gulf)',
        'Business Process Automation',
        'Custom AI Chatbot Development',
        'Autonomous AI Agents',
        'Enterprise AI Agent Development',
        'Retrieval-Augmented Generation (RAG) Chatbots',
        'OpenAI GPT-4o & Claude Integrations',
        'WhatsApp Business Cloud API Chatbots',
        'Instagram DM & Messenger AI Automation',
        'AI Voice Agents & Calling Bots',
        '24/7 AI Phone Receptionists',
        'Inbound & Outbound Voice AI',
        'n8n Self-Hosted Workflow Automation',
        'Make.com & Zapier Automation Pipelines',
        'CRM Automation (HubSpot, GoHighLevel, Salesforce, Zoho, Pipedrive)',
        'AI Lead Generation & AI SDR Sales Automation',
        'AI Email Marketing & B2B Cold Outreach Infrastructure',
        'AI-Powered React & Next.js Website Development',
        'Shopify Plus & WooCommerce AI Shopping & Support Chatbots',
        'AI Automation for Real Estate, Medical Clinics, Restaurants & E-Commerce',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: COMPANY_INFO.name,
      alternateName: ['HTM AI', 'htmaiautomation.com'],
      description:
        'International AI Automation Agency serving US, UK, Canada & Gulf businesses with custom AI chatbots, WhatsApp Cloud API bots, 24/7 voice agents, n8n workflows & web systems.',
      inLanguage: ['en', 'ar'],
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': route.id === 'contact' ? 'ContactPage' : 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: route.title,
      description: route.description,
      inLanguage: 'en',
      dateModified: new Date().toISOString().split('T')[0],
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/htm-banner.jpg`,
      },
      breadcrumb: { '@id': `${canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: breadcrumbItems,
    },
    {
      '@type': 'Service',
      '@id': `${canonical}#service`,
      name: route.serviceName,
      provider: { '@id': `${SITE_URL}/#organization` },
      serviceType: route.serviceName,
      description: route.description,
      areaServed: ['United States', 'United Kingdom', 'Canada', 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Worldwide'],
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      mainEntity: route.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    },
  ];

  // Add OfferCatalog ONLY on homepage where core AI automation systems are visibly rendered
  if (isHome) {
    graph[0].hasOfferCatalog = { '@id': `${SITE_URL}/#catalog` };
    graph.push({
      '@type': 'OfferCatalog',
      '@id': `${SITE_URL}/#catalog`,
      name: 'HTM AI Automation Services',
      itemListElement: SEO_ROUTES.filter((r) => r.id !== 'home').map((r, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}${r.path}`,
        name: r.serviceName,
        description: r.description,
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
