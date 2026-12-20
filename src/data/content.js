import {
  LuBrainCircuit, LuLandmark, LuWorkflow, LuCodeXml, LuCloudCog,
  LuFactory, LuHeadset, LuTruck, LuHeartPulse, LuBriefcase,
  LuCompass, LuLayers, LuGauge, LuTrendingUp,
} from 'react-icons/lu';

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'industries', label: 'Industries' },
  { id: 'insights', label: 'Insights' },
  { id: 'contact', label: 'Contact' },
];

export const principles = [
  {
    number: '01',
    icon: LuCompass,
    title: 'Understand the Business',
    text: "We begin by understanding our clients' operations, challenges and objectives.",
  },
  {
    number: '02',
    icon: LuLayers,
    title: 'Engineer the Right Solution',
    text: 'We combine the right technologies, platforms and engineering capabilities to develop practical solutions.',
  },
  {
    number: '03',
    icon: LuGauge,
    title: 'Deliver Measurable Value',
    text: 'We focus on improving operational efficiency, simplifying processes and creating long-term business value.',
  },
];

export const pillars = [
  { icon: LuBrainCircuit, title: 'Artificial Intelligence', text: 'Enterprise AI and intelligent automation.' },
  { icon: LuWorkflow, title: 'Business Automation', text: 'Smarter processes and workflows.' },
  { icon: LuCodeXml, title: 'Software Engineering', text: 'Custom enterprise applications and integrations.' },
  { icon: LuTrendingUp, title: 'Digital Transformation', text: 'Modernising business operations.' },
];

export const services = [
  {
    id: 'enterprise-ai',
    number: '01',
    icon: LuBrainCircuit,
    title: 'Enterprise AI Solutions',
    summary: 'Put artificial intelligence to work inside your real business workflows — with clear boundaries, human oversight and measurable outcomes.',
    points: [
      'AI-powered business applications',
      'Intelligent document processing',
      'AI assistants and enterprise agents',
      'AI-powered data analysis',
    ],
  },
  {
    id: 'finance-automation',
    number: '02',
    icon: LuLandmark,
    title: 'Finance & Accounting Automation',
    summary: 'Remove repetitive manual work from order-to-cash and finance operations, reduce errors and keep a clean audit trail.',
    points: [
      'Order-to-Cash automation',
      'Accounts Receivable workflows',
      'Accounts Payable automation',
      'Collections and dispute management',
      'Financial reporting automation',
    ],
  },
  {
    id: 'process-automation',
    number: '03',
    icon: LuWorkflow,
    title: 'Business Process Automation',
    summary: 'Streamline approvals, cases and cross-team workflows so work moves faster and every step stays visible.',
    points: [
      'Workflow automation',
      'Approval management',
      'Case management systems',
      'Process optimisation',
    ],
  },
  {
    id: 'software-engineering',
    number: '04',
    icon: LuCodeXml,
    title: 'Software & Application Development',
    summary: 'Engineer dependable enterprise applications and integrations built around how your business actually operates.',
    points: [
      'Custom enterprise software',
      'Web applications and portals',
      'API development and integrations',
      'Application modernisation',
    ],
  },
  {
    id: 'consulting',
    number: '05',
    icon: LuCloudCog,
    title: 'Technology Consulting & Integration',
    summary: 'Connect strategy to delivery — from business analysis and roadmaps to integrated, modern enterprise systems.',
    points: [
      'Business analysis',
      'Digital transformation',
      'Enterprise systems and ERP integration',
      'Technology strategy and roadmap',
    ],
  },
];

export const industries = [
  {
    icon: LuLandmark,
    name: 'Banking and Financial Services',
    text: 'Modernise lending, collections and reporting with secure, compliant automation and intelligent workflows.',
    focus: ['Order-to-Cash automation', 'Accounts Receivable workflows', 'Financial reporting'],
  },
  {
    icon: LuFactory,
    name: 'Manufacturing and Industrial Enterprises',
    text: 'Connect operations, automate approvals and case management, and gain visibility across plants and back offices.',
    focus: ['Workflow automation', 'Process optimisation', 'Systems integration'],
  },
  {
    icon: LuHeadset,
    name: 'Business Process Outsourcing',
    text: 'Scale service delivery with intelligent automation, AI assistants and standardised, measurable processes.',
    focus: ['AI assistants and enterprise agents', 'Case management systems', 'Process optimisation'],
  },
  {
    icon: LuTruck,
    name: 'Logistics and Supply Chain',
    text: 'Streamline document-heavy workflows and approvals across partners, warehouses and transport operations.',
    focus: ['Intelligent document processing', 'Workflow automation', 'API integrations'],
  },
  {
    icon: LuHeartPulse,
    name: 'Healthcare',
    text: 'Reduce administrative burden with secure, digitised workflows and intelligent document handling.',
    focus: ['Approval management', 'Intelligent document processing', 'Web portals'],
  },
  {
    icon: LuBriefcase,
    name: 'Professional Services',
    text: 'Automate finance, client onboarding and reporting so your teams can focus on billable, high-value work.',
    focus: ['Accounts Payable automation', 'Financial reporting automation', 'Custom enterprise software'],
  },
];

