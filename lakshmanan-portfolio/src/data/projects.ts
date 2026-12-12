/* ───────────────────────── EDIT HERE ─────────────────────────
   All seven case studies share this one structure, so every page
   looks and reads the same. Edit text here; the pages update.

   Honesty rules used in this file:
   • Metrics appear only where you reported them in your portfolio deck.
   • Personas are proto-personas built from real project roles, not research data.
   • Emotion scores (1–5) are qualitative, to draw the journey curve.          */

export type Persona = {
  name: string; role: string; quote: string
  goals: string[]; pains: string[]; needs: string[]
  tools: string[]; context: string[]
}
export type JourneyStage = {
  stage: string; action: string; thought: string; emotion: 1 | 2 | 3 | 4 | 5
  pain: string; opportunity: string; solution: string
}
export type Prototype = {
  tool: 'Figma' | 'Adobe XD'
  shareUrl: string          // the link you open in a browser; '' if not public yet
  device: 'desktop' | 'phone'
  fallbackUrl?: string      // shown when shareUrl is empty (e.g. Behance)
}
export type Slider = { title: string; caption: string; before: string; after: string; beforeLabel: string; afterLabel: string }

export type Project = {
  slug: string; title: string; short: string; tagline: string
  cover: string; accent: string
  meta: { role: string; platform: string; domain: string; tools: string }
  overview: string
  problem: string; challenges: string[]
  methods: string[]; insights: { title: string; body: string }[]
  persona: Persona
  journey: JourneyStage[]
  process: [string, string, string, string, string, string]
  decisions: { title: string; before: string; after: string }[]
  gallery: { src: string; caption: string }[]
  sliders?: Slider[]
  prototype?: Prototype
  impact: { value: string; label: string }[]
  reflection: string
  behance?: string
}

export const PROCESS_STEPS = ['Research', 'Card Sorting', 'Sketching', 'Wireframing', 'UI Design', 'Prototype'] as const

