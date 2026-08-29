// ─── Services ───────────────────────────────────────────────────────────────
export const services = [
  {
    id: "custom-software",
    icon: "Code2",
    title: "Custom Software Development",
    description: "Tailored enterprise-grade software solutions built from the ground up by deepmind soft engineers to match your exact business requirements.",
    tags: ["Web", "Desktop", "API"],
  },
  {
    id: "erp",
    icon: "LayoutGrid",
    title: "ERP Solutions",
    description: "End-to-end enterprise resource planning systems that unify your operations, finance, HR, inventory, and supply chain.",
    tags: ["SAP", "Odoo", "Custom ERP"],
  },
  {
    id: "crm",
    icon: "Users",
    title: "CRM Development",
    description: "Customer relationship management platforms that supercharge your sales pipeline, customer retention, and automated outreach.",
    tags: ["Salesforce", "HubSpot", "Custom CRM"],
  },
  {
    id: "saas",
    icon: "Cloud",
    title: "SaaS Platform Development",
    description: "Scalable multi-tenant SaaS products with automated bKash/Nagad/Stripe subscription billing, analytics, and high availability.",
    tags: ["B2B", "B2C", "Multi-tenant"],
  },
  {
    id: "ecommerce",
    icon: "ShoppingCart",
    title: "E-Commerce Solutions",
    description: "High-converting online stores with seamless UX, local Bangladeshi & international payment gateway integrations, and real-time inventory.",
    tags: ["Custom", "Shopify", "WooCommerce"],
  },
  {
    id: "nonprofit",
    icon: "Heart",
    title: "Non-Profit Software",
    description: "Donor management, grant tracking, and volunteer coordination platforms tailored for NGOs and charitable organizations.",
    tags: ["Donor Mgmt", "Grants", "NGO CRM"],
  },
  {
    id: "mobile",
    icon: "Smartphone",
    title: "Mobile App Development",
    description: "Native and cross-platform iOS & Android mobile applications built with Flutter and React Native with offline sync.",
    tags: ["iOS", "Android", "Flutter"],
  },
  {
    id: "website",
    icon: "Globe",
    title: "Website Development",
    description: "High-performance, SEO-optimized corporate websites and web portals built with Next.js for lightning-fast speeds.",
    tags: ["Next.js", "React", "SEO"],
  },
  {
    id: "lts",
    icon: "Shield",
    title: "LTS Maintenance & Support",
    description: "Long-term support contracts with 24/7 proactive monitoring, security patches, and guaranteed SLA response times from Bangladesh.",
    tags: ["24/7 Support", "SLA", "Security"],
  },
];

// ─── Industries ──────────────────────────────────────────────────────────────
export const industries = [
  { id: "healthcare", icon: "🏥", label: "Healthcare & Pharma" },
  { id: "finance", icon: "🏦", label: "Fintech & Banking" },
  { id: "retail", icon: "🛍️", label: "Retail & E-commerce" },
  { id: "education", icon: "🎓", label: "Education & EdTech" },
  { id: "logistics", icon: "🚚", label: "Logistics & Supply Chain" },
  { id: "realestate", icon: "🏗️", label: "Real Estate & Construction" },
  { id: "ngo", icon: "🤝", label: "NGO & Non-Profit" },
  { id: "manufacturing", icon: "🏭", label: "RMG & Manufacturing" },
  { id: "hospitality", icon: "🏨", label: "Hospitality & Tourism" },
  { id: "professional", icon: "💼", label: "Professional Services" },
  { id: "aviation", icon: "✈️", label: "Aviation & Travel" },
  { id: "government", icon: "🏛️", label: "Government & Public Sector" },
];

