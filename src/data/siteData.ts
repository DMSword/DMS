export const SITE_CONFIG = {
  brandName: 'Digital Marketing Sword',
  projectName: 'The Swordverse',
  tagline: 'Strategy | Growth | Results',
  websiteUrl: 'https://digitalmarketingsword.com/',
  logoPath: '/assets/aistudio/Digital_Marketing_Sword_9dbc60d9.png',
  contactEmail: '[OFFICIAL BUSINESS EMAIL]',
  contactPhone: '[OFFICIAL BUSINESS PHONE]',
  contactAddress: '[OFFICIAL BUSINESS ADDRESS]',
  whatsappPlaceholder: '[WHATSAPP NUMBER PLACEHOLDER]',
  socialLinks: [
    { label: 'LinkedIn', href: '#social-linkedin', handle: '[OFFICIAL LINKEDIN URL]' },
    { label: 'Instagram', href: '#social-instagram', handle: '[OFFICIAL INSTAGRAM URL]' },
    { label: 'X / Twitter', href: '#social-x', handle: '[OFFICIAL X URL]' },
    { label: 'YouTube', href: '#social-youtube', handle: '[OFFICIAL YOUTUBE URL]' },
  ],
  images: {
    heroMascot: '/src/assets/images/sv2_hero_mascot_1798487616105.jpg',
    mascotCommand: '/src/assets/images/sv2_mascot_command_1798487617635.jpg',
    mascotVictory: '/src/assets/images/sv2_mascot_victory_1798487617882.jpg',
    energyUniverse: '/src/assets/images/sv2_energy_universe_1798487616697.jpg',
    growthSculpture: '/src/assets/images/sv2_growth_sculpture_1798487616155.jpg',
    commandRoom: '/src/assets/images/swordverse_command_room_1798486522288.jpg',
    creativeStudio: '/src/assets/images/swordverse_creative_studio_1798486521370.jpg',
    digitalArch: '/src/assets/images/swordverse_digital_arch_1798486522275.jpg',
  },
};

