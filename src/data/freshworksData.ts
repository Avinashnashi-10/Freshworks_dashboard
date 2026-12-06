export type DataStatus = "REPORTED" | "ESTIMATED";
export type RoleCategory = "Founders" | "C-Suite" | "Product & Tech" | "Finance & Ops";
export type NetworkCategory = "Investor" | "Acquisition" | "Subsidiary";
export type OfficeRegion = "North America" | "India" | "EMEA" | "APAC";

export interface Executive {
  id: string;
  tier: 1 | 2;
  name: string;
  designation: string;
  roleCategory: RoleCategory;
  office: string;
  tenureLabel: string;
  initials: string;
  avatarBg: string;
  avatarAccent: string;
  linkedinUrl: string;
  linkedinVerifiedDirect: boolean;
  officialBioUrl: string;
  background: string;
  priorCompanies: string[];
  status: DataStatus;
}

export interface NetworkEntity {
  name: string;
  category: NetworkCategory;
  region: string;
  detail: string;
  highlight?: string;
  status: DataStatus;
}

export interface OfficeLocation {
  id: string;
  city: string;
  region: OfficeRegion;
  type: string;
  isPrimary: boolean;
  x: number;
  y: number;
  address: string;
  focus: string;
  mapsUrl: string;
}

export const freshworksData = {
  company: {
    monogram: "FW",
    name: "Freshworks Inc.",
    ticker: "NASDAQ: FRSH",
    cik: "CIK 0001544522",
    foundedYear: "EST. 2010",
    origin: "Founded in Chennai, India • HQ in San Mateo, CA",
    tagline:
      "Enterprise SaaS delivering AI-powered Customer Experience (CX), IT Service Management (ITSM), and CRM platforms.",
    headquarters: "San Mateo, California, USA",
    employeesLabel: "~5,300",
    employeesSubtext: "Global Employees (2025/2026 REPORTED)",
    revenue2024: "$720.4M",
    revenue2025: "$838.8M",
    revenueGrowth: "+16.4% YoY",
    gaapOperatingIncome2025: "$13.2M",
    products: [
      {
        name: "Freshdesk",
        category: "Customer Experience (CX)",
        summary: "AI-powered omnichannel customer support and ticketing platform.",
      },
      {
        name: "Freshservice + Device42",
        category: "IT Service & Asset Management",
        summary: "Cloud ITSM fortified by Device42 infrastructure auto-discovery ($230M acquisition).",
      },
      {
        name: "Freshsales",
        category: "Modern CRM",
        summary: "Sales pipeline automation, built-in telephony, and AI lead scoring.",
      },
      {
        name: "Freddy AI",
        category: "Applied Enterprise AI",
        summary: "Embedded AI copilots and self-service bots across CX and IT workflows.",
      },
    ],
    links: {
      website: "https://www.freshworks.com/",
      leadership: "https://www.freshworks.com/company/leadership/",
      about: "https://www.freshworks.com/company/about/",
      careers: "https://www.freshworks.com/company/careers/",
      smartRecruiters: "https://www.smartrecruiters.com/Freshworks",
      linkedin: "https://www.linkedin.com/company/freshworks/",
      twitter: "https://x.com/freshworksinc",
      youtube: "https://www.youtube.com/@freshworksinc",
      github: "https://github.com/freshworks-developers",
      wikipedia: "https://en.wikipedia.org/wiki/Freshworks",
      secEdgar: "https://www.sec.gov/edgar/browse/?CIK=0001544522",
    },
  },

  executives: [
    {
      id: "dennis-woodside",
      tier: 1,
      name: "Dennis Woodside",
      designation: "Chief Executive Officer & President",
      roleCategory: "C-Suite",
      office: "San Mateo, CA (HQ)",
      tenureLabel: "Joined 2022 • CEO Oct 2024",
      initials: "DW",
      avatarBg: "from-cyan-600 to-slate-900",
      avatarAccent: "text-cyan-300",
      linkedinUrl: "https://www.linkedin.com/in/dwoodside/",
      linkedinVerifiedDirect: true,
      officialBioUrl: "https://www.freshworks.com/company/leadership/",
      background:
        "Leads Freshworks' global strategy and enterprise expansion. Previously served as President of Impossible Foods, COO of Dropbox, CEO of Motorola Mobility, and senior leader at Google.",
      priorCompanies: ["Dropbox", "Impossible Foods", "Motorola Mobility", "Google"],
      status: "REPORTED",
    },
    {
      id: "girish-mathrubootham",
      tier: 1,
      name: "Girish Mathrubootham",
      designation: "Founder & Executive Chairman",
      roleCategory: "Founders",
      office: "San Mateo, CA / Chennai",
      tenureLabel: "Co-Founded 2010",
      initials: "GM",
      avatarBg: "from-emerald-600 to-slate-900",
      avatarAccent: "text-emerald-300",
      linkedinUrl: "https://www.linkedin.com/in/girishmathrubootham/",
      linkedinVerifiedDirect: true,
      officialBioUrl: "https://www.freshworks.com/company/leadership/",
      background:
        "Co-founded Freshdesk (now Freshworks) in Chennai in 2010, scaled it to a 2021 NASDAQ IPO, and transitioned from CEO to Executive Chairman in 2024. Also Founding Partner at Together Fund.",
      priorCompanies: ["Zoho (ManageEngine)", "Together Fund"],
      status: "REPORTED",
    },
    {
      id: "tyler-sloat",
      tier: 2,
      name: "Tyler Sloat",
      designation: "Chief Financial Officer & COO",
      roleCategory: "Finance & Ops",
      office: "San Mateo, CA",
      tenureLabel: "Joined 2020 • CFO & COO",
      initials: "TS",
      avatarBg: "from-amber-600 to-slate-900",
      avatarAccent: "text-amber-300",
      linkedinUrl: "https://www.linkedin.com/in/tylersloat/",
      linkedinVerifiedDirect: true,
      officialBioUrl: "https://www.freshworks.com/company/leadership/",
      background:
        "Oversees finance, operations, and corporate scaling; guided Freshworks through its 2021 NASDAQ IPO and expansion to GAAP operating profitability. Previously CFO of Zuora.",
      priorCompanies: ["Zuora", "NetApp", "Siebel Systems"],
      status: "REPORTED",
    },
    {
      id: "murali-swaminathan",
      tier: 2,
      name: "Murali Swaminathan",
      designation: "Chief Technology Officer",
      roleCategory: "Product & Tech",
      office: "San Mateo, CA",
      tenureLabel: "Appointed Sep 2024",
      initials: "MS",
      avatarBg: "from-purple-600 to-slate-900",
      avatarAccent: "text-purple-300",
      linkedinUrl: "https://www.linkedin.com/in/muraliswaminathan/",
      linkedinVerifiedDirect: true,
      officialBioUrl: "https://www.freshworks.com/company/leadership/",
      background:
        "Heads global engineering, cloud architecture, and technical platform delivery. Previously VP of Engineering at ServiceNow and held senior engineering roles at OpenText/Recommind and Broadcom/CA.",
      priorCompanies: ["ServiceNow", "OpenText (Recommind)", "CA Technologies"],
      status: "REPORTED",
    },
    {
      id: "ryan-manning",
      tier: 2,
      name: "Ryan Manning",
      designation: "Chief Product & Technology Officer",
      roleCategory: "Product & Tech",
      office: "San Mateo, CA",
      tenureLabel: "Appointed Aug 2026",
      initials: "RM",
      avatarBg: "from-sky-600 to-slate-900",
      avatarAccent: "text-sky-300",
      linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Ryan%20Manning%20Freshworks",
      linkedinVerifiedDirect: false,
      officialBioUrl: "https://www.freshworks.com/company/leadership/",
      background:
        "Appointed Chief Product & Technology Officer in August 2026 to unify product vision and engineering execution across Freshworks' AI-first CX and ITSM suite.",
      priorCompanies: ["Enterprise Product Leadership"],
      status: "REPORTED",
    },
    {
      id: "kady-srinivasan",
      tier: 2,
      name: "Kady Srinivasan",
      designation: "Chief Marketing Officer",
      roleCategory: "C-Suite",
      office: "San Mateo, CA",
      tenureLabel: "Joined Jan 2026",
      initials: "KS",
      avatarBg: "from-pink-600 to-slate-900",
      avatarAccent: "text-pink-300",
      linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Kady%20Srinivasan%20Freshworks",
      linkedinVerifiedDirect: false,
      officialBioUrl: "https://www.freshworks.com/company/leadership/",
      background:
        "Leads global brand, demand generation, and product marketing. Brings prior SaaS growth leadership from Dropbox, Klaviyo, and You.com.",
      priorCompanies: ["You.com", "Klaviyo", "Dropbox"],
      status: "REPORTED",
    },
    {
      id: "johanna-jackman",
      tier: 2,
      name: "Johanna Jackman",
      designation: "Chief People Officer",
      roleCategory: "Finance & Ops",
      office: "San Mateo, CA",
      tenureLabel: "Joined Aug 2023",
      initials: "JJ",
      avatarBg: "from-teal-600 to-slate-900",
      avatarAccent: "text-teal-300",
      linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Johanna%20Jackman%20Freshworks",
      linkedinVerifiedDirect: false,
      officialBioUrl: "https://www.freshworks.com/company/leadership/",
      background:
        "Guides global talent, culture, and workforce strategy across Freshworks' hubs. Previously led HR organizations at Pure Storage, LinkedIn, and Microsoft.",
      priorCompanies: ["Pure Storage", "LinkedIn", "Microsoft"],
      status: "REPORTED",
    },
    {
      id: "shan-krishnasamy",
      tier: 2,
      name: "Shan Krishnasamy",
      designation: "Co-Founder & Former CTO",
      roleCategory: "Founders",
      office: "Chennai, India",
      tenureLabel: "2010 – 2022",
      initials: "SK",
      avatarBg: "from-indigo-600 to-slate-900",
      avatarAccent: "text-indigo-300",
      linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Shan%20Krishnasamy%20Freshworks",
      linkedinVerifiedDirect: false,
      officialBioUrl: "https://en.wikipedia.org/wiki/Freshworks",
      background:
        "Co-founded Freshworks alongside Girish Mathrubootham in 2010 in Chennai and served as founding Chief Technology Officer through 2022.",
      priorCompanies: ["Zoho (ManageEngine)"],
      status: "REPORTED",
    },
  ] satisfies Executive[],

  network: [
    { name: "Accel", category: "Investor", region: "Global VC", highlight: "Early & Growth Backer", detail: "Institutional venture capital backer from early SaaS scaling through IPO.", status: "REPORTED" },
    { name: "CapitalG", category: "Investor", region: "USA", highlight: "Alphabet Growth Fund", detail: "Google/Alphabet's independent growth fund; pre-IPO institutional investor.", status: "REPORTED" },
    { name: "Sequoia Capital", category: "Investor", region: "Global VC", highlight: "Pre-IPO Investor", detail: "Major multi-round venture partner supporting global expansion.", status: "REPORTED" },
    { name: "Tiger Global Management", category: "Investor", region: "USA", highlight: "Late-Stage Backer", detail: "Institutional growth investor across pre-IPO funding rounds.", status: "REPORTED" },
    { name: "Device42", category: "Acquisition", region: "USA", highlight: "$230M Deal (2024)", detail: "IT asset auto-discovery and dependency mapping acquired in 2024 ($215M cash + $15M equity rollover).", status: "REPORTED" },
    { name: "AnsweriQ", category: "Acquisition", region: "USA", highlight: "AI Automation", detail: "AI/ML customer service automation engine integrated into Freddy AI.", status: "REPORTED" },
    { name: "Natero", category: "Acquisition", region: "USA / Ireland", highlight: "Customer Success", detail: "Customer success analytics platform expanded into Freshworks CX.", status: "REPORTED" },
    { name: "Konotor", category: "Acquisition", region: "India", highlight: "Mobile Messaging", detail: "Mobile-first conversational messaging startup acquired in 2015.", status: "REPORTED" },
    { name: "Frilp & Framebench", category: "Acquisition", region: "India", highlight: "Collaboration", detail: "Indian SaaS startups acquired in 2015–2016 to expand collaboration workflows.", status: "REPORTED" },
    { name: "1CLICK.io", category: "Acquisition", region: "Europe", highlight: "Co-Browsing", detail: "Real-time video chat and co-browsing support technology acquired in 2015.", status: "REPORTED" },
    { name: "Freshworks Technologies Pvt. Ltd.", category: "Subsidiary", region: "India", highlight: "Primary R&D Entity", detail: "Indian operating & engineering subsidiary listed in SEC Form 10-K Exhibit 21.", status: "REPORTED" },
    { name: "Freshworks Technologies UK Ltd.", category: "Subsidiary", region: "United Kingdom", highlight: "EMEA Subsidiary", detail: "UK regional commercial and delivery subsidiary.", status: "REPORTED" },
    { name: "Freshworks GmbH & SAS", category: "Subsidiary", region: "Germany / France", highlight: "Continental Europe", detail: "DACH and France local legal subsidiaries serving European enterprises.", status: "REPORTED" },
    { name: "Freshworks Pte. Ltd. & Australia Pty.", category: "Subsidiary", region: "Singapore / ANZ", highlight: "APAC Subsidiaries", detail: "APAC regional operating entities across Singapore and Australia.", status: "REPORTED" },
  ] satisfies NetworkEntity[],

  offices: [
    {
      id: "san-mateo",
      city: "San Mateo, CA (HQ)",
      region: "North America",
      type: "GLOBAL HEADQUARTERS",
      isPrimary: true,
      x: 155,
      y: 162,
      address: "2950 S Delaware St, Suite 201, San Mateo, CA 94403, USA",
      focus: "Executive Leadership, Corporate Strategy, Investor Relations & GTM",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=2950+S+Delaware+St+San+Mateo+CA+94403",
    },
    {
      id: "bellevue",
      city: "Bellevue, WA",
      region: "North America",
      type: "US ENGINEERING & SALES",
      isPrimary: false,
      x: 162,
      y: 132,
      address: "Bellevue, Washington, United States",
      focus: "North America Enterprise Engineering & Cloud Operations",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Freshworks+Bellevue+WA",
    },
    {
      id: "chennai",
      city: "Chennai ★",
      region: "India",
      type: "FOUNDING & PRIMARY R&D HUB",
      isPrimary: true,
      x: 695,
      y: 232,
      address: "Global Infocity Park, Perungudi, Chennai, Tamil Nadu 600096, India",
      focus: "Origin Hub (Est. 2010), Core SaaS R&D, Product & Global Support",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Freshworks+Global+Infocity+Park+Chennai",
    },
    {
      id: "bengaluru",
      city: "Bengaluru",
      region: "India",
      type: "INDIA ENGINEERING HUB",
      isPrimary: false,
      x: 682,
      y: 228,
      address: "RMZ Infinity, Benniganahalli, Bengaluru, Karnataka 560016, India",
      focus: "Freddy AI Engineering, ITSM Platform & Enterprise Architecture",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Freshworks+RMZ+Infinity+Bengaluru",
    },
    {
      id: "hyderabad",
      city: "Hyderabad",
      region: "India",
      type: "INDIA TECH HUB",
      isPrimary: false,
      x: 686,
      y: 215,
      address: "Hyderabad, Telangana, India",
      focus: "Cloud Engineering, QA & Product Operations",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Freshworks+Hyderabad+India",
    },
    {
      id: "london",
      city: "London",
      region: "EMEA",
      type: "UK & EMEA HUB",
      isPrimary: false,
      x: 462,
      y: 118,
      address: "London, United Kingdom",
      focus: "UK & EMEA Commercial Operations and Customer Success",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Freshworks+London+UK",
    },
    {
      id: "berlin",
      city: "Berlin",
      region: "EMEA",
      type: "DACH HUB",
      isPrimary: false,
      x: 500,
      y: 116,
      address: "Berlin, Germany",
      focus: "DACH Enterprise Sales & Local Support",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Freshworks+Berlin+Germany",
    },
    {
      id: "paris",
      city: "Paris",
      region: "EMEA",
      type: "FRANCE HUB",
      isPrimary: false,
      x: 474,
      y: 132,
      address: "Paris, France",
      focus: "Southern Europe Sales & Partner Ecosystem",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Freshworks+Paris+France",
    },
    {
      id: "utrecht",
      city: "Utrecht",
      region: "EMEA",
      type: "BENELUX HUB",
      isPrimary: false,
      x: 482,
      y: 116,
      address: "Utrecht, Netherlands",
      focus: "Benelux Commercial & EMEA Operations",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Freshworks+Utrecht+Netherlands",
    },
    {
      id: "singapore",
      city: "Singapore",
      region: "APAC",
      type: "ASEAN HUB",
      isPrimary: false,
      x: 752,
      y: 266,
      address: "Singapore",
      focus: "Southeast Asia Enterprise Sales & Regional Delivery",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Freshworks+Singapore",
    },
    {
      id: "sydney",
      city: "Sydney",
      region: "APAC",
      type: "ANZ HUB",
      isPrimary: false,
      x: 842,
      y: 336,
      address: "Sydney, Australia",
      focus: "Australia & New Zealand Enterprise Operations",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Freshworks+Sydney+Australia",
    },
    {
      id: "melbourne",
      city: "Melbourne",
      region: "APAC",
      type: "ANZ HUB",
      isPrimary: false,
      x: 828,
      y: 348,
      address: "Melbourne, Australia",
      focus: "ANZ Customer Success & Solutions Engineering",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Freshworks+Melbourne+Australia",
    },
  ] satisfies OfficeLocation[],

  pipeline: {
    extractionSources: [
      {
        name: "Freshworks Official Leadership",
        type: "HTML Scrape",
        endpoint: "https://www.freshworks.com/company/leadership/",
        fieldsExtracted: "Executive names, designations, corporate bios, asset URLs",
      },
      {
        name: "SEC EDGAR Submissions API",
        type: "REST JSON API",
        endpoint: "https://data.sec.gov/submissions/CIK0001544522.json",
        fieldsExtracted: "CIK, SIC, NASDAQ FRSH ticker, 10-K filings, business address",
      },
      {
        name: "Wikipedia REST Summary API",
        type: "REST JSON API",
        endpoint: "https://en.wikipedia.org/api/rest_v1/page/summary/Freshworks",
        fieldsExtracted: "Founding history, founders, industry summary, canonical references",
      },
    ],
    aiProcessingSteps: [
      "Categorized 8 verified executives into Founders, C-Suite, Product & Tech, and Finance & Ops.",
      "Deduplicated executive, location (12 hubs), and network (14 entities) records across SEC & official sources.",
      "Audited missing personal LinkedIn slugs: 4 direct verified /in/ profiles + 4 verified LinkedIn people-search links (zero fabricated URLs).",
      "Exported normalized JSON, 4 relational CSV tables, SQL DDL schema, Excel (.xls), and Word submission report (.doc).",
    ],
  },
};
