// 100% Original Finora Brand Content & Structured Data

export const BRAND = {
  name: 'Finora',
  tagline: 'Smart EMI Security Solution',
  legalName: 'Finora Financial Technologies Pvt. Ltd.',
  domain: 'finora.in',
  email: 'hello@finora.in',
  supportEmail: 'support@finora.in',
  phone: '+91 88826 53043',
  whatsappNumber: '918882653043',
  address: 'Level 9, Tower B, FinTech Park, Sector 62, Bengaluru, Karnataka 560103',
  playStoreUrl: 'https://play.google.com/store',
};

export const ARCHITECTURE_STATS = [
  {
    value: '60s',
    label: 'Counter Binding',
    detail: 'Zero-touch QR & IMEI onboarding during unboxing',
  },
  {
    value: '< 3s',
    label: 'Cloud Unlock SLA',
    detail: 'Instant handset release upon UPI webhook confirmation',
  },
  {
    value: '3-Tier',
    label: 'Channel Hierarchy',
    detail: 'Unified governance across lenders, distributors & stores',
  },
  {
    value: '24/7',
    label: 'SOS Continuity',
    detail: 'Emergency dialing stays open under every policy state',
  },
];

export const FINORA_MODULES = [
  {
    id: 'pulse-ledger',
    badge: 'Ledger Intelligence',
    title: 'Pulse Ledger',
    tagline: 'Every installment contract, reconciled in real time.',
    description:
      'Replace fragmented spreadsheets with a live settlement ledger. Monitor cleared dues, upcoming billing cycles, and configurable grace windows across single stores or regional networks.',
    highlight: 'Auto-reconciles UPI, card, and cash counter receipts',
    tone: 'cobalt',
  },
  {
    id: 'aegis-engine',
    badge: 'Policy Enforcement',
    title: 'Aegis Lock Engine',
    tagline: 'Respectful safeguards that lift the moment dues clear.',
    description:
      'When an installment crosses its grace buffer, Finora displays a clean payment prompt on the handset. Once settled, full device functionality resumes automatically in seconds.',
    highlight: 'Zero store visits required for customer unlocking',
    tone: 'navy',
  },
  {
    id: 'nudge-studio',
    badge: 'Preventive Recovery',
    title: 'Nudge Studio',
    tagline: 'Proactive reminders before an account turns overdue.',
    description:
      'Dispatch friendly 72-hour and 24-hour pre-due notices via on-device banners, WhatsApp, and SMS—each carrying a verified one-tap payment link.',
    highlight: 'Eliminates manual follow-up phone calls from store staff',
    tone: 'amber',
  },
  {
    id: 'imei-vault',
    badge: 'Hardware Integrity',
    title: 'IMEI Vault',
    tagline: 'Cryptographic binding with zero-tamper guardrails.',
    description:
      'Anchor credit terms directly to hardware IMEI identifiers, deter unauthorized factory resets, and monitor SIM-swap events while safeguarding personal customer privacy.',
    highlight: 'Strict compliance: private photos & chats stay untouched',
    tone: 'light',
  },
  {
    id: 'bridge-api',
    badge: 'System Connectivity',
    title: 'Bridge API',
    tagline: 'Built to plug straight into NBFCs & retail ERPs.',
    description:
      'Stream repayment webhooks, synchronize loan origination IDs, and automate key provisioning across your existing billing or lending software via signed REST endpoints.',
    highlight: 'Webhook event delivery with cryptographic signatures',
    tone: 'light',
  },
  {
    id: 'audit-shield',
    badge: 'Enterprise Trust',
    title: 'Audit Shield',
    tagline: 'Bank-grade controls from enrollment to NOC release.',
    description:
      'Enforce role-scoped permissions between store owners and counter executives, track immutable action logs, and trigger automatic release once the final EMI settles.',
    highlight: 'Permanent policy removal upon final contract closure',
    tone: 'light',
  },
];