export interface ServiceItem {
  id: string;
  index: string;
  slug: string;
  path: string;
  name: string;
  worldName: string;
  shortTitle: string;
  summary: string;
  description: string;
  accent: 'blue' | 'gold';
  category: 'Acquisition' | 'Organic' | 'Creative' | 'Engineering';
  benefits: string[];
  deliverables: string[];
  processSteps: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'performance-marketing',
    index: '01',
    slug: 'performance-marketing',
    path: '/services/performance-marketing',
    name: 'Performance Marketing',
    worldName: 'The War Room',
    shortTitle: 'Performance',
    summary: 'Full-funnel paid acquisition engineered around measurable pipeline, conversion efficiency, and disciplined budget allocation.',
    description:
      'Campaign architecture, attribution clarity, landing page testing, and structured optimization across high-intent digital channels.',
    accent: 'blue',
    category: 'Acquisition',
    benefits: [
      'Direct visibility from ad spend to qualified inquiries',
      'Structured testing across messaging, audiences, and offers',
      'Clear unit-economic monitoring for CPA, CPL, and ROAS',
    ],
    deliverables: [
      'Channel mix & budget model',
      'Conversion tracking architecture',
      'Landing page optimization plan',
      'Weekly optimization & executive reporting',
    ],
    processSteps: ['Audit', 'Architect', 'Launch', 'Calibrate', 'Scale'],
  },
  {
    id: 'google-ads',
    index: '02',
    slug: 'google-ads',
    path: '/services/google-ads',
    name: 'Google Ads',
    worldName: 'The Targeting Engine',
    shortTitle: 'Google Ads',
    summary: 'Capture active buyer intent across Search, Display, YouTube, Shopping, and remarketing when decisions happen.',
    description:
      'Intent-mapped keyword structures, crisp ad copy, negative keyword hygiene, and server-side conversion tracking.',
    accent: 'gold',
    category: 'Acquisition',
    benefits: [
      'Reach buyers actively searching for your solution',
      'Minimize wasted spend with tight intent segmentation',
      'Align ad copy directly with high-converting landing pages',
    ],
    deliverables: [
      'Keyword & intent cluster map',
      'Search, Display, YouTube & Shopping setup',
      'Conversion tracking & GA4 integration',
      'Bid strategy & query pruning cadence',
    ],
    processSteps: ['Research', 'Structure', 'Write', 'Track', 'Refine'],
  },
  {
    id: 'meta-ads',
    index: '03',
    slug: 'meta-ads',
    path: '/services/meta-ads',
    name: 'Meta Ads',
    worldName: 'The Audience Matrix',
    shortTitle: 'Meta Ads',
    summary: 'Pair scroll-stopping creative systems with precision audience architecture across Facebook and Instagram.',
    description:
      'Creative testing sprints, full-funnel retargeting, lead generation flows, and continuous audience refinement.',
    accent: 'blue',
    category: 'Acquisition',
    benefits: [
      'Create demand before prospects actively search',
      'Isolate winning hooks and visual formats systematically',
      'Convert warm audiences through sequenced retargeting',
    ],
    deliverables: [
      'Audience segmentation blueprint',
      'Creative testing matrix (static, carousel, video)',
      'Pixel & Conversions API hygiene',
      'Retargeting & lead form workflows',
    ],
    processSteps: ['Map Segments', 'Produce Hooks', 'Test', 'Sequence', 'Expand'],
  },
  {
    id: 'seo',
    index: '04',
    slug: 'seo',
    path: '/services/seo',
    name: 'Search Engine Optimization',
    worldName: 'The Discovery Lab',
    shortTitle: 'SEO',
    summary: 'Compound organic visibility through technical precision, search-intent content architecture, and local authority.',
    description:
      'Technical audits, on-page structure, keyword clustering, off-page authority building, and organic revenue tracking.',
    accent: 'gold',
    category: 'Organic',
    benefits: [
      'Build durable search demand without paying per click',
      'Fix crawl, speed, and indexing bottlenecks',
      'Earn topical authority across core commercial queries',
    ],
    deliverables: [
      'Technical SEO & Core Web Vitals audit',
      'Commercial keyword & cluster roadmap',
      'On-page optimization & internal linking',
      'Local SEO & authority tracking',
    ],
    processSteps: ['Diagnose', 'Cluster', 'Optimize', 'Publish', 'Compound'],
  },
  {
    id: 'social-media-marketing',
    index: '05',
    slug: 'social-media-marketing',
    path: '/services/social-media-marketing',
    name: 'Social Media Marketing',
    worldName: 'The Creative Studio',
    shortTitle: 'Social Media',
    summary: 'Shape distinctive brand conversations through cohesive visual direction, short-form video, and community presence.',
    description:
      'Editorial calendars, Reels and video production concepts, graphic systems, community management, and performance insights.',
    accent: 'blue',
    category: 'Creative',
    benefits: [
      'Build unmistakable brand recognition across feeds',
      'Maintain consistent publishing rhythm with real direction',
      'Turn passive viewers into engaged community advocates',
    ],
    deliverables: [
      'Platform positioning & voice playbook',
      'Monthly content calendar & creative briefs',
      'Carousel, static & short-form video direction',
      'Community engagement & analytics review',
    ],
    processSteps: ['Position', 'Plan', 'Direct', 'Publish', 'Analyze'],
  },
  {
    id: 'content-marketing',
    index: '06',
    slug: 'content-marketing',
    path: '/services/content-marketing',
    name: 'Content Marketing',
    worldName: 'The Story Forge',
    shortTitle: 'Content',
    summary: 'Turn complex expertise into persuasive narratives across web copy, editorial essays, scripts, and campaigns.',
    description:
      'Content strategy, conversion-minded website copywriting, blog programs, video scripts, and brand storytelling.',
    accent: 'gold',
    category: 'Organic',
    benefits: [
      'Clarify value propositions that resonate with decision makers',
      'Support both organic search discovery and sales enablement',
      'Establish distinctive editorial authority in your market',
    ],
    deliverables: [
      'Messaging hierarchy & tone guidelines',
      'Website & landing page copywriting',
      'Editorial articles & resource guides',
      'Video scripts & campaign narratives',
    ],
    processSteps: ['Interview', 'Angle', 'Draft', 'Edit', 'Distribute'],
  },
  {
    id: 'website-development',
    index: '07',
    slug: 'website-development',
    path: '/services/website-development',
    name: 'Website Development',
    worldName: 'The Digital Architecture',
    shortTitle: 'Web Dev',
    summary: 'Fast, responsive, conversion-ready websites engineered from blueprint wireframe to production launch.',
    description:
      'Business sites, corporate platforms, landing pages, e-commerce stores, WordPress builds, and custom web applications.',
    accent: 'blue',
    category: 'Engineering',
    benefits: [
      'Sub-second perceived speed with clean responsive layouts',
      'Architecture structured for SEO and conversion clarity',
      'Maintainable component systems built to evolve',
    ],
    deliverables: [
      'Information architecture & wireframes',
      'Responsive UI design & development',
      'Speed, accessibility & technical SEO tuning',
      'Analytics & lead capture integration',
    ],
    processSteps: ['Blueprint', 'Design', 'Engineer', 'QA Test', 'Launch'],
  },
  {
    id: 'branding',
    index: '08',
    slug: 'branding',
    path: '/services/branding',
    name: 'Branding & Creative',
    worldName: 'The Identity Forge',
    shortTitle: 'Branding',
    summary: 'Forge visual identities, logo systems, and campaign art direction that stand apart in crowded digital markets.',
    description:
      'Brand identity systems, logo design, visual guidelines, marketing creatives, and cohesive campaign art direction.',
    accent: 'gold',
    category: 'Creative',
    benefits: [
      'Create immediate recall across digital and physical touchpoints',
      'Replace fragmented visuals with a cohesive design language',
      'Equip internal teams with practical brand guidelines',
    ],
    deliverables: [
      'Logo mark, wordmark & usage suite',
      'Typography, color & grid system',
      'Marketing creative templates',
      'Comprehensive brand guidelines document',
    ],
    processSteps: ['Discover', 'Concept', 'Refine', 'Systemize', 'Deliver'],
  },
];