// ─── Products ────────────────────────────────────────────────────────────────
export const products = [
  {
    id: "deepmind-erp",
    name: "deepmind ERP",
    tagline: "Enterprise Resource Planning, Reimagined",
    description: "A comprehensive ERP suite built for modern enterprises in Bangladesh and globally. Unify accounts, HR, supply chain, and operations.",
    color: "from-violet-500 to-purple-700",
    accent: "#8B5CF6",
    stats: [
      { label: "Companies", value: "140+" },
      { label: "Modules", value: "20+" },
      { label: "Uptime", value: "99.9%" },
    ],
    features: ["Multi-currency (BDT/USD/EUR)", "bKash/Nagad/Bank integration", "Real-time dashboard", "Role-based access control"],
  },
  {
    id: "deepmind-crm",
    name: "deepmind CRM",
    tagline: "Close Deals. Build Relationships.",
    description: "A smart CRM that combines omnichannel customer conversations, WhatsApp/SMS automation, and pipeline analytics.",
    color: "from-cyan-500 to-blue-600",
    accent: "#00D4FF",
    stats: [
      { label: "Users", value: "12,000+" },
      { label: "Deals Closed", value: "৳150 Cr+" },
      { label: "Avg. ROI", value: "340%" },
    ],
    features: ["WhatsApp & SMS sync", "Lead scoring", "Automated pipeline", "Analytics hub"],
  },
  {
    id: "shopvault",
    name: "ShopVault BD",
    tagline: "Commerce Without Limits",
    description: "A headless e-commerce engine built for hyper-fast transactions, supporting local couriers (Steadfast, Pathao, RedX) and gateway checkout.",
    color: "from-emerald-500 to-teal-600",
    accent: "#10B981",
    stats: [
      { label: "GMV Processed", value: "৳250 Cr+" },
      { label: "Active Stores", value: "500+" },
      { label: "Conversion Lift", value: "+45%" },
    ],
    features: ["Headless commerce", "Courier API integrations", "bKash/Nagad/Cards checkout", "Real-time inventory"],
  },
  {
    id: "pocketops",
    name: "PocketOps Mobile",
    tagline: "Manage Operations on the Go",
    description: "A mobile-first field operations and task tracking app giving managers real-time visibility into staff activities and field operations.",
    color: "from-orange-500 to-rose-600",
    accent: "#F97316",
    stats: [
      { label: "Daily Active Users", value: "20,000+" },
      { label: "Tasks Logged", value: "3M+" },
      { label: "Play Store Rating", value: "4.9 ⭐" },
    ],
    features: ["Live GPS tracking", "Offline task sync", "Instant KPI alerts", "Daily attendance report"],
  },
];

// ─── Process Steps ────────────────────────────────────────────────────────────
export const processSteps = [
  { step: 1, title: "Discovery", description: "We understand your strategic vision, operational workflow, and business pain points to architect a custom blueprint.", icon: "Search" },
  { step: 2, title: "Analysis", description: "System feasibility, security modeling, and infrastructure cost estimates mapped out in detail.", icon: "BarChart3" },
  { step: 3, title: "UI/UX Design", description: "Interactive wireframes and modern interfaces created in Figma tailored to your target audience.", icon: "Palette" },
  { step: 4, title: "Development", description: "Agile 2-week sprints with clean code, unit testing, and continuous integration by senior engineers.", icon: "Code2" },
  { step: 5, title: "QA Testing", description: "Stringent security checks, regression testing, and load simulations across mobile and desktop devices.", icon: "CheckCircle" },
  { step: 6, title: "Deployment", description: "Production launch on high-availability cloud infrastructure with zero-downtime rollback strategies.", icon: "Rocket" },
  { step: 7, title: "Support (UTC+6)", description: "Proactive 24/7 monitoring, security patches, and localized SLA support from our Bangladesh team.", icon: "Headphones" },
];