export const CREDIT_LOOP_PHASES = [
  {
    phase: '01',
    id: 'bind',
    label: 'Counter Bind',
    headline: 'Enroll any financed smartphone in 60 seconds.',
    description:
      'At billing, your store executive scans a dynamic Finora provisioning QR code. Hardware IMEI, customer tenure, and billing dates lock cleanly into the ledger before the box leaves the counter.',
    deviceStatus: 'ENROLLED',
    accent: 'cobalt',
    screenTitle: 'Contract #FN-9042 Active',
    screenSub: 'Hardware IMEI verified · Reset shield armed',
    amount: '₹2,650 / mo',
    metaLeft: 'Tenure: 08 Months',
    metaRight: 'Grace: 48 Hours',
    progress: 25,
  },
  {
    phase: '02',
    id: 'cadence',
    label: 'Smart Cadence',
    headline: 'Gentle automated nudges keep buyers on schedule.',
    description:
      'Before every due date, Finora sends clear notifications on the customer handset along with WhatsApp and SMS payment links—helping busy buyers clear dues in two taps.',
    deviceStatus: 'DUE IN 24H',
    accent: 'amber',
    screenTitle: 'Installment #03 Upcoming',
    screenSub: 'Tap below to settle instantly via UPI or Card',
    amount: '₹2,650 Due',
    metaLeft: 'Due: 10 Feb',
    metaRight: 'UPI Link Ready',
    progress: 50,
  },
  {
    phase: '03',
    id: 'safeguard',
    label: 'Policy Safeguard',
    headline: 'Balanced enforcement with uninterrupted safety.',
    description:
      'If an installment remains unsettled past the grace window, Finora pauses non-essential apps and surfaces a transparent merchant payment portal—while keeping SOS emergency dialing open.',
    deviceStatus: 'SAFEGUARD ON',
    accent: 'navy',
    screenTitle: 'Access Temporarily Paused',
    screenSub: 'Emergency calls remain open. Clear balance to restore.',
    amount: '₹2,650 Overdue',
    metaLeft: 'SOS Dialer: Open',
    metaRight: 'Merchant Desk: Verified',
    progress: 75,
  },
  {
    phase: '04',
    id: 'release',
    label: 'Instant Release',
    headline: 'Automatic restoration and clean final closure.',
    description:
      'The second payment clears through your gateway or counter portal, Finora unlocks the phone remotely in under three seconds—and permanently releases management once the final EMI is paid.',
    deviceStatus: 'RESTORED',
    accent: 'cobalt',
    screenTitle: 'Payment Confirmed — Unlocked',
    screenSub: 'Receipt synced to merchant ledger · Full access active',
    amount: '₹2,650 Cleared',
    metaLeft: 'Sync: < 3 sec',
    metaRight: 'Status: Up to Date',
    progress: 100,
  },
];

export const COMMERCE_PILLARS = {
  retailer: {
    id: 'retailer',
    tab: 'Retail Storefronts',
    eyebrow: 'For Mobile & Electronics Stores',
    headline: 'Close more walk-in EMI deals without risking store cash flow.',
    description:
      'Give cash-conscious shoppers instant installment flexibility at your counter. Finora automates reminders, collections, and device governance while your staff stays focused on selling.',
    bullets: [
      {
        title: 'Under-Minute Counter Setup',
        text: 'Pair devices during unboxing via QR scan with zero complex technical steps.',
      },
      {
        title: 'Zero Awkward Collection Calls',
        text: 'Polite automated prompts and direct UPI links recover late installments for you.',
      },
      {
        title: 'Instant Self-Service Unlocking',
        text: 'Buyers pay from home and regain access immediately—no store visit needed.',
      },
      {
        title: 'Owner & Staff Permissions',
        text: 'Separate daily salesperson enrollments from owner-level key controls.',
      },
    ],
    ctaLabel: 'Explore Storefront Solution',
    ctaTo: '/retailer',
  },
  distributor: {
    id: 'distributor',
    tab: 'Regional Distributors',
    eyebrow: 'For Multi-Store Distribution Networks',
    headline: 'Protect wholesale credit lines across every sub-dealer you supply.',
    description:
      'Gain bird’s-eye visibility across dozens or hundreds of retail counters. Allocate activation keys centrally, spot territory risk early, and enforce uniform grace policies.',
    bullets: [
      {
        title: 'Centralized Key Allocation',
        text: 'Issue, transfer, or reclaim activation licenses across sub-dealers in real time.',
      },
      {
        title: 'Territory Risk Heatmaps',
        text: 'Track on-time ratios by city, dealer tier, or handset model before defaults compound.',
      },
      {
        title: 'Standardized Policy Templates',
        text: 'Deploy uniform reminder schedules and branded lock screens across your channel.',
      },
      {
        title: 'Export-Ready Settlement Logs',
        text: 'Download clean GST and reconciliation statements for finance teams.',
      },
    ],
    ctaLabel: 'Explore Distributor Hub',
    ctaTo: '/distributor',
  },
  nbfc: {
    id: 'nbfc',
    tab: 'NBFC & Credit Desks',
    eyebrow: 'For Lenders & Micro-Finance Partners',
    headline: 'Connect loan origination systems straight to device telemetry.',
    description:
      'Embed Finora into existing underwriting and collection stacks using documented REST APIs and cryptographically signed webhook pipelines.',
    bullets: [
      {
        title: 'Loan-to-IMEI Binding API',
        text: 'Tie sanctioned loan IDs directly to verified handset serial numbers.',
      },
      {
        title: 'Webhook Triggered Safeguards',
        text: 'Drive lock and unlock state transitions straight from your core banking engine.',
      },
      {
        title: 'Immutable Audit Trail',
        text: 'Every reminder, grace transition, and restoration carries timestamped logs.',
      },
      {
        title: 'Automated NOC Release',
        text: 'Remove management restrictions automatically upon loan closure event.',
      },
    ],
    ctaLabel: 'Explore API Architecture',
    ctaTo: '/features',
  },
};