export const UNIVERSE_WORLDS = [
  {
    index: '01',
    title: 'Performance Marketing',
    world: 'The War Room',
    description: 'Precision paid acquisition where budgets align with real pipeline outcomes and clear unit economics.',
    path: '/services/performance-marketing',
    accent: '#1266F1',
    image: '/src/assets/images/swordverse_command_room_1798486522288.jpg',
  },
  {
    index: '02',
    title: 'Google & Meta Ads',
    world: 'Targeting & Audience',
    description: 'High-intent search capture paired with scroll-stopping creative systems across social feeds.',
    path: '/services/google-ads',
    accent: '#32A9FF',
    image: '/src/assets/images/sv2_energy_universe_1798487616697.jpg',
  },
  {
    index: '03',
    title: 'SEO',
    world: 'The Discovery Lab',
    description: 'Technical foundations and search-intent content built to compound organic visibility over time.',
    path: '/services/seo',
    accent: '#D9A52A',
    image: '/src/assets/images/sv2_growth_sculpture_1798487616155.jpg',
  },
  {
    index: '04',
    title: 'Social Media',
    world: 'The Creative Studio',
    description: 'Distinctive visual storytelling and short-form formats engineered to earn lasting attention.',
    path: '/services/social-media-marketing',
    accent: '#32A9FF',
    image: '/src/assets/images/swordverse_creative_studio_1798486521370.jpg',
  },
  {
    index: '05',
    title: 'Creative & Content',
    world: 'Story & Identity Forge',
    description: 'Sharp brand positioning, visual identity systems, and conversion copy crafted for authority.',
    path: '/services/content-marketing',
    accent: '#D9A52A',
    image: '/src/assets/images/sv2_mascot_command_1798487617635.jpg',
  },
  {
    index: '06',
    title: 'Digital Development',
    world: 'Digital Architecture',
    description: 'Fast, responsive web platforms translating brand clarity into measurable business inquiries.',
    path: '/services/website-development',
    accent: '#1266F1',
    image: '/src/assets/images/swordverse_digital_arch_1798486522275.jpg',
  },
];

