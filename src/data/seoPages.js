import { COMPANY_INFO, FAQS } from './companyData';

export const SITE_URL = 'https://htmaiautomation.com';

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
    title: 'HTM AI Automation — AI Automation Agency in Pakistan & Global',
    description:
      'Top AI automation agency in Pakistan (Karachi) & globally. WhatsApp AI chatbots, 24/7 voice agents, n8n workflows & web systems in 7–14 days.',
    keywords:
      'HTM AI Automation, AI automation agency, best AI automation agency, AI automation company, AI automation services, business automation agency, workflow automation agency, AI agent development company, autonomous AI agents, enterprise AI automation, AI consulting services, AI integration services, custom AI software development, custom AI chatbot for business, AI chatbot development company, ChatGPT chatbot for website, OpenAI GPT-4o chatbot, Claude AI business agent, RAG AI chatbot, multilingual AI chatbot, AI customer support chatbot, customer support automation, WhatsApp chatbot, WhatsApp AI agent, WhatsApp Business API chatbot, WhatsApp Cloud API automation, Instagram DM automation bot, omnichannel AI messaging, AI voice agent, AI receptionist, 24/7 AI call agent, inbound outbound AI phone agent, AI appointment booking bot, n8n automation expert, Make.com automation consultant, Zapier workflow automation, CRM automation, HubSpot automation, GoHighLevel AI automation, Zoho Salesforce workflow sync, AI lead generation automation, AI sales automation, AI SDR agent, AI email marketing automation, B2B cold email automation, AI powered website development, website with AI chatbot, ecommerce website with AI chatbot, Shopify WooCommerce AI chatbot, AI automation agency Pakistan, AI automation agency Karachi, AI automation agency Lahore Islamabad, AI automation agency Dubai UAE, AI automation agency UK USA Saudi Arabia Global, WhatsApp chatbot banwana hai, AI chatbot kitne mein banta hai, customer support automate kaise karein',
    badge: 'GLOBAL AI AUTOMATION AGENCY',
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
    title: 'AI Chatbot Development Pakistan & Global | HTM AI Automation',
    description:
      'Custom AI chatbot and AI agent development company in Pakistan & globally. ChatGPT website bots and AI software automating 78%+ support and CRM leads.',
    keywords:
      'AI chatbot development, AI chatbot development Pakistan, AI agent development company, autonomous AI agents, enterprise AI agents, AI chatbot automation agency, custom AI chatbot for business, ChatGPT chatbot for website, OpenAI GPT-4o assistant, Claude AI chatbot, RAG knowledge base bot, AI customer support chatbot, chatbot developer Karachi, AI software development, customer support automation, multilingual AI chatbot, SaaS AI assistant',
    badge: 'CUSTOM AI CHATBOT & AGENT ENGINEERING',
    h1: 'Custom AI Chatbot & AI Agent Development for Websites & Support',
    heroLead:
      'Deploy intelligent, brand-trained GPT-4o and Claude chatbots on your website, WhatsApp, and Instagram to answer questions accurately, qualify buyers, capture leads, and resolve 78%+ of customer support tickets automatically—without robotic scripts.',
    highlights: [
      { metric: '< 3 sec', label: 'Instant Response Speed' },
      { metric: '78%+', label: 'Support Tickets Deflected' },
      { metric: '24/7', label: 'Multilingual Coverage' },
      { metric: '5–7 Days', label: 'Typical Go-Live Time' },
    ],
    deliverables: [
      {
        title: 'Knowledge-Base RAG ChatGPT Bots',
        desc: 'Trained strictly on your catalogs, PDFs, pricing sheets, and policies so your AI never hallucinates and quotes exact numbers.',
      },
      {
        title: 'Website Lead Capture & Booking Widget',
        desc: 'High-converting branded website AI assistant that qualifies budget, collects contact details, and books Google/Calendly calls directly.',
      },
      {
        title: 'Omnichannel Support Automation',
        desc: 'Connects Website Chat, WhatsApp, Messenger, and Instagram DMs into one unified AI inbox with seamless human escalation.',
      },
      {
        title: 'Live Order & CRM Lookup Integration',
        desc: 'Connects directly with Shopify, WooCommerce, HubSpot, Firebase, and SQL databases so customers get real-time order updates.',
      },
    ],
    useCases: [
      'Customer Support Automate Kaise Karein: Instantly answer FAQs, refund policies, sizing, and tracking 24/7.',
      'High-Ticket Service Qualification: Ask 3–4 qualifying questions before booking calendar demos for founders.',
      'SaaS & Portal Onboarding: Walk new users through features and capture upgrade intent live.',
      'Global & Bilingual Support: Switch effortlessly between English, Urdu, Roman Urdu, and Arabic.',
    ],
    processNote:
      'Apne business ke liye AI chatbot banwana aasan hai: Share your website URL or product catalog during a free 30-minute audit, and our engineers deploy and connect your custom AI chatbot within 5–7 days.',
    serviceName: 'Custom AI Chatbot Development',
    faqs: [
      {
        question: 'How does a custom ChatGPT chatbot for website differ from basic rule bots?',
        answer:
          'Rule-based bots break as soon as a visitor asks an unexpected question. HTM AI Automation engineers RAG-powered AI agents (using OpenAI & Claude) that understand intent in multiple languages, reference your verified business docs, and update your CRM automatically.',
      },
      {
        question: 'Can you integrate an AI customer support chatbot into an existing website?',
        answer:
          'Yes! Whether your site runs on React, Next.js, WordPress, Shopify, Webflow, or custom HTML, our team embeds a fast, lightweight AI widget without slowing down your Core Web Vitals.',
      },
      {
        question: 'Can the chatbot pass conversations to our human team when needed?',
        answer:
          'Yes. Whenever a customer asks for a VIP discount or requests human assistance, the bot sends an instant alert to WhatsApp, Slack, or your email (such as tahir@htmaiautomation.com / htm69404@gmail.com) with the full conversation summary.',
      },
      {
        question: 'How long does custom AI chatbot development take?',
        answer:
          'A website & support AI chatbot typically goes live in 5 to 7 business days, including training on your business data and CRM webhook testing.',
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
    title: 'WhatsApp Chatbot Pakistan & Business API Bots | HTM AI',
    description:
      'Official WhatsApp Business API AI chatbot in Pakistan & globally. Replies in <3s in English & Urdu, understands voice notes & books calls 24/7.',
    keywords:
      'WhatsApp chatbot, WhatsApp chatbot Pakistan, WhatsApp AI agent, WhatsApp AI bot for business, official WhatsApp Business API chatbot, WhatsApp Cloud API automation, WhatsApp order booking bot, WhatsApp customer service automation, AI appointment booking bot, Instagram DM automation, Messenger AI bot, voice note AI chatbot, Roman Urdu WhatsApp bot, WhatsApp chatbot banwana hai Pakistan mein, WhatsApp automation UAE UK USA',
    badge: 'OFFICIAL META WHATSAPP CLOUD API',
    h1: 'Official WhatsApp Business API Chatbot & Appointment Booking Bot',
    heroLead:
      'Turn WhatsApp into your highest-converting sales and customer service channel. Our official WhatsApp Cloud API bots understand English, Urdu, Roman Urdu, and voice messages—qualifying leads in <10 seconds and booking appointments straight onto your calendar.',
    highlights: [
      { metric: '< 10s', label: 'Meta Ad to WhatsApp Reply' },
      { metric: 'Voice', label: 'Audio Note Understanding' },
      { metric: '100%', label: 'Official Meta Cloud API' },
      { metric: '24/7', label: 'Zero Missed Leads' },
    ],
    deliverables: [
      {
        title: 'Bilingual Roman Urdu & English NLP',
        desc: 'Reads real-world customer messages like "Bhai rate kya hai?" or audio voice notes and responds naturally like a trained sales rep.',
      },
      {
        title: 'AI Appointment Booking Bot',
        desc: 'Checks live slot availability on Google Calendar or Calendly and locks clinic visits, property viewings, or sales consultations automatically.',
      },
      {
        title: 'Product Catalogs & Order Capture',
        desc: 'Shares interactive WhatsApp buttons, product images, pricing PDFs, and logs confirmed COD/card orders directly to Google Sheets or Shopify.',
      },
      {
        title: 'Automated Follow-Up & Payment Chasers',
        desc: 'Sends polite compliant template reminders for abandoned carts, pending invoices, and upcoming appointments.',
      },
    ],
    useCases: [
      'Meta Click-to-WhatsApp Ads: Reply in 3 seconds while competitor agencies take 4+ hours.',
      'Clinic & Salon Scheduling: Automated booking, rescheduling, and 24-hour reminder pings.',
      'Real Estate & Property Inquiries: Share floor plans, payment schedules, and schedule site tours.',
      'E-Commerce Order Support: Automate delivery status, returns, and COD confirmation calls/messages.',
    ],
    processNote:
      'Agar aapko apne business ke liye WhatsApp chatbot banwana hai (Pakistan mein ya internationally), we handle full Meta Business verification, Cloud API setup, AI prompt engineering, and CRM connection turnkey.',
    serviceName: 'WhatsApp Business API AI Chatbot',
    faqs: [
      {
        question: 'Is your WhatsApp AI bot compliant with official Meta WhatsApp Business API rules?',
        answer:
          'Yes, 100%. We strictly build on the official Meta WhatsApp Business Cloud API so your business number remains safe, scalable, verified, and eligible for green/blue-tick verification—never risky unofficial browser hacks.',
      },
      {
        question: 'Can the WhatsApp chatbot understand voice notes and Roman Urdu?',
        answer:
          'Yes! Our system transcribes incoming WhatsApp voice notes automatically and understands Roman Urdu, Urdu script, English, and mixed phrasing effortlessly.',
      },
      {
        question: 'How does the AI appointment booking bot work on WhatsApp?',
        answer:
          'The bot checks your real-time calendar rules, offers available dates/times to the client on WhatsApp, collects their name and email, creates the calendar invite, and sends reminder notifications automatically.',
      },
      {
        question: 'What is the timeline to launch a WhatsApp Business AI chatbot?',
        answer:
          'Most businesses go live within 4 to 7 days once your Meta Business account and phone number are ready.',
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
    title: 'AI Voice Agent & AI Receptionist Call Agent | HTM AI',
    description:
      'Human-sounding AI voice agents, receptionists & call agents in Pakistan & globally (English & Urdu). Answer calls and book meetings 24/7.',
    keywords:
      'AI voice agent, AI voice agent Pakistan, 24/7 AI receptionist, AI call agent, AI calling agent, AI phone assistant, automated phone calling AI, conversational voice AI, AI appointment booking phone agent, inbound outbound AI call center automation, Vapi Retell Twilio AI voice bot, AI cold calling & COD confirmation agent',
    badge: 'SUB-600MS CONVERSATIONAL VOICE AI',
    h1: 'AI Voice Agents, AI Receptionist & 24/7 Automated AI Call Agents',
    heroLead:
      'Never leave a caller on hold or miss an after-hours inquiry again. HTM AI Automation engineers human-sounding inbound AI receptionists and outbound qualification call agents with natural accents, real-time interruption handling, and instant CRM sync.',
    highlights: [
      { metric: '< 600ms', label: 'Ultra-Low Response Latency' },
      { metric: '500+', label: 'Concurrent Simultaneous Calls' },
      { metric: '24/7', label: 'Zero Hold Time Reception' },
      { metric: '100%', label: 'Auto Call Transcripts & Sync' },
    ],
    deliverables: [
      {
        title: '24/7 AI Receptionist & Front Desk',
        desc: 'Answers every inbound business call politely, answers FAQs, routes VIP callers to managers, and schedules appointments live.',
      },
      {
        title: 'Outbound Lead Confirmation & Follow-Ups',
        desc: 'Calls new web leads within 30 seconds of form submission to verify interest, qualify budget, and book calendar demos.',
      },
      {
        title: 'Natural Barge-In & Bilingual Flow',
        desc: 'Listens dynamically, handles interruptions smoothly without talking over callers, and adapts tone in English and Urdu.',
      },
      {
        title: 'Call Recording, Summary & WhatsApp Ping',
        desc: 'Saves every recording and structured outcome directly into HubSpot, GoHighLevel, Google Sheets, and WhatsApp.',
      },
    ],
    useCases: [
      'Medical Clinics & Dental Practices: Answer 100% of patient calls and lock consultation slots immediately.',
      'Real Estate & Property Teams: Call new buyer inquiries instantly and verify budget & preferred locality.',
      'E-Commerce COD Verification: Automatically call Cash-on-Delivery orders to reduce fake orders and return losses.',
      'Restaurants & Hospitality: Take reservations over the phone even during busy dinner service.',
    ],
    processNote:
      'Want to hear a live AI receptionist voice demo? Book a 30-minute consultation or message us directly on WhatsApp +92 336 3925950.',
    serviceName: 'AI Voice Agents & AI Receptionist',
    faqs: [
      {
        question: 'Do HTM AI Automation voice agents sound robotic?',
        answer:
          'No. We engineer ultra-low-latency voice pipelines (<600ms turnaround) with natural breathing, pacing, interruption handling, and custom voice personas tailored to your brand.',
      },
      {
        question: 'How many phone calls can the AI call agent handle at once?',
        answer:
          'Unlike a human front desk limited to one call at a time, our cloud telephony AI architecture handles 500+ concurrent inbound and outbound calls simultaneously with zero busy signals.',
      },
      {
        question: 'Can the AI receptionist transfer calls to my human staff?',
        answer:
          'Yes! You can configure live warm transfers for urgent requests or VIP leads, complete with a whispered AI summary of what the caller needs.',
      },
      {
        question: 'Which phone numbers and CRM systems work with AI Voice Agents?',
        answer:
          'We integrate seamlessly with Twilio, Vonage, SIP trunks, local numbers, Google Calendar, HubSpot, GoHighLevel, Zoho, and custom APIs.',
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
    title: 'n8n, Make.com, Zapier & CRM Automation Company | HTM AI',
    description:
      'AI automation company in Pakistan & globally for n8n, Make.com, Zapier, AI lead generation, AI sales automation, and CRM sync. Save 40+ hours weekly.',
    keywords:
      'AI automation company, business automation services, workflow automation agency, business automation Pakistan, n8n automation expert, self-hosted n8n workflows, Make.com automation consultant, Zapier automation expert, CRM automation, HubSpot GoHighLevel Zoho Salesforce automation, Airtable Google Sheets automation, AI lead generation automation, AI sales automation, invoice OCR automation, custom API webhook ERP integration, done-for-you AI automation',
    badge: 'N8N • MAKE • ZAPIER • SALES & CRM AI',
    h1: 'AI Sales, Lead Generation, n8n, Make.com & CRM Business Automation',
    heroLead:
      'Eliminate repetitive copy-pasting between WhatsApp, forms, spreadsheets, invoices, Shopify, and your CRM. We architect fault-tolerant n8n, Make.com, Zapier, and custom API workflows that automate sales follow-ups, operations, and daily executive reporting.',
    highlights: [
      { metric: '85%+', label: 'Manual Tasks Eliminated' },
      { metric: '0.28s', label: 'Real-Time Webhook Sync' },
      { metric: '40+ hrs', label: 'Saved Per Team Weekly' },
      { metric: '99.9%', label: 'Monitored Uptime' },
    ],
    deliverables: [
      {
        title: 'Custom Self-Hosted n8n Workflows',
        desc: 'Run high-volume enterprise automations on private cloud servers with dramatically lower monthly software fees than SaaS per-task billing.',
      },
      {
        title: 'Make.com & Zapier Pipelines',
        desc: 'Connect 1,000+ apps cleanly—Google Workspace, HubSpot, GoHighLevel, Pipedrive, Slack, Notion, Stripe, and accounting tools.',
      },
      {
        title: 'AI Lead Generation & Sales Automation',
        desc: 'Instant webhook capture from Meta Lead Ads, Google Ads, LinkedIn, and website forms with AI scoring and instant WhatsApp outreach.',
      },
      {
        title: 'AI OCR Invoice, POS & ERP Sync',
        desc: 'Extract line items from PDF bills or receipts automatically, reconcile payments, and sync warehouse inventory with zero human errors.',
      },
    ],
    useCases: [
      'Sales Pipeline Autopilot: Never lose a lead—auto-assign reps, log call notes, and trigger multi-day follow-up sequences.',
      'Finance & Invoicing Automation: Auto-generate PDF invoices on closed deals and dispatch WhatsApp/email reminders.',
      'E-Commerce & Inventory Sync: Keep Shopify/WooCommerce stock synchronized with physical store POS and spreadsheets.',
      'Founder Daily Digests: Receive an 8:00 AM automated summary of yesterday’s leads, revenue, and open support tickets.',
    ],
    processNote:
      'Whether migrating costly Zapier zaps to self-hosted n8n or building an end-to-end CRM nervous system from scratch, our team delivers battle-tested workflows in 7–14 days.',
    serviceName: 'Workflow, n8n & CRM Automation',
    faqs: [
      {
        question: 'Why choose n8n automation over Zapier or Make.com?',
        answer:
          'Self-hosted n8n gives you full data privacy, unlimited workflow complexity, custom JavaScript/Python logic, and avoids expensive per-task pricing when scaling thousands of leads or messages per day. We build and maintain all three (n8n, Make.com, Zapier) depending on your stack.',
      },
      {
        question: 'Which CRMs do you integrate and automate?',
        answer:
          'We automate HubSpot, GoHighLevel, Zoho CRM, Salesforce, Pipedrive, Odoo, Airtable, Monday.com, Google Sheets, and custom MongoDB/PostgreSQL backends.',
      },
      {
        question: 'How fast does AI lead generation automation follow up with new ad leads?',
        answer:
          'Under 10 seconds! As soon as someone submits a Facebook, Instagram, Google, or website form, our webhook triggers an instant personalized WhatsApp + email message while their buying intent is highest.',
      },
      {
        question: 'Do you provide monitoring after workflows go live?',
        answer:
          'Yes. Every automation includes error-handling retries, fallback alerts, and dedicated 24/7 post-launch support.',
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
    title: 'AI-Powered Website & E-Commerce Chatbot Development | HTM AI',
    description:
      'Website development company in Karachi & globally building AI-powered websites & e-commerce stores with AI chatbot integration and top SEO.',
    keywords:
      'AI powered website development, website with AI chatbot, ecommerce website with AI chatbot, Shopify AI chatbot, WooCommerce AI support bot, custom React Next.js website development, website development company Karachi, business website with chatbot integration, AI website builder Pakistan, SaaS web application development, conversion optimization web agency',
    badge: 'NEXT-GEN WEB ARCHITECTURE + AI',
    h1: 'AI-Powered Business & E-Commerce Website Development with Chatbots',
    heroLead:
      'Most websites are silent digital brochures. HTM AI Automation builds lightning-fast, SEO-engineered websites, client portals, and e-commerce stores with native ChatGPT + WhatsApp AI assistants built in to convert visitors into booked revenue 24/7.',
    highlights: [
      { metric: '100/100', label: 'SEO & Speed Architecture' },
      { metric: 'Built-In', label: 'AI Sales Chatbot Ready' },
      { metric: '< 0.5s', label: 'Global Edge Load Speed' },
      { metric: 'Mobile', label: '100% Responsive Conversion UX' },
    ],
    deliverables: [
      {
        title: 'Business Websites with Chatbot Integration',
        desc: 'Modern, dark or light luxury web designs engineered for trust, technical Google SEO, schema markup, and instant AI lead capture.',
      },
      {
        title: 'E-Commerce Websites with AI Shopping Assistants',
        desc: 'Shopify, WooCommerce, or custom headless storefronts with AI product recommenders, live order-tracking chat, and WhatsApp cart recovery.',
      },
      {
        title: 'Custom Web Applications & Client Dashboards',
        desc: 'Full-stack React, Next.js, Node.js, MongoDB, and Firebase portals with role-based logins, Stripe billing, and real-time analytics.',
      },
      {
        title: 'Direct Lead-to-Email & CRM Routing',
        desc: 'Every form and AI conversation routes straight into your inbox, WhatsApp, Google Sheets, and sales CRM with zero lost inquiries.',
      },
    ],
    useCases: [
      'Service Agencies & Consultants: Authority site + interactive demo + instant AI calendar booking.',
      'Retail & E-Commerce Brands: 24/7 AI sizing/product guide boosting checkout conversion rates.',
      'Real Estate & Developers: Interactive listing portals with instant WhatsApp brochure delivery.',
      'Startups & SaaS Founders: Custom MVP web apps ready to scale globally.',
    ],
    processNote:
      'Need a high-converting website with built-in AI automation? We design, engineer, optimize SEO, connect your AI bots, and launch in 7–14 days.',
    serviceName: 'AI-Powered Website & E-Commerce Development',
    faqs: [
      {
        question: 'What makes an AI-powered website better than a traditional brochure website?',
        answer:
          'Instead of making visitors read endless pages or wait days for contact form replies, an AI-powered website greets visitors interactively, answers pricing/service questions in real time, recommends products, and pushes qualified leads directly to your WhatsApp and email.',
      },
      {
        question: 'Can you upgrade my existing business or e-commerce website with an AI chatbot?',
        answer:
          'Yes! We can either build a brand-new high-speed React/Next.js or Shopify site from scratch OR integrate a custom trained AI chatbot and WhatsApp workflow directly onto your existing website.',
      },
      {
        question: 'Are your websites optimized for Google SEO and mobile speed?',
        answer:
          'Yes. Every site includes pre-rendered semantic HTML, structured Schema.org JSON-LD, XML sitemaps, clean mobile-first UX, and compressed assets designed for top Core Web Vitals.',
      },
      {
        question: 'Do you support custom databases and payment gateways?',
        answer:
          'Yes. We regularly build backends using Node.js, Express, MongoDB Atlas, Google Firebase, PostgreSQL, Stripe, and local payment integrations.',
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
    title: 'AI Email Marketing & Cold Outreach Automation — HTM AI',
    description:
      'Autonomous B2B cold email outreach with AI personalization, SPF/DKIM/DMARC setup, 99%+ inbox deliverability & instant WhatsApp reply sync.',
    keywords:
      'AI email marketing automation, cold email automation, AI outreach agency, B2B lead generation automation, AI sales automation, AI SDR outbound agent, SPF DKIM DMARC deliverability setup, abandoned cart email & WhatsApp recovery',
    badge: '99.2% PRIMARY INBOX DELIVERABILITY',
    h1: 'AI Email Marketing & Autonomous B2B Cold Outreach Systems',
    heroLead:
      'Book predictable B2B meetings worldwide without manual prospecting or landing in spam folders. We engineer AI-personalized outreach infrastructure with domain warm-up, behavioral sequences, and instant warm-reply routing to WhatsApp & your CRM.',
    highlights: [
      { metric: '99.2%', label: 'Inbox Deliverability Setup' },
      { metric: '68%+', label: 'Targeted Open Rates' },
      { metric: '3.8x', label: 'Outbound Pipeline Yield' },
      { metric: 'Auto', label: 'SPF / DKIM / DMARC Config' },
    ],
    deliverables: [
      {
        title: 'Technical Deliverability Architecture',
        desc: 'Dedicated sending domains with properly authenticated SPF, DKIM, DMARC records and automated gradual warm-up.',
      },
      {
        title: 'AI Lead Enrichment & Hyper-Personalization',
        desc: 'Researches each prospect’s company and crafts natural, 1-to-1 opening lines—no obvious spam templates.',
      },
      {
        title: 'Behavioral Follow-Up Drip Engines',
        desc: 'Follows up politely across multi-step sequences based on opens, link clicks, and buyer persona.',
      },
      {
        title: 'Instant Warm-Lead Escalation',
        desc: 'Positive replies trigger immediate notifications to your WhatsApp, email inbox, and CRM deal stage.',
      },
    ],
    useCases: [
      'Export & Manufacturing Firms: Reach international wholesale buyers automatically across US, UK, EU & UAE.',
      'Software Houses & Agencies: Book daily B2B discovery calls with founders and marketing heads.',
      'B2B Logistics & Freight: Win recurring corporate shipping contracts via targeted cold outreach.',
    ],
    processNote:
      'Pair AI Email Outreach with our WhatsApp & AI Voice agents for an unstoppable omnichannel B2B growth machine.',
    serviceName: 'AI Email Marketing & Outreach',
    faqs: [
      {
        question: 'How do you keep AI cold outreach emails out of spam folders?',
        answer:
          'We isolate outreach on secondary sending domains, configure strict SPF/DKIM/DMARC DNS records, run automated inbox warm-ups, throttle daily send volume cleanly, and personalize copy per prospect with zero spam trigger phrasing.',
      },
      {
        question: 'Where do interested prospect replies go?',
        answer:
          'AI filters out auto-responders and unsubscribes, pushing interested warm replies immediately to your primary email, CRM pipeline, and WhatsApp for fast closing.',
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
    title: 'AI Chatbots for Restaurants, Clinics, Real Estate & E-Commerce',
    description:
      'Industry-tuned AI chatbots, WhatsApp bots & AI receptionists for Restaurants, Clinics, Real Estate agencies & E-Commerce stores worldwide.',
    keywords:
      'AI automation for real estate, AI chatbot for restaurant, AI chatbot for clinic, AI chatbot for real estate, AI chatbot for ecommerce, WhatsApp bot for medical clinics, real estate property AI qualification, restaurant table booking AI bot, AI for education & universities, AI for auto dealerships, AI for law firms accounting & manufacturing',
    badge: 'TAILORED INDUSTRY AI BLUEPRINTS',
    h1: 'AI Automation Solutions for Restaurants, Clinics, Real Estate & E-Commerce',
    heroLead:
      'Every industry loses revenue differently. HTM AI Automation deploys pre-engineered, industry-tuned AI chatbots, WhatsApp agents, AI callers, and CRM pipelines built specifically for high-volume vertical workflows worldwide.',
    highlights: [
      { metric: 'Real Estate', label: '24/7 Property & Site Visits' },
      { metric: 'Clinics', label: 'Auto Patient Scheduling' },
      { metric: 'E-Commerce', label: '78% Support Deflection' },
      { metric: 'Restaurants', label: 'Instant Table & Orders' },
    ],
    deliverables: [
      {
        title: 'Real Estate & Property Developers',
        desc: 'Qualifies buyer budgets, shares plot maps/floor plans & payment schedules on WhatsApp, schedules site visits, and prevents broker lead leakage.',
      },
      {
        title: 'Medical Clinics, Hospitals & Aesthetics',
        desc: 'Answers treatment/consultation fees, books doctor appointments 24/7, handles rescheduling, and sends automated WhatsApp/Voice reminders to cut no-shows.',
      },
      {
        title: 'Restaurants, Cafes & Cloud Kitchens',
        desc: 'Accepts table reservations, shares digital menus, answers branch locations/timings, collects delivery orders, and pushes them directly to kitchen/POS.',
      },
      {
        title: 'E-Commerce & Retail Stores',
        desc: 'Recommends products, automates Shopify/WooCommerce order tracking & courier status lookups, verifies COD orders, and recovers abandoned carts.',
      },
      {
        title: 'Education Institutes & Coaching Centers',
        desc: 'Handles admission inquiries, shares fee structures & syllabi automatically, and books counseling calls in English and Roman Urdu.',
      },
      {
        title: 'Auto Dealerships & B2B Supply Chains',
        desc: 'Answers inventory/specs queries instantly, schedules test drives or factory inspections, and automates invoice chasing & daily ERP digests.',
      },
    ],
    useCases: [
      'No Missed Peak Inquiries: Handle 100+ simultaneous DMs during festive sales, dinner rush, or ad campaigns.',
      'Zero Fake COD Returns: Automated WhatsApp + AI Voice confirmation calls verify real buyer intent before dispatch.',
      'Bilingual Local & Global Fluency: Converse smoothly with overseas diaspora investors (US/UK/UAE) and local customers in Urdu or English.',
    ],
    processNote:
      'Select your industry on a Free 30-Minute Discovery Call and see live working demos customized for your sector.',
    serviceName: 'Industry-Specific AI Automation',
    faqs: [
      {
        question: 'Can one AI chatbot handle restaurant menus, orders, and table reservations together?',
        answer:
          'Yes! Your WhatsApp & website bot shares interactive menus, notes dietary customizations, confirms table availability, and routes confirmed orders directly to your staff sheet or POS.',
      },
      {
        question: 'How do clinics use AI chatbots without making patients wait?',
        answer:
          'Our clinic AI agent immediately answers doctor timings, consultation fees, and location queries, lets patients pick an open appointment slot on WhatsApp, and sends an automated confirmation & reminder.',
      },
      {
        question: 'How does real estate AI qualification increase property sales?',
        answer:
          'Property buyers message multiple agencies at once. Because our WhatsApp AI responds in under 6 seconds with brochures, pricing, and calendar slots—plus calls high-budget leads automatically—your agents lock viewings before competitors even open the message.',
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
    title: 'AI Chatbot & Automation Cost, Timeline & ROI — HTM AI',
    description:
      'How much does an AI chatbot cost? Explore transparent milestone pricing, 7–14 day timelines & ROI estimates for websites, WhatsApp bots & ERPs.',
    keywords:
      'AI chatbot cost, AI chatbot kitne mein banta hai Pakistan, AI automation agency pricing, WhatsApp chatbot price, custom AI chatbot quote',
    badge: 'TRANSPARENT MILESTONE PRICING',
    h1: 'AI Chatbot & Business Automation Pricing, Timelines & ROI Guide',
    heroLead:
      'No bloated SaaS subscriptions or vague hourly billing. Every HTM AI Automation build starts with a 100% free 30-minute ROI audit where we map your workflow bottlenecks and provide a fixed, transparent milestone quote.',
    highlights: [
      { metric: 'Free', label: '30-Min Architecture Audit' },
      { metric: 'Fixed', label: 'Zero Hidden Fees Quote' },
      { metric: '3.5x', label: 'Average 90-Day ROI' },
      { metric: '7–14 Days', label: 'Fast Production Launch' },
    ],
    deliverables: [
      {
        title: 'Starter AI Chatbot Setup (3–7 Days)',
        desc: 'Ideal for businesses needing a custom Website ChatGPT Bot or Official WhatsApp AI Assistant trained on FAQs, catalog, and lead capture into Sheets/Email.',
      },
      {
        title: 'Growth Sales & CRM Pipeline (7–10 Days)',
        desc: 'Includes Official WhatsApp AI + Meta/Web Lead Instant Reply (<10s) + Automated Appointment Booking + HubSpot / GoHighLevel CRM two-way sync.',
      },
      {
        title: 'AI Voice Agent + Omnichannel Stack (10–14 Days)',
        desc: 'Human-sounding inbound/outbound AI Voice Receptionist paired with WhatsApp, AI Email Outreach, and automated billing follow-ups.',
      },
      {
        title: 'Enterprise Custom ERP & Web System (2–4 Weeks)',
        desc: 'Full bespoke React/Next.js web platform or e-commerce store + n8n automation backbone connecting POS, inventory, HR, accounting, and WhatsApp reporting.',
      },
    ],
    useCases: [
      'AI Chatbot Kitne Mein Banta Hai? Pricing depends purely on the number of channels (Website, WhatsApp, Voice) and integrations (Shopify, CRM, ERP). We quote fairly for both growing local businesses in PKR and international enterprises in USD.',
      'Payback Period Under 30–60 Days: Replacing 40+ hours/week of repetitive manual chat replies and saving lost leads usually pays for the entire build in month one.',
      'You Own Your Infrastructure: We connect to your WhatsApp Business API, your n8n/database, and your domain—no permanent vendor lock-in.',
    ],
    processNote:
      'Book your Free 30-Minute ROI & Architecture Audit today—or message us your requirements on WhatsApp (+92 336 3925950) or tahir@htmaiautomation.com / htm69404@gmail.com for a same-day estimate.',
    serviceName: 'AI Automation & Chatbot Packages',
    faqs: [
      {
        question: 'AI chatbot kitne mein banta hai aur kitna time lagta hai?',
        answer:
          'Simple custom website ya WhatsApp AI chatbot 3 se 7 din mein ready ho jata hai. Pricing aapke features aur integrations (jaise WhatsApp Cloud API, Google Sheets, CRM, ya Shopify sync) par depend karti hai—hum free 30-minute audit mein aapko exact fixed quote aur ROI breakdown dete hain.',
      },
      {
        question: 'Are there recurring agency lock-in fees?',
        answer:
          'We build clean, documented systems connected directly to your accounts. After initial engineering delivery, you only pay standard usage API costs (like OpenAI/Meta WhatsApp/hosting), plus optional monthly support & SLA optimization if desired.',
      },
      {
        question: 'Do you accept both Pakistani and International clients?',
        answer:
          'Yes! We work globally across the USA, UK, UAE, Saudi Arabia, Europe, and Pakistan (Karachi, Lahore, Islamabad) with flexible milestone billing.',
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
    title: 'Contact HTM AI Automation | Free AI Audit & WhatsApp Desk',
    description:
      'Contact HTM AI Automation at tahir@htmaiautomation.com, htm69404@gmail.com, or WhatsApp +92 336 3925950 for a free 30-min AI audit.',
    keywords:
      'Contact HTM AI Automation, tahir@htmaiautomation.com, htm69404@gmail.com, AI automation agency contact Pakistan, book AI chatbot consultation, WhatsApp chatbot inquiry',
    badge: '24/7 CONSULTATION & INQUIRY DESK',
    h1: 'Contact HTM AI Automation — Book Your Free Workflow Audit',
    heroLead:
      'Fill out the Contact Us form below or reach us directly via our official domain email (tahir@htmaiautomation.com), Gmail (htm69404@gmail.com), or 24/7 WhatsApp. Our engineering team responds within minutes with an actionable automation plan.',
    serviceName: 'AI Automation Consultation & Support',
    faqs: [
      {
        question: 'What happens after I submit the Contact Us form on htmaiautomation.com?',
        answer:
          'Your inquiry is delivered directly to tahir@htmaiautomation.com and htm69404@gmail.com with your workflow requirements and contact details. Our senior automation consultant contacts you via email or WhatsApp to schedule your free 30-minute consultation.',
      },
      {
        question: 'Which email and WhatsApp numbers are best for urgent business inquiries?',
        answer:
          'Email our official business inbox tahir@htmaiautomation.com or support Gmail htm69404@gmail.com, or message WhatsApp directly on +92 336 3925950.',
      },
      {
        question: 'Do you work with international clients outside Pakistan?',
        answer:
          'Yes! While we proudly serve businesses in Karachi, Lahore, and Islamabad, we engineer AI chatbots, voice agents, n8n workflows, and web systems for clients worldwide across the USA, UK, UAE, Saudi Arabia, and Europe.',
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
        { '@type': 'Country', name: 'United Arab Emirates' },
        { '@type': 'Country', name: 'Saudi Arabia' },
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'Country', name: 'Australia' },
        { '@type': 'Country', name: 'Singapore' },
        { '@type': 'Country', name: 'Pakistan' },
        { '@type': 'City', name: 'New York' },
        { '@type': 'City', name: 'London' },
        { '@type': 'City', name: 'Dubai' },
        { '@type': 'City', name: 'Riyadh' },
        { '@type': 'City', name: 'Karachi' },
        { '@type': 'City', name: 'Lahore' },
        { '@type': 'City', name: 'Islamabad' },
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Karachi',
        addressRegion: 'Sindh',
        addressCountry: 'PK',
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+923363925950',
          contactType: 'sales',
          email: COMPANY_INFO.email,
          availableLanguage: ['English', 'Urdu'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+923363925950',
          contactType: 'customer support',
          email: COMPANY_INFO.secondaryEmail,
          availableLanguage: ['English', 'Urdu'],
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
        'AI Automation Agency Services',
        'Business Process Automation',
        'Custom AI Chatbot Development',
        'Autonomous AI Agents',
        'Enterprise AI Agent Development',
        'Retrieval-Augmented Generation (RAG) Chatbots',
        'OpenAI GPT-4o & Claude Integrations',
        'WhatsApp Business Cloud API Chatbots',
        'WhatsApp Order & Appointment Bots',
        'Instagram DM & Messenger AI Automation',
        'AI Voice Agents & Calling Bots',
        '24/7 AI Phone Receptionists',
        'Inbound & Outbound Voice AI',
        'n8n Self-Hosted Workflow Automation',
        'Make.com & Zapier Automation Pipelines',
        'CRM Automation (HubSpot, GoHighLevel, Salesforce, Zoho, Pipedrive)',
        'AI Lead Generation & AI SDR Sales Automation',
        'AI Email Marketing & Cold Outreach Infrastructure',
        'AI-Powered React & Next.js Website Development',
        'Shopify & WooCommerce AI Shopping & Support Chatbots',
        'AI Automation for Real Estate, Medical Clinics, Restaurants & E-Commerce',
        'Custom API Webhooks & Enterprise ERP Synchronization',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: COMPANY_INFO.name,
      alternateName: ['HTM AI', 'htmaiautomation.com'],
      description:
        'Global AI Automation Agency building custom AI chatbots, WhatsApp Cloud API bots, AI voice agents, n8n workflows, CRM automations & high-speed websites.',
      inLanguage: ['en', 'ur'],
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
      areaServed: 'Worldwide',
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