export const WORKSPACE_VIEWS = [
  {
    id: 'console',
    tabLabel: 'Merchant Console',
    title: 'Portfolio Command Center',
    subtitle: 'Illustrative workspace view showing live contract health, due-today queues, and instant remote actions.',
    stats: [
      { label: 'Active Contracts', value: '1,420' },
      { label: 'Cleared Today', value: '₹4,12,800' },
      { label: 'Grace Buffer', value: '14' },
    ],
    rows: [
      { model: 'Galaxy A55 5G', ref: 'FN-8821', status: 'Cleared', state: 'Active' },
      { model: 'Redmi Note 14 Pro', ref: 'FN-8839', status: 'Due in 24h', state: 'Reminded' },
      { model: 'Vivo V40 Lite', ref: 'FN-8790', status: 'Grace +2d', state: 'Safeguard' },
    ],
  },
  {
    id: 'handset',
    tabLabel: 'Buyer Handset Screen',
    title: 'Transparent Payment Prompt',
    subtitle: 'Clean, respectful customer notice featuring verified merchant info, instant UPI settle, and always-on SOS.',
    stats: [
      { label: 'Installment', value: '04 of 09' },
      { label: 'Amount Due', value: '₹2,650' },
      { label: 'SOS Dialer', value: 'Unrestricted' },
    ],
    rows: [
      { model: 'Payment Rail', ref: 'UPI / Card', status: 'Instant Receipt', state: 'Verified' },
      { model: 'Auto Restore', ref: '< 3 sec', status: 'Cloud Sync', state: 'Encrypted' },
      { model: 'Reset Guard', ref: 'Hardware', status: 'Active', state: 'Protected' },
    ],
  },
  {
    id: 'network',
    tabLabel: 'Distributor Network',
    title: 'Channel & License Governance',
    subtitle: 'Monitor sub-dealer key utilization, territory repayment rates, and credit exposure from one view.',
    stats: [
      { label: 'Linked Stores', value: '94' },
      { label: 'Available Keys', value: '3,800' },
      { label: 'On-Time Rate', value: '96.8%' },
    ],
    rows: [
      { model: 'Metro Telecom Hub', ref: '340 Units', status: '98.2% On-Time', state: 'Optimal' },
      { model: 'Horizon Mobility', ref: '215 Units', status: '95.9% On-Time', state: 'Optimal' },
      { model: 'CityZone Retail', ref: '128 Units', status: '90.4% On-Time', state: 'Attention' },
    ],
  },
];