export interface ProcessStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  focus: string[];
  outcome: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discover',
    subtitle: 'Audit before action',
    description:
      'We inspect your business model, existing analytics, competitive landscape, customer objections, and growth targets to surface what actually moves revenue.',
    focus: ['Stakeholder discovery', 'Channel & site audit', 'Audience intent mapping'],
    outcome: 'Shared diagnostic brief & baseline KPI map',
  },
  {
    number: '02',
    title: 'Strategize',
    subtitle: 'Build the battle plan',
    description:
      'We select the highest-leverage channels, define core messaging angles, plan budget allocation, and architect clean measurement before launching a single ad or page.',
    focus: ['Channel & funnel architecture', 'Positioning angles', 'Tracking blueprint'],
    outcome: 'Prioritized 90-day execution roadmap',
  },
  {
    number: '03',
    title: 'Create',
    subtitle: 'Craft with direction',
    description:
      'Strategy becomes tangible through focused copywriting, visual systems, ad variations, content calendars, and responsive landing page experiences.',
    focus: ['Creative direction', 'Copy & visual assets', 'Landing page builds'],
    outcome: 'Cohesive campaign & brand asset library',
  },
  {
    number: '04',
    title: 'Execute',
    subtitle: 'Launch cleanly',
    description:
      'Campaigns, technical SEO upgrades, content sprints, and web builds go live with disciplined QA checks, naming conventions, and working conversion events.',
    focus: ['Live campaign deployment', 'Tracking QA verification', 'Publishing cadence'],
    outcome: 'Active, measurable acquisition channels',
  },
  {
    number: '05',
    title: 'Optimize',
    subtitle: 'Cut waste early',
    description:
      'We monitor live signal across creative performance, search queries, drop-off points, and lead quality—reallocating effort toward verified winners.',
    focus: ['Creative & bid iteration', 'Funnel drop-off fixes', 'Transparent reporting'],
    outcome: 'Steadily improving efficiency over time',
  },
  {
    number: '06',
    title: 'Scale',
    subtitle: 'Expand on evidence',
    description:
      'Once acquisition economics stabilize, we methodically increase reach into adjacent audiences, search clusters, formats, and markets.',
    focus: ['Budget expansion', 'New segment testing', 'Long-term retention loops'],
    outcome: 'Sustainable, repeatable growth engine',
  },
];