export const insights = [
  {
    slug: 'ai-transforming-accounts-receivable',
    title: 'How AI is Transforming Accounts Receivable Operations',
    category: 'Finance Automation',
    excerpt: 'From manual chasing to intelligent prioritisation — how AI helps finance teams collect faster with less effort.',
    body: [
      'Accounts Receivable teams still spend hours matching payments, chasing invoices and reconciling accounts by hand. AI changes this by classifying incoming documents, matching payments automatically and prioritising collection effort where it matters most.',
      'Intelligent document processing extracts invoice and remittance data without manual entry, while AI-powered workflows flag discrepancies early and suggest the next best action for collectors. The result is fewer errors, faster cash application and a healthier cash flow.',
      'At Averis, we start with the existing AR process — understanding its pain points before automating anything. The goal is not technology for its own sake, but measurable improvement in days sales outstanding (DSO) and team productivity.',
    ],
  },
  {
    slug: 'five-finance-processes-to-automate',
    title: 'Five Finance Processes That Businesses Can Automate',
    category: 'Finance Automation',
    excerpt: 'Invoice processing, reconciliations, approvals, reporting and collections — five high-impact starting points.',
    body: [
      'Most finance teams automate in the wrong order — starting with what is technically easy rather than what saves the most time. These five processes consistently deliver the fastest return.',
      'Accounts Payable invoice processing, bank and account reconciliations, multi-level approval workflows, recurring financial reporting, and collections follow-up top the list. Each removes repetitive manual work and creates a cleaner audit trail.',
      'Start with one process, measure the before-and-after, then expand. Small, measurable wins build the confidence needed for larger transformation.',
    ],
  },
  {
    slug: 'ai-agents-enterprise-workflows',
    title: 'How AI Agents Can Improve Enterprise Workflows',
    category: 'Enterprise AI',
    excerpt: 'AI agents move beyond chatbots: they observe, decide and act inside real business processes — with human oversight.',
    body: [
      'Traditional automation follows fixed rules. AI agents go further: they interpret context, gather information from enterprise systems, and take multi-step actions — drafting responses, routing cases, or preparing approvals for human review.',
      'In enterprise workflows this means faster case handling, consistent decisions and staff freed from routine coordination work. The key is designing clear boundaries: what the agent may do autonomously, and where a person must approve.',
      'Averis designs AI assistants and enterprise agents around your actual processes, integrations and controls — so intelligence improves outcomes instead of creating new risks.',
    ],
  },
  {
    slug: 'better-erp-integrations',
    title: 'Why Businesses Need Better ERP Integrations',
    category: 'Digital Transformation',
    excerpt: 'Disconnected systems create duplicate data and manual workarounds. Good ERP integration fixes both.',
    body: [
      'When ERP systems do not talk to satellite applications — CRM, portals, billing tools, approval systems — teams re-enter data, reconcile spreadsheets and work around the system instead of through it.',
      'Well-designed integrations use APIs and reliable middleware to keep data consistent at the source, validate it in transit and log every exchange. That reduces errors and gives leadership a single version of the truth.',
      'Before integrating, map the business process end to end. Integration built on a broken process simply automates the mess faster.',
    ],
  },
  {
    slug: 'manual-to-intelligent-automation',
    title: 'From Manual Processes to Intelligent Automation',
    category: 'Business Process Automation',
    excerpt: 'A practical path from spreadsheet-driven work to intelligent, measurable automation.',
    body: [
      'Every organisation has manual processes held together by inboxes, spreadsheets and tribal knowledge. They work — until volume grows, people leave, or errors appear in front of a customer.',
      'The journey to intelligent automation starts with documenting how work actually flows today, identifying where AI and workflow automation create leverage, and piloting on a contained process.',
      'Measured pilots, clear ownership and iterative rollout turn automation from a technology project into lasting operational improvement. That is the outcome-driven approach Averis is built on.',
    ],
  },
];

// Placeholder contact details — replace with official email / phone / location before launch.
export const contact = {
  email: 'hello@averis.example',
  phone: '+91 00000 00000',
  phoneHref: '+910000000000',
  location: 'India',
  coverage: 'Serving clients across international markets',
};