export const BLOG_POSTS = [
  {
    slug: 'turning-walk-in-demand-into-predictable-emi-cashflow',
    category: 'Retail Operations',
    readTime: '5 min read',
    publishedAt: 'December 18, 2026',
    author: 'Rohan Deshmukh',
    authorRole: 'Head of Merchant Strategy, Finora',
    featured: true,
    title: 'Turning Walk-In Demand Into Predictable Installment Cash Flow',
    excerpt:
      'How structured counter enrollment and automated pre-due nudges eliminate awkward collection calls while boosting monthly handset turnover.',
    content: [
      'Across neighborhood electronics stores, buyer demand for flexible monthly installments continues to grow—especially among customers who prefer simple store-assisted plans over traditional credit cards.',
      'Historically, extending store credit meant absorbing collection anxiety: manual phone reminders, spreadsheet tracking, and uncertain recovery timelines. Finora replaces that friction with transparent digital lifecycle automation.',
      'When expectations are set clearly at the counter—backed by scheduled WhatsApp payment links and instant cloud-based restoration—retailers build stronger repeat buyer trust while keeping working capital predictable.',
    ],
  },
  {
    slug: 'designing-respectful-device-safeguards-with-android-enterprise',
    category: 'Security Engineering',
    readTime: '6 min read',
    publishedAt: 'December 04, 2026',
    author: 'Ananya Nair',
    authorRole: 'Principal Systems Architect, Finora',
    featured: false,
    title: 'Engineering Respectful Device Safeguards Without Compromising Privacy',
    excerpt:
      'Inside Finora’s zero-tamper hardware binding, TLS 1.3 telemetry, emergency dialing continuity, and strict personal data isolation.',
    content: [
      'Modern device protection must respect both the lender’s security needs and the customer’s personal privacy. Finora binds financing agreements strictly to hardware identifiers and payment status—never inspecting personal messages, photos, or private files.',
      'Even if an account enters a safeguard state after its grace buffer expires, emergency calling and verified merchant support channels remain accessible at all times.',
      'Once the overdue installment settles, cryptographic webhook verification issues an unlock command in under three seconds.',
    ],
  },
  {
    slug: 'how-distributors-govern-multi-store-device-credit',
    category: 'Channel Finance',
    readTime: '4 min read',
    publishedAt: 'November 19, 2026',
    author: 'Vikramjit Sethi',
    authorRole: 'VP Channel Partnerships, Finora',
    featured: false,
    title: 'How Regional Distributors Standardize Credit Governance Across 100+ Dealers',
    excerpt:
      'Centralized key wallets, unified policy templates, and territory risk heatmaps give wholesale suppliers total visibility over financed inventory.',
    content: [
      'Wholesale distributors supplying smartphones on dealer credit carry concentrated exposure whenever downstream retail collections slow down.',
      'With Finora’s tiered console, distributors allocate activation keys across branches, enforce consistent reminder rules, and monitor store-level recovery performance in real time.',
    ],
  },
  {
    slug: 'why-pre-due-nudges-solve-late-installments-before-locks',
    category: 'Buyer Experience',
    readTime: '4 min read',
    publishedAt: 'November 02, 2026',
    author: 'Meera Krishnan',
    authorRole: 'Product Lead, Finora',
    featured: false,
    title: 'Why Preventive Nudges Outperform Reactive Device Restrictions',
    excerpt:
      'Most delayed installments stem from forgotten calendars rather than unwillingness to pay. Smart two-tap payment links clear balances early.',
    content: [
      'The best safeguard is one that rarely needs to activate. Finora prioritizes clear 72-hour and 24-hour pre-due nudges paired with frictionless UPI settlement links.',
      'By making repayment effortless right from the notification banner, merchants preserve goodwill and minimize support overhead.',
    ],
  },
];

export const FAQ_CATEGORIES = [
  {
    category: 'Onboarding & Store Setup',
    items: [
      {
        q: 'How fast can a retail store or distributor start using Finora?',
        a: 'Partner onboarding and KYC verification complete within one business day. Once your workspace is active, binding a smartphone at the counter takes roughly 60 seconds via QR scan.',
      },
      {
        q: 'Which Android devices are compatible with Finora?',
        a: 'Finora supports modern Android smartphones (Android 10 and newer) across major handset manufacturers through sanctioned enterprise provisioning workflows.',
      },
      {
        q: 'Can regional distributors manage multiple sub-dealers?',
        a: 'Yes. Finora includes a dedicated multi-tier hierarchy allowing distributors to distribute activation keys, set standard grace policies, and view branch-level reports.',
      },
    ],
  },
  {
    category: 'Repayments, Safeguards & Privacy',
    items: [
      {
        q: 'What happens before a device enters safeguard restriction?',
        a: 'Finora dispatches scheduled pre-due and grace-window alerts via device banners, WhatsApp, and SMS with direct UPI payment links. Safeguard screens only appear after the configured grace buffer expires.',
      },
      {
        q: 'Can buyers still dial emergency services if a phone is restricted?',
        a: 'Yes. Emergency SOS calling and verified merchant support numbers remain continuously accessible under every policy state.',
      },
      {
        q: 'Does Finora inspect personal photos, chats, or private files?',
        a: 'No. Finora only tracks enrollment integrity and installment status. Customer photos, messages, and personal storage remain completely private.',
      },
    ],
  },
  {
    category: 'Settlement, Unlocking & APIs',
    items: [
      {
        q: 'How quickly does access restore after an overdue EMI is paid?',
        a: 'Automated gateway payments trigger a cloud unlock command in under 3 seconds. Counter cash or manual UPI entries recorded in the merchant portal restore access just as rapidly.',
      },
      {
        q: 'What happens when the final EMI is settled?',
        a: 'Upon final contract closure, Finora issues an automated NOC release that permanently removes management controls from the handset.',
      },
      {
        q: 'Can NBFCs connect Finora with existing loan software?',
        a: 'Yes. Bridge API offers documented REST endpoints and signed webhooks to sync loan IDs, repayment statuses, and automated safeguard triggers.',
      },
    ],
  },
];