export interface CaseStudy {
  slug: string;
  title: string;
  projectLabel: string;
  isDemo: boolean;
  industry: string;
  category:
    | 'Performance Marketing'
    | 'SEO'
    | 'Social Media'
    | 'Website Development'
    | 'Branding'
    | 'Creative Campaigns';
  image: string;
  objective: string;
  challenge: string;
  research: string;
  strategy: string;
  execution: string;
  implementation: string;
  tools: string[];
  services: string[];
  resultsNote: string;
  sampleMetrics: { label: string; value: string; note: string }[];
  chartData: { period: string; baseline: number; current: number }[];
  learnings: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'meridian-commerce-scale',
    title: 'Demonstration Project — Full-Funnel Commerce Growth Architecture',
    projectLabel: 'Demo Case Study 01',
    isDemo: true,
    industry: 'Direct-to-Consumer Retail (Sample)',
    category: 'Performance Marketing',
    image: '/src/assets/images/swordverse_command_room_1798486522288.jpg',
    objective: 'Structure a paid acquisition and landing-page framework aimed at lifting qualified purchase efficiency.',
    challenge:
      'Fragmented ad sets, overlapping audience targeting, and weak post-click continuity often inflate customer acquisition cost while obscuring true attribution.',
    research:
      'In this illustrative scenario, funnel diagnostics compare broad prospecting click-through rates against product-page drop-off and repeat checkout friction.',
    strategy:
      'Consolidate campaign structure around clear funnel stages, align creative hooks with buyer objections, and route high-intent clicks to focused landing experiences.',
    execution:
      'Developed modular creative testing batches across Meta Ads, high-intent Search capture via Google Ads, and structured cart-recovery remarketing.',
    implementation:
      'Paired server-side event hygiene with unified weekly scorecards tracking Spend, CTR, CPA, Conversion Rate, and Return on Ad Spend.',
    tools: ['Google Ads', 'Meta Ads Manager', 'GA4', 'Looker Studio'],
    services: ['Performance Marketing', 'Google Ads', 'Meta Ads'],
    resultsNote: 'Illustrative demonstration data only — not actual client performance.',
    sampleMetrics: [
      { label: 'Modelled ROAS Index', value: '3.8x', note: 'Illustrative target model' },
      { label: 'Funnel Steps Audited', value: '6', note: 'Impression to revenue' },
      { label: 'Creative Angles Tested', value: '18', note: 'Sample sprint plan' },
    ],
    chartData: [
      { period: 'M1', baseline: 1.9, current: 2.1 },
      { period: 'M2', baseline: 2.0, current: 2.6 },
      { period: 'M3', baseline: 2.1, current: 3.0 },
      { period: 'M4', baseline: 2.1, current: 3.4 },
      { period: 'M5', baseline: 2.2, current: 3.6 },
      { period: 'M6', baseline: 2.2, current: 3.8 },
    ],
    learnings: [
      'Creative clarity typically unlocks larger efficiency gains than micro-targeting adjustments.',
      'Dedicated landing pages preserve message match between search query and inquiry action.',
      'Weekly query pruning protects budget from low-intent drift.',
    ],
  },
  {
    slug: 'northline-search-visibility',
    title: 'Demonstration Project — Technical SEO & Topic Cluster Blueprint',
    projectLabel: 'Demo Case Study 02',
    isDemo: true,
    industry: 'B2B Advisory Services (Sample)',
    category: 'SEO',
    image: '/src/assets/images/swordverse_digital_arch_1798486522275.jpg',
    objective: 'Map how technical remediation and commercial topic clusters replace sporadic blog publishing with compounding search reach.',
    challenge:
      'Service pages lacked clear search intent alignment, internal links were fragmented, and crawl bloat diluted authority across core offerings.',
    research:
      'Illustrative audit evaluates crawl depth, metadata uniqueness, Core Web Vitals signals, and commercial keyword gaps.',
    strategy:
      'Rebuild site architecture around core service hubs linked to problem-focused editorial guides answering genuine buyer questions.',
    execution:
      'Authored semantic page templates, structured FAQ/Service schema markup, refined internal anchor pathways, and resolved mobile layout shifts.',
    implementation:
      'Monitored indexation health, query-level impression growth, and organic enquiry attribution in Search Console.',
    tools: ['Search Console', 'GA4', 'Schema.org', 'Technical Audit Suite'],
    services: ['SEO', 'Content Marketing', 'Website Development'],
    resultsNote: 'Illustrative demonstration data only — not actual client performance.',
    sampleMetrics: [
      { label: 'Core Hubs Mapped', value: '8', note: 'Sample architecture' },
      { label: 'Technical Checks', value: '42', note: 'Audit checklist items' },
      { label: 'Indexable Target Ratio', value: '98%', note: 'Modelled hygiene goal' },
    ],
    chartData: [
      { period: 'M1', baseline: 120, current: 135 },
      { period: 'M2', baseline: 125, current: 170 },
      { period: 'M3', baseline: 130, current: 220 },
      { period: 'M4', baseline: 132, current: 280 },
      { period: 'M5', baseline: 138, current: 350 },
      { period: 'M6', baseline: 140, current: 420 },
    ],
    learnings: [
      'Technical hygiene accelerates how fast quality content gains organic traction.',
      'Mapping one commercial intent per page prevents keyword cannibalization.',
      'Internal linking from educational hubs directly strengthens money pages.',
    ],
  },
  {
    slug: 'harbor-studio-rebrand',
    title: 'Demonstration Project — Visual Identity & Content Direction System',
    projectLabel: 'Demo Case Study 03',
    isDemo: true,
    industry: 'Design & Architecture Practice (Sample)',
    category: 'Branding',
    image: '/src/assets/images/swordverse_creative_studio_1798486521370.jpg',
    objective: 'Demonstrate transforming a fragmented brand presence into a cohesive identity and editorial social system.',
    challenge:
      'Inconsistent typography, mismatched social graphics, and generic tone weakened trust among high-value prospective clients.',
    research:
      'Audit benchmarks visual distinctiveness, legibility across mobile feeds, and message coherence across pitch decks and web.',
    strategy:
      'Establish a disciplined color and typography system paired with calm architectural photography direction and a concise brand voice.',
    execution:
      'Delivered logo suite, spacing grid, presentation templates, social carousel framework, and brand usage documentation.',
    implementation:
      'Rolled out unified visuals across website hero sections, LinkedIn storytelling, and downloadable capability briefs.',
    tools: ['Figma', 'Brand Systems', 'Art Direction', 'Editorial Suite'],
    services: ['Branding & Creative', 'Social Media Marketing', 'Content Marketing'],
    resultsNote: 'Illustrative demonstration data only — not actual client performance.',
    sampleMetrics: [
      { label: 'Core Identity Modules', value: '6', note: 'Mark to guidelines' },
      { label: 'Reusable Templates', value: '24', note: 'Social & web kit' },
      { label: 'Contrast Verification', value: 'WCAG AA', note: 'Legibility standard' },
    ],
    chartData: [
      { period: 'M1', baseline: 40, current: 48 },
      { period: 'M2', baseline: 42, current: 64 },
      { period: 'M3', baseline: 44, current: 78 },
      { period: 'M4', baseline: 45, current: 91 },
      { period: 'M5', baseline: 46, current: 105 },
      { period: 'M6', baseline: 48, current: 118 },
    ],
    learnings: [
      'Restraint in typography and color creates stronger perceived authority than visual clutter.',
      'Reusable creative templates dramatically shorten campaign launch cycles.',
      'Documented guidelines protect brand consistency as teams expand.',
    ],
  },
  {
    slug: 'verge-habitat-launch',
    title: 'Demonstration Project — Interactive Web Platform & Launch Campaign',
    projectLabel: 'Demo Case Study 04',
    isDemo: true,
    industry: 'Modern Living & Interiors (Sample)',
    category: 'Website Development',
    image: '/src/assets/images/swordverse_digital_arch_1798486522275.jpg',
    objective: 'Blueprint a fast, conversion-focused launch site integrated with multi-channel social teaser storytelling.',
    challenge:
      'Slow legacy pages and buried inquiry forms caused high bounce rates from mobile social traffic.',
    research:
      'Mapped thumb-zone navigation, image payload optimization, and friction points inside multi-step project inquiry flows.',
    strategy:
      'Build a modular mobile-first web architecture paired with sequenced teaser creative across Instagram and YouTube.',
    execution:
      'Shipped blueprint-validated responsive layouts, accessible form validation, lazy-loaded media slots, and clear CTA pathways.',
    implementation:
      'Connected launch analytics to measure scroll engagement, form start rates, and channel-level inquiry quality.',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Analytics'],
    services: ['Website Development', 'Social Media Marketing', 'Creative Campaigns'],
    resultsNote: 'Illustrative demonstration data only — not actual client performance.',
    sampleMetrics: [
      { label: 'Breakpoints Verified', value: '5', note: 'Mobile to ultrawide' },
      { label: 'Core Flow Steps', value: '3', note: 'Home to inquiry' },
      { label: 'Launch Asset Formats', value: '12', note: 'Sample campaign kit' },
    ],
    chartData: [
      { period: 'M1', baseline: 32, current: 54 },
      { period: 'M2', baseline: 34, current: 72 },
      { period: 'M3', baseline: 35, current: 88 },
      { period: 'M4', baseline: 36, current: 96 },
      { period: 'M5', baseline: 38, current: 112 },
      { period: 'M6', baseline: 39, current: 124 },
    ],
    learnings: [
      'Speed and clear hierarchy matter most when visitors arrive from mobile social feeds.',
      'Transparent validation and crisp form labels lift completion confidence.',
      'Aligning launch copy with social hooks creates a unified brand impression.',
    ],
  },
];