// ─── Tech Stack ───────────────────────────────────────────────────────────────
export const techCategories = [
  {
    name: "Frontend",
    color: "#6C63FF",
    techs: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Vue.js", "Angular"],
  },
  {
    name: "Backend",
    color: "#00D4FF",
    techs: ["Node.js", "Python", "Django", "Go", "Laravel", "Spring Boot"],
  },
  {
    name: "Mobile",
    color: "#10B981",
    techs: ["Flutter", "React Native", "Swift (iOS)", "Kotlin (Android)", "Expo"],
  },
  {
    name: "Database",
    color: "#F59E0B",
    techs: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Elasticsearch", "Firebase"],
  },
  {
    name: "Cloud & DevOps",
    color: "#EF4444",
    techs: ["AWS", "Google Cloud", "DigitalOcean", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    name: "AI & Data",
    color: "#8B5CF6",
    techs: ["OpenAI", "PyTorch", "TensorFlow", "LangChain", "LLMs", "Pandas"],
  },
];

export const techMarquee = [
  "Next.js", "React", "Node.js", "Python", "Flutter", "PostgreSQL",
  "AWS", "Docker", "TypeScript", "bKash Gateway", "Kubernetes", "Redis",
  "MongoDB", "Django", "Laravel", "Firebase", "Go", "OpenAI",
];

// ─── Portfolio ────────────────────────────────────────────────────────────────
export const portfolioItems = [
  { id: 1, title: "CarePoint Healthcare ERP", category: "ERP", description: "Hospital and patient management system for multi-branch diagnostic centers in Dhaka.", tags: ["Healthcare", "ERP", "React"], color: "#6C63FF" },
  { id: 2, title: "ApexFin CRM", category: "CRM", description: "Financial advisory and client relationship platform managing 15,000+ active portfolios.", tags: ["Finance", "CRM", "Node.js"], color: "#00D4FF" },
  { id: 3, title: "DeshiBazar Marketplace", category: "E-commerce", description: "Multi-vendor grocery and lifestyle app with live delivery dispatch and bKash instant checkout.", tags: ["E-commerce", "Mobile", "Flutter"], color: "#10B981" },
  { id: 4, title: "SkillUp Academy LMS", category: "SaaS", description: "Next-gen e-learning platform serving over 80,000 students across Bangladesh.", tags: ["EdTech", "SaaS", "Next.js"], color: "#F59E0B" },
  { id: 5, title: "Alokito Foundation NGO", category: "NGO", description: "Grant management and donor tracking platform with transparent fund allocation dashboards.", tags: ["NGO", "CRM", "Laravel"], color: "#EF4444" },
  { id: 6, title: "FastCargo BD Tracker", category: "Mobile", description: "Nationwide freight logistics and truck dispatch mobile app with live GPS map tracking.", tags: ["Logistics", "Mobile", "Flutter"], color: "#8B5CF6" },
  { id: 7, title: "UrbanHoldings ERP", category: "ERP", description: "Real estate and construction management suite managing 45+ ongoing high-rise projects.", tags: ["Real Estate", "ERP", "Next.js"], color: "#EC4899" },
  { id: 8, title: "StyleHub E-Store", category: "E-commerce", description: "Headless fashion storefront with AI recommendations driving 42% revenue increase.", tags: ["Retail", "E-commerce", "AI"], color: "#14B8A6" },
  { id: 9, title: "CloudOps SaaS Portal", category: "SaaS", description: "Automated server deployment and monitoring toolkit used by 250+ dev teams.", tags: ["DevOps", "SaaS", "Python"], color: "#F97316" },
];

export const portfolioCategories = ["All", "ERP", "CRM", "E-commerce", "SaaS", "NGO", "Mobile"];

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const testimonials = [
  {
    id: 1,
    name: "Rafiqul Islam",
    role: "Managing Director, CarePoint Health",
    avatar: "RI",
    rating: 5,
    text: "deepmind soft delivered our hospital ERP on schedule with zero flaws. Our administrative paperwork dropped by 65% in the first 3 months. Their Bangladesh-based team is always responsive.",
  },
  {
    id: 2,
    name: "Tanzina Ahmed",
    role: "CEO, DeshiBazar Retail",
    avatar: "TA",
    rating: 5,
    text: "Building our multi-vendor mobile app with deepmind soft was the best decision. The Flutter app is fast, payment integrations with bKash and Nagad work seamlessly, and our customers love it.",
  },
  {
    id: 3,
    name: "David H. Miller",
    role: "Head of Digital, GlobalTrade Corp",
    avatar: "DM",
    rating: 5,
    text: "Working with the deepmind soft engineering team from Bangladesh was smooth and efficient. Their adherence to international code standards and UTC+6 overlap made communication effortless.",
  },
  {
    id: 4,
    name: "Anisur Rahman",
    role: "Director of Operations, FastCargo BD",
    avatar: "AR",
    rating: 5,
    text: "The real-time fleet tracking app deepmind soft engineered handles over 1,200 drivers across Bangladesh every single day without lagging. Exceptional software craft.",
  },
  {
    id: 5,
    name: "Nusrat Jahan",
    role: "Executive Director, Alokito NGO",
    avatar: "NJ",
    rating: 5,
    text: "deepmind soft built our donor platform with utmost care and transparency. They understood our social mission and delivered a world-class system at very reasonable rates.",
  },
  {
    id: 6,
    name: "Farhan Chowdhury",
    role: "CTO, SkillUp Academy",
    avatar: "FC",
    rating: 5,
    text: "Their Next.js and Cloud architecture scaled effortlessly when our student base surged from 5,000 to 80,000 concurrent learners. deepmind soft is true to their motto: Technology You Can Trust.",
  },
];

// ─── Support Plans (BDT Currency) ──────────────────────────────────────────────
export const supportPlans = [
  {
    name: "Basic Support",
    monthlyPrice: 35000,
    annualPrice: 29000,
    currency: "৳",
    description: "Essential maintenance for small business websites and apps.",
    features: [
      "Standard business hours support (UTC+6, Bangladesh)",
      "Email & WhatsApp ticket support",
      "4-hour response SLA",
      "Monthly server health and security reports",
      "Critical bug fixes & core updates",
      "1 dedicated support engineer",
    ],
    notIncluded: ["24/7 emergency hotline", "Priority escalation", "Custom feature development"],
    highlight: false,
  },
  {
    name: "Pro Support",
    monthlyPrice: 95000,
    annualPrice: 79000,
    currency: "৳",
    description: "Comprehensive support for growing business applications and e-commerce.",
    features: [
      "Extended hours support (8 AM – 11 PM UTC+6)",
      "Direct WhatsApp, Phone & Email support",
      "1-hour rapid response SLA",
      "Weekly automated security & backup audits",
      "Bug fixes + 15 hours of minor feature enhancements",
      "2 dedicated software engineers",
      "Monthly strategic advisory meeting",
      "Database & speed optimization",
    ],
    notIncluded: ["24/7 overnight hotline"],
    highlight: true,
  },
  {
    name: "Enterprise SLA",
    monthlyPrice: 240000,
    annualPrice: 199000,
    currency: "৳",
    description: "Mission-critical 24/7 SLA support for large enterprises and fintech.",
    features: [
      "24/7/365 round-the-clock emergency support",
      "Dedicated priority hotline & direct Slack channel",
      "15-minute emergency response SLA",
      "Real-time uptime & infrastructure monitoring",
      "Proactive security penetration & DDoS protection",
      "Dedicated team (4+ senior engineers + Lead Architect)",
      "35 hours of custom feature development included",
      "Guaranteed 99.9% uptime SLA with credits",
    ],
    notIncluded: [],
    highlight: false,
  },
];

// ─── Pricing Tiers (BDT Currency) ──────────────────────────────────────────────
export const pricingTiers = [
  {
    name: "Starter Project",
    monthlyPrice: 150000,
    annualPrice: 120000,
    currency: "৳",
    description: "Ideal for startups and growing businesses needing a polished MVP or corporate web app.",
    features: [
      "Up to 5 core business modules",
      "Next.js responsive web application",
      "Admin control panel with role management",
      "REST / GraphQL API backend",
      "bKash / Nagad / SSLCommerz gateway integration",
      "3-month post-launch warranty & bug support",
      "SEO setup & Google Analytics integration",
      "Complete source code & IP ownership transfer",
    ],
    notIncluded: ["Native mobile apps", "AI/ML models", "24/7 dedicated support"],
    highlight: false,
    cta: "Start Your Project",
  },
  {
    name: "Professional Suite",
    monthlyPrice: 450000,
    annualPrice: 380000,
    currency: "৳",
    description: "Full-scale custom software, CRM, or E-Commerce platform built for high volume.",
    features: [
      "Unlimited custom modules & workflows",
      "Web portal + iOS & Android mobile apps (Flutter)",
      "Advanced analytics & live business reporting",
      "Complete payment, SMS, & WhatsApp automation",
      "Multi-branch and multi-warehouse support",
      "6-month post-launch warranty & SLA support",
      "AI-driven automations & smart search",
      "Dedicated Project Manager & Senior Architect",
      "Automated CI/CD pipeline on AWS / Cloud",
    ],
    notIncluded: [],
    highlight: true,
    cta: "Most Popular Choice",
  },
  {
    name: "Enterprise Custom",
    monthlyPrice: null,
    annualPrice: null,
    currency: "৳",
    description: "Large-scale ERP, FinTech, and custom systems with tailor-made architecture.",
    features: [
      "Fully customized architecture & dedicated engineering pod",
      "High-concurrency distributed systems (millions of users)",
      "On-premise / Hybrid cloud deployment",
      "Compliance with ISO 27001, SOC 2, and local regulations",
      "12-month dedicated SLA warranty",
      "On-site sprint reviews at your office in Bangladesh",
      "100% intellectual property & source code guarantee",
      "Comprehensive training for your internal IT staff",
    ],
    notIncluded: [],
    highlight: false,
    cta: "Request Custom Proposal",
  },
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────
export const faqs = [
  { q: "Where is deepmind soft located and what are your operating hours?", a: "deepmind soft is headquartered in Dhaka, Bangladesh (Asia/Dhaka time zone, UTC+6). Our standard office hours are Sunday through Thursday, 9:00 AM – 6:00 PM BST, with 24/7 emergency SLA support available for enterprise clients." },
  { q: "Do you accept payments in Bangladeshi Taka (BDT)?", a: "Yes, we accept payments in Bangladeshi Taka (BDT) via Corporate Bank Transfer (BEFTN/RTGS/NPSB), Cheque, as well as digital payments (bKash/Nagad). For international clients, we accept USD, EUR, and GBP wire transfers." },
  { q: "How long does a typical software project take with deepmind soft?", a: "A standard web application or MVP takes 4 to 8 weeks. Enterprise ERP and multi-platform SaaS solutions typically take 3 to 6 months. We provide an exact sprint schedule during the Discovery stage." },
  { q: "Who owns the source code and intellectual property after completion?", a: "You own 100% of the code, IP rights, design assets, and database architecture. Upon milestone completion and final handover, all repository access and credentials are transferred to your company with zero vendor lock-in." },
  { q: "Can deepmind soft integrate local Bangladeshi payment gateways and couriers?", a: "Yes! We have extensive experience integrating bKash, Nagad, Rocket, Upay, SSLCommerz, Shurjopay, Foster, as well as courier APIs like Steadfast, Pathao, RedX, and Paperfly." },
  { q: "Do you sign Non-Disclosure Agreements (NDAs)?", a: "Absolutely. Before discussing any proprietary business processes, client lists, or ideas, we execute a legally binding mutual NDA to guarantee absolute confidentiality." },
  { q: "How do you manage communication during active development?", a: "We provide you with a dedicated Project Manager and communication channels (Slack/WhatsApp group, Jira/Linear task board, and bi-weekly Zoom/Google Meet video demos) so you can review progress in real time." },
  { q: "Do you offer post-launch maintenance and technical support?", a: "Every project built by deepmind soft includes a complimentary 90-day bug-free warranty. Afterwards, you can select one of our ongoing Support Plans (Basic, Pro, or Enterprise) tailored to your operational needs." },
  { q: "Can deepmind soft take over and modernize existing legacy software?", a: "Yes, our engineers frequently perform code audits, cloud migrations, and performance overhauls on existing legacy codebases (PHP, .NET, Java, etc.) to bring them up to modern standards." },
  { q: "What is deepmind soft's standard payment milestone structure?", a: "Our typical structure is milestone-based: 30% upfront on contract signing, 40% upon prototype and backend completion on staging, and 30% upon final acceptance testing and production deployment." },
];

// ─── Blog Posts ───────────────────────────────────────────────────────────────
export const blogPosts = [
  {
    id: 1,
    title: "How Modern ERP Systems Are Transforming Bangladeshi Businesses in 2026",
    excerpt: "Why traditional spreadsheet management is hurting local companies and how modern cloud ERPs save 30+ hours per week per department.",
    author: "Mehedi Hasan",
    authorRole: "Lead Solutions Architect",
    date: "Aug 18, 2026",
    readTime: "7 min read",
    category: "ERP",
    categoryColor: "#6C63FF",
  },
  {
    id: 2,
    title: "Integrating bKash & Nagad with Next.js & Node.js: A Developer's Practical Guide",
    excerpt: "Step-by-step architecture for seamless, webhook-verified tokenized payment checkout with automatic reconciliation.",
    author: "Tanvir Ahmed",
    authorRole: "Senior Backend Engineer",
    date: "Aug 10, 2026",
    readTime: "6 min read",
    category: "Fintech",
    categoryColor: "#00D4FF",
  },
  {
    id: 3,
    title: "Why Flutter is the Best Choice for Cross-Platform Apps in Asia/Bangladesh",
    excerpt: "How a single codebase delivers smooth 60fps performance across budget Android phones and premium iPhones with offline-first capabilities.",
    author: "Sabbir Hossain",
    authorRole: "Mobile Lead",
    date: "Jul 25, 2026",
    readTime: "5 min read",
    category: "Mobile",
    categoryColor: "#10B981",
  },
  {
    id: 4,
    title: "Cloud Infrastructure Best Practices: Scaling to 100k Concurrent Users with Zero Downtime",
    excerpt: "Real-world lessons from deepmind soft's DevOps team on container orchestration, Redis caching, and PostgreSQL read replicas.",
    author: "Shakil Rahman",
    authorRole: "DevOps Specialist",
    date: "Jul 12, 2026",
    readTime: "9 min read",
    category: "Cloud",
    categoryColor: "#F59E0B",
  },
];

// ─── Team ─────────────────────────────────────────────────────────────────────
export const teamMembers = [
  { id: 1, name: "Mehedi Hasan", role: "Founder & Chief Executive Officer", bio: "Tech visionary with 12+ years directing enterprise software architecture and digital transformation at deepmind soft.", initials: "MH", linkedin: "#", twitter: "#", github: "#" },
  { id: 2, name: "Tanvir Ahmed", role: "Chief Technology Officer", bio: "Ex-lead architect specializing in distributed microservices, cloud security, and ultra-high-throughput systems.", initials: "TA", linkedin: "#", twitter: "#", github: "#" },
  { id: 3, name: "Sabbir Hossain", role: "Head of Mobile Engineering", bio: "Flutter & iOS specialist with 5M+ app downloads under his belt across South Asia and global markets.", initials: "SH", linkedin: "#", twitter: "#", github: "#" },
  { id: 4, name: "Fatema Tuz Zohra", role: "Head of Product Design (UI/UX)", bio: "Design strategist crafting intuitive user experiences, accessibility, and high-conversion enterprise interfaces.", initials: "FZ", linkedin: "#", twitter: "#", github: "#" },
  { id: 5, name: "Shakil Rahman", role: "Lead DevOps & Cloud Engineer", bio: "AWS & Kubernetes certified engineer keeping client platforms resilient with 99.99% uptime guarantees.", initials: "SR", linkedin: "#", twitter: "#", github: "#" },
  { id: 6, name: "Nasimul Haque", role: "Principal Full-Stack Engineer", bio: "Next.js, TypeScript, and Node.js expert specializing in rapid full-stack architecture and real-time sockets.", initials: "NH", linkedin: "#", twitter: "#", github: "#" },
  { id: 7, name: "Sadia Islam", role: "Head of QA & Quality Assurance", bio: "ISTQB-certified lead overseeing automated end-to-end regression suites and zero-defect deployments.", initials: "SI", linkedin: "#", twitter: "#", github: "#" },
  { id: 8, name: "Kazi Rayhan", role: "Lead AI & Data Engineer", bio: "Pioneering practical AI integrations, LLM workflows, and predictive analytics for deepmind soft clients.", initials: "KR", linkedin: "#", twitter: "#", github: "#" },
];

// ─── Careers ──────────────────────────────────────────────────────────────────
export const jobListings = [
  { id: 1, title: "Senior Full-Stack Engineer (Next.js / Node.js)", department: "Engineering", location: "Dhaka, Bangladesh (Hybrid/Remote)", type: "Full-time", experience: "4+ years", skills: ["Next.js", "TypeScript", "PostgreSQL", "Node.js"] },
  { id: 2, title: "Senior Mobile Application Developer (Flutter)", department: "Mobile Team", location: "Dhaka / Remote", type: "Full-time", experience: "3+ years", skills: ["Flutter", "Dart", "REST APIs", "State Management"] },
  { id: 3, title: "DevOps & Cloud Infrastructure Engineer", department: "Infrastructure", location: "Dhaka / Remote", type: "Full-time", experience: "3+ years", skills: ["AWS", "Docker", "Kubernetes", "CI/CD"] },
  { id: 4, title: "UI/UX Product Designer", department: "Design Studio", location: "Dhaka (Hybrid)", type: "Full-time", experience: "2+ years", skills: ["Figma", "Design Systems", "Prototyping", "User Research"] },
  { id: 5, title: "AI / Python Backend Engineer", department: "AI & Data", location: "Dhaka / Remote", type: "Full-time", experience: "3+ years", skills: ["Python", "FastAPI", "OpenAI", "LangChain"] },
  { id: 6, title: "Enterprise Account Executive / BD Lead", department: "Growth & Sales", location: "Dhaka (HQ)", type: "Full-time", experience: "3+ years", skills: ["B2B Sales", "Client Management", "Enterprise IT"] },
];

export const benefits = [
  { icon: "💰", title: "Competitive BDT Salary", desc: "Top-tier compensation benchmarked against top tech firms with bi-annual performance bonuses" },
  { icon: "🌍", title: "Hybrid / Remote Flexibility", desc: "Work from our Dhaka office or remotely with flexible hours aligned to UTC+6" },
  { icon: "📚", title: "Learning & Certifications", desc: "Annual professional development and cloud certification sponsorship budget" },
  { icon: "🏥", title: "Health & Wellness", desc: "Comprehensive medical and emergency health coverage for team members" },
  { icon: "🏖️", title: "Paid Time Off & Festival Bonuses", desc: "Generous annual leave policy plus two guaranteed festival bonuses every year" },
  { icon: "⚡", title: "High-End Hardware", desc: "MacBook Pro or high-end workstation setup provided on your first day" },
  { icon: "🍕", title: "Team Lunches & Retreats", desc: "Daily catered snacks, premium coffee, and annual company beach retreats in Cox's Bazar" },
  { icon: "📈", title: "Career Progression", desc: "Clear promotion frameworks, mentorship from leads, and leadership tracks" },
  { icon: "👶", title: "Family & Parental Leave", desc: "Generous paid maternity and paternity leave policies for all parents" },
];

// ─── Social & Contact Information ─────────────────────────────────────────────
export const companySocials = {
  email: "contact@deepmindsoft.com",
  careersEmail: "hr@deepmindsoft.com",
  supportEmail: "support@deepmindsoft.com",
  phone: "+880 1700-000000",
  whatsapp: "+880 1700-000000",
  address: "House 24, Road 11, Block D, Banani, Dhaka 1213, Bangladesh",
  officeHours: "Sun–Thu: 9:00 AM – 6:00 PM (BST)",
  timezone: "Asia/Dhaka (UTC+6)",
  facebook: "https://facebook.com/deepmindsoft",
  instagram: "https://instagram.com/deepmindsoft",
  linkedin: "https://linkedin.com/company/deepmindsoft",
  github: "https://github.com/deepmindsoft",
  twitter: "https://twitter.com/deepmindsoft",
  tiktok: "https://tiktok.com/@deepmindsoft",
  youtube: "https://youtube.com/@deepmindsoft",
  googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.050541784918!2d90.40310337589724!3d23.780327387600705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7715a40c603%3A0xec01cd75f33139f7!2sBanani%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd",
  googleMapsLink: "https://maps.google.com/?q=Banani,+Dhaka,+Bangladesh",
};

// ─── Hero Section ─────────────────────────────────────────────────────────────
export const heroContent = {
  badge: "🇧🇩 Asia/Bangladesh • UTC +6 • Technology You Can Trust",
  titleMain: "Enterprise Software",
  titleGradient: "By Deepmind soft",
  subtitle: "Deepmind soft delivers mission-critical custom software, ERP, CRM, SaaS platforms, and mobile apps that empower leading businesses in Bangladesh and worldwide.",
  primaryCtaText: "Start Your Project (BDT)",
  primaryCtaLink: "#contact",
  secondaryCtaText: "View Our Work",
  secondaryCtaLink: "#portfolio",
  stats: [
    { num: "500+", label: "Projects Done" },
    { num: "200+", label: "Happy Clients" },
    { num: "98%", label: "Satisfaction" },
    { num: "10+", label: "Years Experience" },
  ],
  techBadges: ["Next.js", "React", "Node.js", "Flutter", "AWS", "Python", "PostgreSQL", "bKash API"],
  mockup: {
    title: "Deepmind soft — Enterprise ERP (BDT)",
    kpis: [
      { label: "Monthly Revenue", val: "৳ 2.8 Cr", change: "+18%" },
      { label: "Active Projects", val: "142", change: "+12%" },
      { label: "Engineers", val: "100+", change: "+25%" },
    ],
    showcaseProjects: ["CarePoint Healthcare ERP", "ApexFin CRM", "DeshiBazar App", "SkillUp LMS"],
  },
};