export const projects: Project[] = [
  /* ─────────────── 01 GISSOM ─────────────── */
  {
    slug: 'gissom',
    title: 'Geospatial Smart Operations & Maintenance',
    short: 'GISSOM',
    tagline: 'Assets, incidents and SLAs on one map, for field engineers and the control room.',
    cover: 'assets/work/gissom.jpg',
    accent: '#0E9F8E',
    meta: { role: 'Lead UX/UI Designer, end to end', platform: 'Web console + mobile app', domain: 'Enterprise · Geospatial · O&M', tools: 'Adobe XD, Illustrator, Photoshop, Draw.io' },
    overview:
      'GISSOM is a multi-tenant geospatial platform for smart operations and maintenance. Field engineers use the mobile app to resolve incidents on site. Project engineers and admins use the web console to monitor asset health, assign work and protect SLAs. It runs across energy, utilities, telecom, smart city and infrastructure deployments.',
    problem:
      'Teams were monitoring very large asset networks, but location, incidents, maintenance and SLA status lived in separate places. The control room could not see the field, and the field could not see priorities.',
    challenges: [
      'Asset, incident and SLA data was spread across screens and tools.',
      'Field engineers work outdoors, one-handed, often on weak networks.',
      'SLA breaches had to be hunted for instead of being surfaced.',
    ],
    methods: ['Stakeholder workshops', 'Workflow mapping', 'Existing-tool audit', 'Role and task analysis'],
    insights: [
      { title: 'Location is the mental model', body: 'Everyone described problems by place first: "the transformer near the depot". The map had to be home, not a feature.' },
      { title: 'The field needs the next job, not a dashboard', body: 'Engineers on site want the nearest open incident and a fast way to close it.' },
      { title: 'Admins think in SLAs', body: 'Supervisors care about what is about to breach, so risk needs to rise to the top on its own.' },
    ],
    persona: {
      name: 'Arun', role: 'Field Engineer',
      quote: "Show me what's broken nearest to me, and let me close it from the site.",
      goals: ['Reach and fix the right asset quickly', 'Update status without going back to the office', 'Meet the SLA on every job'],
      pains: ['Switching between map, job list and messages', 'Weak network in the field', 'Long forms on a small screen'],
      needs: ['Map-first job view with directions', 'Short, tap-friendly incident updates', 'Photo and checklist capture on site'],
      tools: ['Android phone', 'GPS', 'Phone camera'],
      context: ['Outdoors, often in direct sunlight', 'One hand on the phone, one on equipment', 'Moving between several sites a day'],
    },
    journey: [
      { stage: 'Notified', action: 'Receives a new incident', thought: 'How urgent is this one?', emotion: 3, pain: 'Alert lacks priority and location context', opportunity: 'Lead with severity and distance', solution: 'Incident cards show severity, SLA timer and distance' },
      { stage: 'Locate', action: 'Finds the asset', thought: 'Where exactly is it?', emotion: 2, pain: 'Switching apps to find the asset', opportunity: 'Make the map the starting point', solution: 'Map-first home with asset pins and directions' },
      { stage: 'Inspect', action: 'Checks asset history', thought: 'Has this failed before?', emotion: 3, pain: 'History is buried in another system', opportunity: 'Bring history to the asset', solution: 'Asset sheet with incident timeline' },
      { stage: 'Resolve', action: 'Fixes and records work', thought: 'Let me finish this fast.', emotion: 2, pain: 'Long forms on a small screen', opportunity: 'Capture in a few taps', solution: 'Step-by-step checklist with photo capture' },
      { stage: 'Close', action: 'Closes the incident', thought: 'Done, and the control room knows.', emotion: 5, pain: 'No confirmation the update arrived', opportunity: 'Close the loop visibly', solution: 'Status syncs to the web console in real time' },
    ],
    process: [
      'Mapped roles, tasks and SLAs with operations stakeholders.',
      'Grouped assets, incidents and maintenance into clear navigation.',
      'Sketched map-first layouts for mobile and the control room.',
      'Wireframed the incident flow from alert to closure.',
      'Built a consistent UI kit for mobile and web dashboards.',
      'Linked key flows into a clickable Adobe XD prototype.',
    ],
    decisions: [
      { title: 'The map became the home screen', before: 'Lists of assets and incidents, with the map as a separate view.', after: 'The map is home; KPI cards filter it directly.' },
      { title: 'SLAs written in plain language', before: 'SLA rules configured through technical fields.', after: 'Admins build SLA rules as readable sentences.' },
      { title: 'One timeline per incident', before: 'Updates scattered across logs and messages.', after: 'A single timeline shows every action on the incident.' },
    ],
    gallery: [{ src: 'assets/work/gissom.jpg', caption: 'Control-room dashboard and field app, working from the same map.' }],
    prototype: { tool: 'Adobe XD', shareUrl: '', device: 'desktop', fallbackUrl: 'https://www.behance.net/gallery/144790883/GISSOM' },
    impact: [
      { value: 'Web + Mobile', label: 'One design language across the control room and the field' },
      { value: 'Multi-tenant', label: 'Designed to scale across utilities, telecom and smart-city deployments' },
      { value: 'Map-first', label: 'Location became the shared starting point for every role' },
    ],
    reflection: 'Designing for the field taught me to test layouts in real conditions. Next time I would run sunlight and one-handed usability sessions earlier, before the UI kit was locked.',
    behance: 'https://www.behance.net/gallery/144790883/GISSOM',
  },

  /* ─────────────── 02 SHARED SERVICES ─────────────── */
  {
    slug: 'shared-services',
    title: 'Shared Services & Insurance Portals',
    short: 'Shared Services',
    tagline: 'Payroll, tax, travel and claims in one employee dashboard.',
    cover: 'assets/work/shared-services.jpg',
    accent: '#1d4ed8',
    meta: { role: 'Senior UX Designer', platform: 'Responsive web portal', domain: 'Enterprise · HR · Insurance', tools: 'Figma, FigJam' },
    overview:
      'A shared services portal where employees handle payslips, flexi and tax declarations, travel settlements and claims, alongside insurance enrolment. The goal was one place for everyday HR and finance tasks.',
    problem:
      'Employees moved between several systems for simple tasks, and often raised tickets just to find out where a claim or declaration stood.',
    challenges: [
      'Related tasks lived in different tools with different patterns.',
      'Deadlines, such as tax declarations, were easy to miss.',
      'Employees could not see the status of claims and settlements.',
    ],
    methods: ['Stakeholder interviews', 'Support-ticket review', 'Card sorting', 'Competitive review'],
    insights: [
      { title: 'Most visits are about status', body: 'People mainly come back to check where something is, so status must be visible without searching.' },
      { title: 'Deadlines drive behaviour', body: 'Declarations and claims spike around cut-off dates, so time-sensitive actions belong on the home screen.' },
      { title: 'Money needs to feel safe', body: 'Salary and tax data needs clear summaries and calm, private-by-default presentation.' },
    ],
    persona: {
      name: 'Priya', role: 'Employee using HR self-service',
      quote: 'I just want to know my claim went through without raising a ticket.',
      goals: ['Submit declarations before the deadline', 'Track claims and settlements', 'Understand payslip and tax at a glance'],
      pains: ['Hunting across several portals', 'No visible status after submitting', 'Missing cut-off dates'],
      needs: ['One dashboard for all tasks', 'Clear status on every request', 'Deadline reminders up front'],
      tools: ['Laptop', 'Mobile browser'],
      context: ['Quick tasks between meetings', 'Busier near month-end and tax season'],
    },
    journey: [
      { stage: 'Discover', action: 'Hears a declaration is due', thought: 'When is the deadline?', emotion: 2, pain: 'Deadline buried in emails', opportunity: 'Surface due dates on login', solution: 'Announcement banner with the due date' },
      { stage: 'Access', action: 'Logs in to the portal', thought: 'Where do I start?', emotion: 3, pain: 'Several portals, unclear entry point', opportunity: 'One home for every task', solution: 'Dashboard with payslip, flexi, tax and claims cards' },
      { stage: 'Complete task', action: 'Fills in the declaration', thought: 'Am I doing this right?', emotion: 2, pain: 'Long, unclear forms', opportunity: 'Guide with summaries', solution: 'Grouped forms with running totals' },
      { stage: 'Track', action: 'Checks claim status', thought: 'Did it go through?', emotion: 3, pain: 'No status after submission', opportunity: 'Show status everywhere', solution: 'Status chips on every claim and settlement' },
      { stage: 'Resolve', action: 'Sees it approved', thought: 'Good, nothing to chase.', emotion: 5, pain: 'Had to raise tickets to find out', opportunity: 'Remove the need to ask', solution: 'History tables with clear, final states' },
    ],
    process: [
      'Reviewed support tickets to find the most common requests.',
      'Card-sorted HR and finance tasks into simple modules.',
      'Sketched a single dashboard built around status.',
      'Wireframed declaration and claim flows.',
      'Designed a calm, data-dense dashboard UI.',
      'Linked the key flows in a clickable Figma prototype.',
    ],
    decisions: [
      { title: 'One dashboard, many modules', before: 'Separate tools for payroll, tax, travel and claims.', after: 'One home with a card per task and a direct next step.' },
      { title: 'Status as a first-class element', before: 'Status hidden inside request details.', after: 'Status chips and history tables on every module.' },
      { title: 'Deadlines up front', before: 'Due dates communicated by email only.', after: 'Time-sensitive announcements at the top of the dashboard.' },
    ],
    gallery: [{ src: 'assets/work/shared-services.jpg', caption: 'Employee dashboard on desktop and mobile.' }],
    prototype: { tool: 'Figma', shareUrl: '', device: 'desktop', fallbackUrl: 'https://www.behance.net/gallery/219382517/Employer-Shared-Service-Portal' },
    impact: [
      { value: '25%', label: 'Reported improvement in process efficiency' },
      { value: '1 portal', label: 'Payroll, tax, travel and claims in one place' },
      { value: 'Status', label: 'Visible on every request, reducing "where is it?" tickets' },
    ],
    reflection: 'Designing around status rather than forms changed the whole layout. Next time I would measure ticket volume before and after launch to prove the effect more directly.',
    behance: 'https://www.behance.net/gallery/219382517/Employer-Shared-Service-Portal',
  },

  /* ─────────────── 03 ICLS ─────────────── */
  {
    slug: 'icls',
    title: 'Consumer Research & Learning Platform',
    short: 'ICLS',
    tagline: 'Research and learning tools behind one front door.',
    cover: 'assets/work/icls.jpg',
    accent: '#C2410C',
    meta: { role: 'Senior UX Designer', platform: 'Web platform', domain: 'Enterprise · Consumer research', tools: 'Figma, FigJam' },
    overview:
      'Integrated Consumer Learning Solutions brings consumer research, learning and analysis tools into one platform. Users start with a simple question, "What do you want to discover today?", and are routed to the right tool.',
    problem:
      'Research tools had grown one by one. Users needed to know which tool to open before they could even start, and past studies were hard to find and reuse.',
    challenges: [
      'Many separate research tools with different entry points.',
      'Past studies and insights were hard to discover.',
      'New users did not know where to begin.',
    ],
    methods: ['Stakeholder interviews', 'Tool inventory', 'Card sorting', 'Task flows'],
    insights: [
      { title: 'People start with a question', body: 'Researchers think "what do consumers say about X?", not "open tool Y". Search should come first.' },
      { title: 'Group by intent', body: 'Tools fell naturally into a few intents: design, learn, generate, analyse and access.' },
      { title: 'Reuse is the hidden win', body: 'Finding an existing study saves more time than running a new one.' },
    ],
    persona: {
      name: 'Meera', role: 'Consumer Insights Manager',
      quote: 'I know the question. I just need the right tool and past studies, fast.',
      goals: ['Find existing insights before commissioning new research', 'Launch the right study quickly', 'Share findings with brand teams'],
      pains: ['Too many tools to choose from', 'Past studies hard to locate', 'Different patterns in every tool'],
      needs: ['One search-led starting point', 'Tools grouped by intent', 'Consistent navigation across modules'],
      tools: ['Laptop', 'Research and analytics tools'],
      context: ['Works to brand and launch timelines', 'Shares insights across teams'],
    },
    journey: [
      { stage: 'Discover', action: 'Has a research question', thought: 'Has anyone studied this before?', emotion: 3, pain: 'No single place to look', opportunity: 'Lead with a question', solution: '"What do you want to discover today?" search' },
      { stage: 'Access', action: 'Picks a tool', thought: 'Which tool do I need?', emotion: 2, pain: 'Too many tools, unclear purpose', opportunity: 'Group tools by intent', solution: 'Design, Learn, Generate, Analyse and Access groups' },
      { stage: 'Complete task', action: 'Runs or reviews a study', thought: 'This should feel familiar.', emotion: 3, pain: 'Inconsistent patterns between tools', opportunity: 'Shared navigation', solution: 'Common side navigation and layout' },
      { stage: 'Track', action: 'Returns to past studies', thought: 'Where did I save that?', emotion: 2, pain: 'Studies scattered', opportunity: 'Bring history forward', solution: '"My studies" and popular searches on home' },
      { stage: 'Resolve', action: 'Shares an insight', thought: 'That was quick.', emotion: 5, pain: 'Slow hand-offs', opportunity: 'Make reuse easy', solution: 'Linked studies ready to share' },
    ],
    process: [
      'Inventoried every research tool and who used it.',
      'Card-sorted tools into five intent-based groups.',
      'Sketched a search-led home page.',
      'Wireframed navigation shared across all modules.',
      'Designed a bright, approachable UI on a consistent grid.',
      'Prototyped the search-to-tool journey for review.',
    ],
    decisions: [
      { title: 'Search before menus', before: 'Users chose a tool before starting.', after: 'A single question-led search opens the experience.' },
      { title: 'Intent-based grouping', before: 'A flat list of tool names.', after: 'Five groups: Design, Learn, Generate, Analyse, Access.' },
      { title: 'One navigation for all tools', before: 'Each tool had its own layout.', after: 'A shared side navigation and page structure.' },
    ],
    gallery: [{ src: 'assets/work/icls.jpg', caption: 'Search-led home with tools grouped by intent.' }],
    impact: [
      { value: '30–40%', label: 'Reported acceleration of research workflows' },
      { value: '5 groups', label: 'Tools organised by what people want to do' },
      { value: '1 front door', label: 'A single starting point for every study' },
    ],
    reflection: 'The biggest change was naming things by intent instead of by tool. Next time I would test the group labels with more first-time users before the final UI.',
    behance: 'https://www.behance.net/gallery/249162961/Consumer-Learning-Platform',
  },

  /* ─────────────── 04 SCHNEIDER ─────────────── */
  {
    slug: 'schneider',
    title: 'E-commerce & Catalogue Integration',
    short: 'Schneider Electric',
    tagline: 'Two brands and one catalogue, unified into a single store.',
    cover: 'assets/work/schneider.jpg',
    accent: '#0b7a3e',
    meta: { role: 'Senior UX Designer', platform: 'Responsive e-commerce web', domain: 'B2B / B2C commerce', tools: 'Figma' },
    overview:
      'Schneider Electric and L&T Smartshop product ranges needed to live in one online store. I worked on the shared design system and the storefront experience, so buyers could browse one catalogue with consistent patterns.',
    problem:
      'Two brands had different visual languages, product structures and purchase flows. Buyers saw inconsistent pages, and the team maintained two sets of components.',
    challenges: [
      'Two brand systems with different colours, type and components.',
      'Product catalogues structured in different ways.',
      'Business and individual buyers with different needs.',
    ],
    methods: ['Heuristic review', 'Component audit', 'Competitive review', 'Catalogue mapping'],
    insights: [
      { title: 'Buyers search by product type', body: 'Buyers look for "smart switch" or "camera", not a brand, so the catalogue should follow categories.' },
      { title: 'Consistency builds trust', body: 'Mismatched patterns between brands made the store feel unreliable.' },
      { title: 'One system is cheaper to run', body: 'A single component library reduces design and build effort for every new page.' },
    ],
    persona: {
      name: 'Karthik', role: 'Procurement buyer for a contractor',
      quote: 'I need the right part, the right price and a quick reorder.',
      goals: ['Find products by category fast', 'Compare options clearly', 'Reorder for projects'],
      pains: ['Different layouts for each brand', 'Inconsistent product details', 'Slow repeat ordering'],
      needs: ['One catalogue structure', 'Consistent product cards', 'Clear pricing and bulk options'],
      tools: ['Laptop', 'Mobile phone'],
      context: ['Buys for live projects', 'Orders the same items repeatedly'],
    },
    journey: [
      { stage: 'Discover', action: 'Searches for a product', thought: 'Which brand has it?', emotion: 3, pain: 'Brand-first navigation', opportunity: 'Category-first catalogue', solution: 'Unified category navigation and search' },
      { stage: 'Access', action: 'Browses listings', thought: 'Why does this page look different?', emotion: 2, pain: 'Inconsistent product cards', opportunity: 'One card pattern', solution: 'Shared product card component' },
      { stage: 'Complete task', action: 'Compares and adds to cart', thought: 'Is this the right part?', emotion: 3, pain: 'Specs presented differently', opportunity: 'Standard spec layout', solution: 'Consistent product detail template' },
      { stage: 'Track', action: 'Places an order', thought: 'Will it arrive in time?', emotion: 3, pain: 'Separate checkout patterns', opportunity: 'One checkout', solution: 'Unified cart and checkout' },
      { stage: 'Resolve', action: 'Reorders later', thought: 'That was easy.', emotion: 5, pain: 'Repeat orders were slow', opportunity: 'Make reordering quick', solution: 'Bulk order and account shortcuts' },
    ],
    process: [
      'Audited both brands\' components and page patterns.',
      'Card-sorted the combined catalogue into shared categories.',
      'Sketched a unified storefront and product card.',
      'Wireframed listing, product and checkout templates.',
      'Built one design system and applied it to the store.',
      'Prototyped browse-to-checkout for stakeholder review.',
    ],
    decisions: [
      { title: 'One design system', before: 'Two brand component sets.', after: 'One shared library with brand-level theming.' },
      { title: 'Category-first catalogue', before: 'Navigation split by brand.', after: 'Shared categories across both ranges.' },
      { title: 'One product card', before: 'Different card layouts per brand.', after: 'A single card with consistent price and actions.' },
    ],
    gallery: [{ src: 'assets/work/schneider.jpg', caption: 'Unified storefront with a shared product card.' }],
    sliders: [
      { title: 'Design system', caption: 'Drag to compare the earlier component set with the unified system.', before: 'assets/schneider/design-system-before.jpg', after: 'assets/schneider/design-system-after.jpg', beforeLabel: 'Before', afterLabel: 'After' },
      { title: 'Home page', caption: 'Drag to compare the earlier home page with the unified store.', before: 'assets/schneider/home-before.jpg', after: 'assets/schneider/home-after.jpg', beforeLabel: 'Before', afterLabel: 'After' },
    ],
    impact: [
      { value: '25%', label: 'Reported increase in B2B conversion' },
      { value: '1 system', label: 'A single design system for both brands' },
      { value: '1 store', label: 'One catalogue, cart and checkout' },
    ],
    reflection: 'Merging two brands is mostly a naming and structure problem before it is a visual one. Next time I would agree the shared catalogue taxonomy even earlier.',
  },

  /* ─────────────── 05 LERETA ─────────────── */
  {
    slug: 'lereta',
    title: 'Tax Filing & Compliance Platform',
    short: 'LERETA',
    tagline: 'A procurement and tax queue where high-risk items surface first.',
    cover: 'assets/work/lereta.jpg',
    accent: '#1e3a8a',
    meta: { role: 'Senior UX Designer', platform: 'Web + mobile', domain: 'Enterprise · Tax & compliance', tools: 'Figma' },
    overview:
      'An enterprise platform for managing tax payments, procurement and compliance. Teams review queues of items with due dates, amounts and risk factors, and need to act on the most urgent ones first.',
    problem:
      'Long queues of tax and procurement items looked the same. Analysts had to scan every row to find what was overdue or risky.',
    challenges: [
      'Large tables with little visual priority.',
      'Due dates and risk spread across different columns and screens.',
      'Leaders needed a summary, analysts needed detail.',
    ],
    methods: ['Stakeholder interviews', 'Workflow mapping', 'Data review', 'Heuristic review'],
    insights: [
      { title: 'Risk decides the order', body: 'Analysts start with whatever could be late or penalised, so risk needs to drive the queue.' },
      { title: 'Two levels of reading', body: 'Leaders want trends and totals; analysts want the row they act on next.' },
      { title: 'Warnings must be specific', body: 'Generic alerts were ignored. Alerts need to say what and why.' },
    ],
    persona: {
      name: 'Rahul', role: 'Tax & Procurement Analyst',
      quote: 'Show me what could go wrong today, before I scroll through everything.',
      goals: ['Clear high-risk and overdue items first', 'Keep payments compliant', 'Report status to leadership'],
      pains: ['Every row looks equally important', 'Risk hidden in detail views', 'Manual reporting'],
      needs: ['Risk-sorted queue', 'Clear status and risk chips', 'Summary KPIs for leaders'],
      tools: ['Desktop with large screen', 'Mobile for approvals'],
      context: ['High volume, deadline-driven work', 'Regular reviews with leadership'],
    },
    journey: [
      { stage: 'Discover', action: 'Opens the dashboard', thought: 'What needs me today?', emotion: 3, pain: 'No clear priority', opportunity: 'Lead with risk', solution: 'System warning banner and KPI summary' },
      { stage: 'Access', action: 'Opens the queue', thought: 'Where do I start?', emotion: 2, pain: 'Long, flat tables', opportunity: 'Sort by risk', solution: 'Active queue sorted by risk factor' },
      { stage: 'Complete task', action: 'Reviews an item', thought: 'Is this one compliant?', emotion: 3, pain: 'Details spread across screens', opportunity: 'One detail view', solution: 'Row actions open full item details' },
      { stage: 'Track', action: 'Monitors trends', thought: 'Are we on track this month?', emotion: 3, pain: 'Manual reporting', opportunity: 'Built-in trends', solution: 'Monthly trend and category charts' },
      { stage: 'Resolve', action: 'Clears the queue', thought: 'Nothing urgent left.', emotion: 5, pain: 'Hard to confirm completion', opportunity: 'Clear end states', solution: 'Status chips: Open, Review completed, Action required' },
    ],
    process: [
      'Mapped how analysts and leaders review the queue.',
      'Card-sorted data fields into summary and detail levels.',
      'Sketched a risk-first dashboard.',
      'Wireframed the queue, filters and detail views.',
      'Designed status and risk chips with accessible colour.',
      'Prototyped desktop and mobile review flows.',
    ],
    decisions: [
      { title: 'Risk-first queue', before: 'Items listed by date added.', after: 'Queue sorted and tagged by risk factor.' },
      { title: 'Summary above detail', before: 'Tables only.', after: 'KPI cards and trends above the working queue.' },
      { title: 'Specific warnings', before: 'Generic alert messages.', after: 'Warnings that name the issue and the action needed.' },
    ],
    gallery: [{ src: 'assets/work/lereta.jpg', caption: 'Procurement dashboard on desktop and mobile.' }],
    impact: [
      { value: 'Risk-first', label: 'High-risk items surface at the top of the queue' },
      { value: '2 levels', label: 'Leadership summary and analyst detail on one screen' },
      { value: 'Web + Mobile', label: 'Reviews and approvals on any device' },
    ],
    reflection: 'Ordering by risk was simple but changed how people worked. Next time I would track time-to-clear for overdue items to show the impact in numbers.',
  },

  /* ─────────────── 06 AKZONOBEL ─────────────── */
  {
    slug: 'akzonobel',
    title: 'AkzoNobel Accessibility Governance Programme',
    short: 'AkzoNobel',
    tagline: 'Accessibility standards applied across apps without slowing releases.',
    cover: 'assets/work/akzonobel.jpg',
    accent: '#006F5F',
    meta: { role: 'Senior UX Designer · Accessibility lead', platform: 'iOS, Android, web', domain: 'Consumer apps · Accessibility', tools: 'Figma, screen readers, contrast checkers' },
    overview:
      'An accessibility governance programme for AkzoNobel apps, including the colour Visualizer and Expert apps. I created accessibility guidance and App Store accessibility screens, and reviewed designs before release.',
    problem:
      'Accessibility was handled late and inconsistently across apps. Issues were found after build, when they were slow and costly to fix.',
    challenges: [
      'Several apps and teams with different practices.',
      'Colour-led products where contrast is hard to get right.',
      'Accessibility checks had to fit existing release cycles.',
    ],
    methods: ['Accessibility audits', 'Screen reader testing', 'Contrast checks', 'Design reviews'],
    insights: [
      { title: 'Fix it in design, not in code', body: 'Most issues were visible in design files, long before development.' },
      { title: 'Colour apps need extra care', body: 'When colour is the product, labels and text must never rely on colour alone.' },
      { title: 'Checklists beat documents', body: 'Teams used short checklists far more than long guideline documents.' },
    ],
    persona: {
      name: 'Lakshmi', role: 'Homeowner choosing paint, uses screen magnification',
      quote: "I want to pick a colour without guessing what the buttons say.",
      goals: ['Explore and save colours for a room', 'Read labels and prices comfortably', 'Use the app without help'],
      pains: ['Low-contrast text on colour swatches', 'Small tap targets', 'Unlabelled icons'],
      needs: ['Readable contrast everywhere', 'Large, labelled controls', 'Colour names, not only swatches'],
      tools: ['Smartphone', 'Screen magnification', 'Screen reader at times'],
      context: ['Uses the app at home and in store', 'Compares colours in different light'],
    },
    journey: [
      { stage: 'Discover', action: 'Opens the Visualizer', thought: 'Can I read this?', emotion: 2, pain: 'Low-contrast text on images', opportunity: 'Guarantee contrast', solution: 'Contrast rules for text over imagery' },
      { stage: 'Access', action: 'Finds a colour', thought: 'Which button is which?', emotion: 2, pain: 'Unlabelled icon buttons', opportunity: 'Label every control', solution: 'Visible labels and screen reader names' },
      { stage: 'Complete task', action: 'Saves colours to a project', thought: 'Did that save?', emotion: 3, pain: 'Small targets, silent feedback', opportunity: 'Clear feedback', solution: 'Larger targets and announced confirmations' },
      { stage: 'Track', action: 'Reviews saved colours', thought: 'What was that shade called?', emotion: 3, pain: 'Colour shown only as a swatch', opportunity: 'Name every colour', solution: 'Colour names and codes beside swatches' },
      { stage: 'Resolve', action: 'Buys the paint', thought: 'I did that on my own.', emotion: 5, pain: 'Late accessibility fixes', opportunity: 'Catch issues in design', solution: 'Pre-release accessibility review checklist' },
    ],
    process: [
      'Audited existing apps against accessibility standards.',
      'Grouped issues into themes teams could own.',
      'Sketched fixes for contrast, labels and targets.',
      'Wireframed accessible patterns for key screens.',
      'Designed App Store accessibility screens and guidance.',
      'Prototyped and tested with screen readers and zoom.',
    ],
    decisions: [
      { title: 'Shift accessibility into design review', before: 'Issues found after development.', after: 'A short checklist used in every design review.' },
      { title: 'Never rely on colour alone', before: 'Swatches without names; colour-only states.', after: 'Names, codes and icons alongside colour.' },
      { title: 'Shared patterns across apps', before: 'Each app solved accessibility differently.', after: 'One set of accessible patterns reused across apps.' },
    ],
    gallery: [{ src: 'assets/work/akzonobel.jpg', caption: 'Visualizer app with accessible colour tools.' }],
    impact: [
      { value: '4 platforms', label: 'Reported accessibility compliance improvement across platforms' },
      { value: 'Design-stage', label: 'Accessibility checks moved earlier, before build' },
      { value: 'App Store', label: 'Accessibility screens created for Visualizer and Expert apps' },
    ],
    reflection: 'Governance works when it is light. Next time I would add automated checks to the design handoff so the checklist runs itself.',
  },

  /* ─────────────── 07 LISTENUP ─────────────── */
  {
    slug: 'listenup',
    title: 'Listenup · Immersive Audiobook App',
    short: 'Listenup',
    tagline: 'Audiobooks you can listen to, highlight and bookmark.',
    cover: '',
    accent: '#E8650F',
    meta: { role: 'Product Designer, end to end', platform: 'iOS / Android app', domain: 'Consumer · Media', tools: 'Adobe XD' },
    overview:
      'Listenup is a mobile audiobook concept that lets people listen and read along, highlight passages and bookmark moments, so listening feels as active as reading.',
    problem:
      'Audiobook listeners often lose their place and cannot easily save or return to a meaningful passage, especially while on the move.',
    challenges: [
      'Saving a moment while walking or commuting.',
      'Finding saved passages again later.',
      'Balancing a rich player with one-handed use.',
    ],
    methods: ['Competitive review', 'Informal listener interviews', 'Task flows'],
    insights: [
      { title: 'Moments matter more than chapters', body: 'Listeners remember a line, not a chapter number, so saved moments should show text.' },
      { title: 'One tap or nothing', body: 'On the move, anything more than one tap gets skipped.' },
      { title: 'Reading and listening mix', body: 'Many people switch between reading and listening, so text and audio should stay in sync.' },
    ],
    persona: {
      name: 'Nisha', role: 'Commuter and audiobook listener',
      quote: 'I heard a great line on the bus and lost it by the time I got off.',
      goals: ['Finish more books on the commute', 'Save lines that matter', 'Switch between reading and listening'],
      pains: ['Losing a passage while moving', 'Bookmarks without context', 'Cluttered players'],
      needs: ['One-tap highlight', 'Bookmarks with the text', 'Read-along view'],
      tools: ['Smartphone', 'Earphones'],
      context: ['Listening on buses and trains', 'Often one-handed'],
    },
    journey: [
      { stage: 'Discover', action: 'Finds a new book', thought: 'Is this worth my commute?', emotion: 3, pain: 'Little preview of the content', opportunity: 'Preview before committing', solution: 'Book page with sample and length' },
      { stage: 'Access', action: 'Starts listening', thought: 'Where did I stop?', emotion: 3, pain: 'Hard to resume precisely', opportunity: 'Resume where you left off', solution: 'Continue listening on the home screen' },
      { stage: 'Complete task', action: 'Hears a great line', thought: 'I need to save that.', emotion: 2, pain: 'Saving takes several taps', opportunity: 'One-tap save', solution: 'One-tap highlight in the player' },
      { stage: 'Track', action: 'Reviews highlights', thought: 'What did I save?', emotion: 3, pain: 'Bookmarks show only timestamps', opportunity: 'Show the words', solution: 'Highlights list with text and time' },
      { stage: 'Resolve', action: 'Shares a passage', thought: 'Found it, perfect.', emotion: 5, pain: 'Could not find moments later', opportunity: 'Make moments easy to revisit', solution: 'Read-along view synced to audio' },
    ],
    process: [
      'Reviewed audiobook apps and listener habits.',
      'Sorted features into listen, read and save.',
      'Sketched a one-handed player layout.',
      'Wireframed player, highlights and library.',
      'Designed a warm, focused visual style.',
      'Built a clickable Adobe XD mobile prototype.',
    ],
    decisions: [
      { title: 'Highlight in one tap', before: 'Bookmarks hidden in a menu.', after: 'A highlight button in the main player.' },
      { title: 'Moments show text', before: 'Bookmarks as timestamps.', after: 'Highlights show the passage and time.' },
      { title: 'Read along', before: 'Audio only.', after: 'Text view synced with playback.' },
    ],
    gallery: [],
    prototype: { tool: 'Adobe XD', shareUrl: 'https://xd.adobe.com/view/04b46f52-eb9f-4906-b849-e5fa5f9356ce-51e7/?fullscreen', device: 'phone', fallbackUrl: 'https://www.behance.net/gallery/219382399/Listenup' },
    impact: [
      { value: 'Concept', label: 'Personal project exploring active listening' },
      { value: '1 tap', label: 'To save a moment while on the move' },
      { value: 'Clickable', label: 'Full mobile prototype in Adobe XD' },
    ],
    reflection: 'Designing for motion and one hand forced every feature to justify itself. Next time I would test the player with people actually commuting.',
    behance: 'https://www.behance.net/gallery/219382399/Listenup',
  },
]