export const PERFORMANCE_SAMPLE_DATA = {
  '30d': {
    label: 'Last 30 Days (Sample)',
    metrics: [
      { key: 'impressions', label: 'Impressions', value: '482,400', change: 'Illustrative' },
      { key: 'clicks', label: 'Clicks', value: '16,884', change: 'Illustrative' },
      { key: 'ctr', label: 'CTR', value: '3.50%', change: 'Illustrative' },
      { key: 'cpc', label: 'CPC', value: '$1.42', change: 'Illustrative' },
      { key: 'cpm', label: 'CPM', value: '$49.70', change: 'Illustrative' },
      { key: 'cpa', label: 'CPA', value: '$38.60', change: 'Illustrative' },
      { key: 'cvr', label: 'Conversion Rate', value: '3.68%', change: 'Illustrative' },
      { key: 'roas', label: 'ROAS', value: '3.9x', change: 'Illustrative' },
      { key: 'leads', label: 'Leads', value: '621', change: 'Illustrative' },
      { key: 'revenue', label: 'Modelled Revenue', value: '$93,500', change: 'Illustrative' },
    ],
    trend: [
      { week: 'W1', spend: 5200, revenue: 18400, leads: 128 },
      { week: 'W2', spend: 5800, revenue: 21900, leads: 146 },
      { week: 'W3', spend: 6300, revenue: 25100, leads: 165 },
      { week: 'W4', spend: 6670, revenue: 28100, leads: 182 },
    ],
  },
  '90d': {
    label: 'Last 90 Days (Sample)',
    metrics: [
      { key: 'impressions', label: 'Impressions', value: '1,420,800', change: 'Illustrative' },
      { key: 'clicks', label: 'Clicks', value: '49,728', change: 'Illustrative' },
      { key: 'ctr', label: 'CTR', value: '3.50%', change: 'Illustrative' },
      { key: 'cpc', label: 'CPC', value: '$1.39', change: 'Illustrative' },
      { key: 'cpm', label: 'CPM', value: '$48.65', change: 'Illustrative' },
      { key: 'cpa', label: 'CPA', value: '$36.90', change: 'Illustrative' },
      { key: 'cvr', label: 'Conversion Rate', value: '3.77%', change: 'Illustrative' },
      { key: 'roas', label: 'ROAS', value: '4.1x', change: 'Illustrative' },
      { key: 'leads', label: 'Leads', value: '1,874', change: 'Illustrative' },
      { key: 'revenue', label: 'Modelled Revenue', value: '$283,400', change: 'Illustrative' },
    ],
    trend: [
      { week: 'M1', spend: 21400, revenue: 81200, leads: 552 },
      { week: 'M2', spend: 23200, revenue: 95600, leads: 634 },
      { week: 'M3', spend: 24500, revenue: 106600, leads: 688 },
    ],
  },
};

export const CONVERSION_FUNNEL = [
  { stage: 'Ad Impression', share: 100, note: 'Qualified eyes in target segment' },
  { stage: 'Click', share: 62, note: 'Creative & headline earn the click' },
  { stage: 'Landing Page', share: 48, note: 'Fast load & clear message match' },
  { stage: 'Lead', share: 29, note: 'Validated inquiry or signup event' },
  { stage: 'Conversion', share: 18, note: 'Sales-qualified opportunity closed' },
  { stage: 'Revenue', share: 12, note: 'Attributed commercial return' },
];
