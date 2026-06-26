export const site = {
  name: "Geekhoppers",
  email: "info@geekhoppers.com",
  phone: "+91 88403 14498",
  phoneHref: "tel:+918840314498",
  location: "Noida, Uttar Pradesh, India",
  hours: "Monday to Friday, 9:00 AM to 7:00 PM IST",
  description:
    "Reliable digital engineering for websites, web applications, AI workflows, data dashboards, and Adobe Experience Manager programs.",
};

export const navItems = [
  { label: "Work", href: "/inspirations/", id: "work" },
  { label: "Services", href: "/services/", id: "services" },
  { label: "AEM", href: "/services/adobe-experience-manager/", id: "aem" },
  { label: "Company", href: "/careers/", id: "company" },
  { label: "Blog", href: "/blog/", id: "blog" },
  { label: "Contact", href: "/contact/", id: "contact" },
];

export type LinkItem = {
  label: string;
  href: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type ServiceGroup = "Digital Engineering" | "Adobe Experience Manager";

export type Service = {
  id: string;
  slug: string;
  aliases?: string[];
  group: ServiceGroup;
  eyebrow: string;
  title: string;
  tagline: string;
  description: string;
  outcomes: string[];
  capabilities: string[];
  techStack: string[];
  process: ProcessStep[];
  related: string[];
  seoDescription: string;
};

export const services: Service[] = [
  {
    id: "website-design",
    slug: "website-design",
    group: "Digital Engineering",
    eyebrow: "Website Design",
    title: "Website Designing",
    tagline: "Responsive marketing systems that feel precise, fast, and ownable.",
    description:
      "We design and build brand websites, landing pages, and content-led experiences with strong hierarchy, accessible interactions, SEO-ready structure, and a component system that can grow after launch.",
    outcomes: ["Brand and marketing sites", "Landing pages", "Responsive UI systems", "CMS-ready structure"],
    capabilities: [
      "Custom responsive interface design",
      "User experience research and wireframing",
      "Mobile-first frontend development",
      "Semantic HTML and structured content",
      "Performance and accessibility optimization",
      "Cross-browser quality checks",
      "Content management planning",
      "SEO-ready page architecture",
    ],
    techStack: ["Figma", "Astro", "Next.js", "React", "TypeScript", "CSS", "GSAP", "Three.js"],
    process: [
      { title: "Discovery and research", description: "Clarify brand, audience, objectives, pages, conversion paths, and constraints before design work begins." },
      { title: "Information architecture", description: "Turn the brief into a sitemap, content model, and navigation system that can scale cleanly." },
      { title: "Wireframes and prototype", description: "Shape the layout and page rhythm before committing to detailed visual treatment." },
      { title: "Visual system", description: "Define typography, spacing, interaction states, components, and responsive behavior." },
      { title: "Build and test", description: "Implement semantic, fast frontend code with responsive QA, accessibility checks, and performance budgets." },
      { title: "Launch and improve", description: "Prepare deployment, redirects, analytics hooks, and post-launch optimization cycles." },
    ],
    related: ["web-application-development", "maintenance", "data-science"],
    seoDescription:
      "Website design and development by Geekhoppers for responsive, fast, SEO-ready marketing websites and landing pages.",
  },
  {
    id: "web-development",
    slug: "web-application-development",
    aliases: ["web-development"],
    group: "Digital Engineering",
    eyebrow: "Web Applications",
    title: "Web Application Development",
    tagline: "Scalable web applications for teams moving beyond templates.",
    description:
      "We design and develop SaaS products, portals, dashboards, workflow tools, and internal systems with clean architecture, secure APIs, stable UI patterns, and infrastructure that can grow with the product.",
    outcomes: ["SaaS platforms", "Customer portals", "Internal tools", "Dashboards and reporting apps"],
    capabilities: [
      "Full-stack web application development",
      "REST and GraphQL API design",
      "Authentication and role-based access",
      "Database design and optimization",
      "Real-time features and integration flows",
      "Cloud deployment and CI/CD planning",
      "Microservice and modular architecture",
      "Observability, testing, and release support",
    ],
    techStack: ["React", "Next.js", "Astro", "Node.js", "Python", "PostgreSQL", "Redis", "Docker", "AWS"],
    process: [
      { title: "Requirements analysis", description: "Define user roles, workflows, data needs, integrations, risks, and the minimum useful release." },
      { title: "Architecture design", description: "Plan the system boundary, data model, API shape, infrastructure, and release path." },
      { title: "Sprint planning", description: "Break work into visible increments with review points that keep business and engineering aligned." },
      { title: "Iterative development", description: "Build production code with demos, code review, and integration checks throughout the cycle." },
      { title: "Testing and QA", description: "Cover core flows with functional, responsive, accessibility, and performance checks." },
      { title: "Deployment and support", description: "Launch with monitoring, documentation, handoff, and improvement cycles after release." },
    ],
    related: ["ai-ml", "data-science", "maintenance"],
    seoDescription:
      "Custom web application development for SaaS platforms, portals, dashboards, APIs, and workflow systems.",
  },
  {
    id: "ai-ml",
    slug: "ai-ml",
    group: "Digital Engineering",
    eyebrow: "AI & Machine Learning",
    title: "AI & Machine Learning",
    tagline: "AI workflows that fit real operations instead of floating above them.",
    description:
      "We help teams apply AI through practical workflow assistants, model integrations, retrieval systems, predictive features, and automation layers that can be evaluated, monitored, and improved.",
    outcomes: ["AI workflow assistants", "Retrieval systems", "Prediction pipelines", "Automation layers"],
    capabilities: [
      "Custom model and API integration",
      "Natural language processing workflows",
      "Computer vision and image classification paths",
      "Predictive analytics and forecasting",
      "Chatbots and internal copilots",
      "Recommendation and ranking systems",
      "Anomaly detection workflows",
      "MLOps planning and model monitoring",
    ],
    techStack: ["Python", "OpenAI API", "Hugging Face", "LangChain", "TensorFlow", "PyTorch", "FastAPI", "MLflow"],
    process: [
      { title: "Problem framing", description: "Identify the business decision or workflow where AI can provide measurable help." },
      { title: "Data assessment", description: "Review source data, permission boundaries, quality, and feasibility before choosing a model path." },
      { title: "Proof of concept", description: "Build a contained prototype to test usefulness, cost, quality, and operational constraints." },
      { title: "Production design", description: "Plan prompts, retrieval, evaluation, logging, fallbacks, and user controls for real usage." },
      { title: "Integration and testing", description: "Connect the workflow into existing tools and test it with realistic scenarios." },
      { title: "Monitoring and iteration", description: "Track quality, usage, cost, and errors so the workflow can improve after launch." },
    ],
    related: ["web-application-development", "data-science", "maintenance"],
    seoDescription:
      "AI and machine learning services for workflow assistants, model integrations, retrieval systems, and automation.",
  },
  {
    id: "data-science",
    slug: "data-science",
    group: "Digital Engineering",
    eyebrow: "Data Science",
    title: "Data Science & Analytics",
    tagline: "Dashboards, pipelines, and models that make decisions easier to see.",
    description:
      "We turn scattered data into usable reporting layers, dashboards, ETL flows, analytics models, and decision systems that teams can understand and operate.",
    outcomes: ["Business intelligence dashboards", "ETL pipelines", "Experimentation systems", "Data products"],
    capabilities: [
      "Data pipeline and ETL development",
      "Business intelligence dashboards",
      "Statistical analysis and hypothesis testing",
      "Data visualization and storytelling",
      "Customer segmentation and behavior analysis",
      "A/B testing and experimentation frameworks",
      "Real-time analytics implementation",
      "Data warehouse design and optimization",
    ],
    techStack: ["Python", "SQL", "Pandas", "dbt", "Airflow", "Snowflake", "PostgreSQL", "Power BI", "Plotly"],
    process: [
      { title: "Business understanding", description: "Clarify the questions, metrics, decisions, and users the data system must support." },
      { title: "Data discovery", description: "Map sources, ownership, data quality, and the gaps that could distort insight." },
      { title: "Data engineering", description: "Build pipelines, transformations, and models that keep the data layer reliable." },
      { title: "Analysis and insight", description: "Explore patterns, segment behavior, and validate findings with domain context." },
      { title: "Visualization and reporting", description: "Design dashboards and reports that make comparisons and anomalies easier to scan." },
      { title: "Enablement", description: "Document the system and train teams so the data product remains useful." },
    ],
    related: ["web-application-development", "ai-ml", "maintenance"],
    seoDescription:
      "Data science and analytics services for dashboards, ETL pipelines, reporting systems, and data products.",
  },
  {
    id: "maintenance",
    slug: "maintenance",
    aliases: ["website-maintenance-support"],
    group: "Digital Engineering",
    eyebrow: "Maintenance & Support",
    title: "Website Maintenance & Support",
    tagline: "Keep live systems secure, fast, accessible, and ready for the next release.",
    description:
      "We support websites and applications after launch through monitoring, security updates, performance tuning, content changes, backup planning, troubleshooting, and incremental improvements.",
    outcomes: ["Platform support", "Security patching", "Performance improvement", "Release retainers"],
    capabilities: [
      "Uptime and performance monitoring",
      "Security updates and vulnerability patching",
      "Core Web Vitals optimization",
      "Content and CMS support",
      "Backup and recovery planning",
      "Bug fixes and technical troubleshooting",
      "SSL and hosting checks",
      "Release planning and feature improvements",
    ],
    techStack: ["Cloudflare", "Sentry", "GitHub Actions", "New Relic", "Datadog", "AWS", "Nginx", "Let's Encrypt"],
    process: [
      { title: "Audit and assessment", description: "Review the live system, risks, dependencies, bottlenecks, and maintenance priorities." },
      { title: "Monitoring setup", description: "Define checks, alerts, dashboards, and escalation paths that match the platform risk." },
      { title: "Maintenance plan", description: "Agree on update cadence, backup checks, release windows, and support channels." },
      { title: "Proactive updates", description: "Apply security, performance, accessibility, and dependency improvements on a planned cycle." },
      { title: "Issue resolution", description: "Investigate incidents, fix root causes, and document prevention steps." },
      { title: "Continuous improvement", description: "Use support data to recommend the next practical improvements." },
    ],
    related: ["website-design", "web-application-development", "aem-as-a-cloud-service"],
    seoDescription:
      "Website maintenance and support for performance, security, monitoring, updates, and ongoing improvements.",
  },
  {
    id: "aem-sites",
    slug: "aem-sites",
    group: "Adobe Experience Manager",
    eyebrow: "AEM Sites",
    title: "AEM Sites Implementation",
    tagline: "Authorable enterprise websites with disciplined component architecture.",
    description:
      "We help teams plan and implement AEM Sites programs with reusable components, editable templates, content fragments, experience fragments, authoring rules, integrations, and launch support.",
    outcomes: ["AEM Sites builds", "Component libraries", "Authoring systems", "Multi-site structures"],
    capabilities: [
      "AEM Sites architecture and implementation",
      "HTL component and Touch UI dialog development",
      "Content Fragments and Experience Fragments",
      "Multi Site Manager and Language Copy setup",
      "Editable Templates and Style System",
      "SPA Editor integration planning",
      "Adobe Target and Analytics integration paths",
      "Core Components customization and theming",
    ],
    techStack: ["AEM 6.5", "AEM Cloud Service", "HTL", "Sling", "Java", "OSGi", "Maven", "Cloud Manager"],
    process: [
      { title: "AEM discovery", description: "Map content strategy, author roles, component needs, templates, integrations, and governance." },
      { title: "Project scaffolding", description: "Set up the AEM project, environments, pipelines, quality gates, and local development flow." },
      { title: "Component development", description: "Build reusable HTL components, Sling Models, dialogs, and authoring controls." },
      { title: "Template and site setup", description: "Configure editable templates, policies, content hierarchy, localization, and permissions." },
      { title: "Integration and QA", description: "Connect analytics, targeting, DAM, APIs, and regression checks across author and publish flows." },
      { title: "Launch and support", description: "Deploy through the approved pipeline, validate caching, and support author teams after launch." },
    ],
    related: ["aem-edge-delivery-services", "aem-digital-asset-management", "aem-as-a-cloud-service"],
    seoDescription:
      "AEM Sites implementation services for enterprise CMS architecture, components, templates, authoring, and integrations.",
  },
  {
    id: "aem-eds",
    slug: "aem-edge-delivery-services",
    aliases: ["aem-eds"],
    group: "Adobe Experience Manager",
    eyebrow: "AEM Edge Delivery",
    title: "AEM Edge Delivery Services",
    tagline: "Document-based authoring and edge delivery for performance-sensitive pages.",
    description:
      "We implement AEM Edge Delivery Services projects with block libraries, document-based authoring, GitHub workflows, content migration planning, Real User Monitoring, and performance-focused frontend engineering.",
    outcomes: ["EDS projects", "Block libraries", "Document authoring", "Performance rebuilds"],
    capabilities: [
      "EDS project setup and GitHub workflow planning",
      "Custom block development with JavaScript and CSS",
      "Google Docs or SharePoint authoring setup",
      "Core Web Vitals optimization",
      "Block catalogue and component documentation",
      "Migration planning from existing CMS or AEM Sites",
      "Real User Monitoring dashboard setup",
      "Experimentation and A/B testing support",
    ],
    techStack: ["AEM Edge Delivery Services", "JavaScript", "CSS", "Google Docs", "SharePoint", "GitHub", "RUM"],
    process: [
      { title: "Audit and block taxonomy", description: "Review page types, content structure, authoring needs, and the block model required for migration." },
      { title: "Project setup", description: "Prepare repositories, authoring connections, preview flow, tokens, and development conventions." },
      { title: "Block development", description: "Build accessible, performant blocks with stable layouts and minimal JavaScript." },
      { title: "Content migration", description: "Move content into the document model, validate rendering, and plan redirects." },
      { title: "Performance tuning", description: "Measure Core Web Vitals, image behavior, JavaScript cost, and real-user data." },
      { title: "Go-live and monitoring", description: "Launch with RUM, author training, and a clear improvement backlog." },
    ],
    related: ["aem-sites", "aem-as-a-cloud-service", "website-design"],
    seoDescription:
      "AEM Edge Delivery Services implementation for document-based authoring, block development, performance, and migration.",
  },
  {
    id: "aem-dam",
    slug: "aem-digital-asset-management",
    aliases: ["aem-dam"],
    group: "Adobe Experience Manager",
    eyebrow: "AEM Assets",
    title: "AEM Digital Asset Management",
    tagline: "A cleaner asset system for teams drowning in creative files.",
    description:
      "We plan and implement AEM Assets environments with metadata models, folder structures, processing profiles, Dynamic Media, workflows, permissions, migration support, and author training.",
    outcomes: ["AEM Assets setup", "Metadata governance", "Dynamic Media", "DAM migrations"],
    capabilities: [
      "AEM Assets architecture and implementation",
      "Metadata schemas, folder structures, and taxonomy",
      "Smart tagging and asset processing profiles",
      "Dynamic Media setup and rendition strategy",
      "DAM workflow automation",
      "Brand Portal or Content Hub planning",
      "Asset Share Commons implementation paths",
      "AEM Assets Cloud Service migration support",
    ],
    techStack: ["AEM Assets", "Dynamic Media", "Adobe Sensei", "Sling", "FFmpeg", "Brand Portal", "Content Hub"],
    process: [
      { title: "Asset audit", description: "Inventory assets, teams, permissions, metadata needs, and pain points in the current asset flow." },
      { title: "Taxonomy design", description: "Define folder strategy, metadata fields, governance, and lifecycle rules." },
      { title: "Environment configuration", description: "Configure schemas, processing profiles, permissions, renditions, and download presets." },
      { title: "Workflow automation", description: "Build review, approval, ingestion, and publishing workflows around team reality." },
      { title: "Migration and validation", description: "Move assets with metadata preservation, link checks, and post-migration QA." },
      { title: "Training and rollout", description: "Prepare author guidance, distribution rules, and support practices for adoption." },
    ],
    related: ["aem-sites", "aem-forms", "aem-as-a-cloud-service"],
    seoDescription:
      "AEM Digital Asset Management services for AEM Assets, metadata, Dynamic Media, DAM workflows, and migration.",
  },
  {
    id: "aem-forms",
    slug: "aem-forms",
    group: "Adobe Experience Manager",
    eyebrow: "AEM Forms",
    title: "AEM Forms",
    tagline: "Adaptive forms and document workflows for complex digital processes.",
    description:
      "We build AEM Forms solutions for adaptive forms, Document of Record, form data models, integrations, e-signature paths, submission workflows, and accessible multi-step experiences.",
    outcomes: ["Adaptive forms", "Guided enrollment", "Document workflows", "Submission portals"],
    capabilities: [
      "Adaptive Forms development",
      "Document of Record generation",
      "Form Data Model connections",
      "Adobe Sign and DocuSign integration paths",
      "Form portal and submission management",
      "Multi-step guided enrollment",
      "Correspondence templates",
      "Workflow routing and approvals",
    ],
    techStack: ["AEM Forms", "Adaptive Forms", "Adobe Sign", "REST", "GraphQL", "DocuSign", "Salesforce", "SAP"],
    process: [
      { title: "Process discovery", description: "Map current form journeys, approvals, data sources, compliance needs, and failure points." },
      { title: "Form architecture", description: "Design fragments, data models, validation rules, documents, and integration boundaries." },
      { title: "Adaptive form build", description: "Create responsive, accessible forms with conditional logic and clear progress." },
      { title: "Documents and signing", description: "Generate records, connect e-signature providers, and verify output quality." },
      { title: "Workflow automation", description: "Route submissions, alerts, approvals, and downstream system updates." },
      { title: "Analytics and iteration", description: "Measure completion, errors, and abandonment so forms can improve." },
    ],
    related: ["aem-sites", "aem-digital-asset-management", "aem-as-a-cloud-service"],
    seoDescription:
      "AEM Forms services for adaptive forms, form data models, e-signatures, document generation, and workflows.",
  },
  {
    id: "aem-commerce",
    slug: "aem-commerce-integration",
    aliases: ["aem-commerce"],
    group: "Adobe Experience Manager",
    eyebrow: "AEM Commerce",
    title: "AEM Commerce Integration",
    tagline: "Content and commerce experiences that share one authoring model.",
    description:
      "We connect AEM with commerce platforms through CIF patterns, product data flows, shoppable editorial pages, GraphQL integrations, search, personalization, and performance-aware storefront templates.",
    outcomes: ["CIF integrations", "Product pages", "Editorial commerce", "Headless commerce paths"],
    capabilities: [
      "Commerce Integration Framework setup",
      "Adobe Commerce and third-party commerce connections",
      "Product Detail and Category Listing templates",
      "GraphQL commerce API integration",
      "Shoppable campaign pages",
      "Recommendation and personalization paths",
      "Search and merchandising integration",
      "PWA and headless storefront architecture",
    ],
    techStack: ["AEM CIF", "Adobe Commerce", "GraphQL", "React", "PWA Studio", "Algolia", "Salesforce Commerce"],
    process: [
      { title: "Commerce architecture", description: "Assess catalogue, routing, pricing, personalization, search, and integration requirements." },
      { title: "CIF configuration", description: "Set up commerce components, GraphQL endpoints, caching, and authoring behavior." },
      { title: "Storefront templates", description: "Build PDP, CLP, search, campaign, and checkout-adjacent components." },
      { title: "Content-commerce fusion", description: "Blend product data with editorial authoring without breaking content workflow." },
      { title: "Personalization and search", description: "Tune recommendations, search relevance, segmentation, and experimentation paths." },
      { title: "Launch optimization", description: "Validate performance, analytics, cache behavior, and conversion paths before launch." },
    ],
    related: ["aem-sites", "aem-edge-delivery-services", "data-science"],
    seoDescription:
      "AEM Commerce Integration services for CIF, Adobe Commerce, product templates, GraphQL, and content-commerce experiences.",
  },
  {
    id: "aem-cloud",
    slug: "aem-as-a-cloud-service",
    aliases: ["aem-cloud"],
    group: "Adobe Experience Manager",
    eyebrow: "AEM Cloud Service",
    title: "AEM as a Cloud Service",
    tagline: "Migration, pipelines, and cloud-ready AEM engineering.",
    description:
      "We help teams move AEM programs toward AEM as a Cloud Service with audits, code remediation, Cloud Manager pipelines, dispatcher and CDN planning, content transfer, testing, and hypercare.",
    outcomes: ["AEM Cloud migration", "Cloud Manager pipelines", "Code remediation", "Launch hypercare"],
    capabilities: [
      "On-premise or AMS to AEM Cloud Service migration planning",
      "Best Practice Analyzer review and remediation",
      "Cloud Manager CI/CD configuration",
      "Dispatcher, vhost, and CDN setup",
      "Cloud-ready OSGi and Java remediation",
      "Rapid Development Environment setup",
      "Content Transfer Tool execution support",
      "Performance benchmarking and launch support",
    ],
    techStack: ["AEM Cloud Service", "Cloud Manager", "Fastly", "Dispatcher", "Java", "OSGi", "Docker", "BPA", "CTT"],
    process: [
      { title: "BPA audit and scope", description: "Assess current implementation, deprecated patterns, content complexity, and migration risk." },
      { title: "Code remediation", description: "Prepare bundles, configurations, packages, and dependencies for cloud-compatible delivery." },
      { title: "Pipeline setup", description: "Configure Cloud Manager programs, environments, quality gates, and release workflow." },
      { title: "Dispatcher and CDN", description: "Plan routing, caching, security headers, invalidation, and performance behavior." },
      { title: "Content transfer", description: "Run transfer cycles, validate references, handle deltas, and confirm content integrity." },
      { title: "Go-live and hypercare", description: "Coordinate cutover, monitor early traffic, and stabilize the system after launch." },
    ],
    related: ["aem-sites", "aem-edge-delivery-services", "maintenance"],
    seoDescription:
      "AEM as a Cloud Service migration and engineering services for BPA remediation, Cloud Manager, dispatcher, CDN, and content transfer.",
  },
];

export const serviceLanes = [
  {
    label: "Digital Engineering",
    title: "Agile Product & Technical Strategy",
    description:
      "For startups and growing teams that need a dedicated engineering arm for high-performance websites, SaaS products, custom AI workflows, dashboards, and support retainers.",
    href: "/services/digital-engineering/",
    capabilities: ["Websites", "Web apps", "AI workflows", "Data dashboards", "Support"],
  },
  {
    label: "Enterprise AEM",
    title: "Enterprise Adobe Experience Manager",
    description:
      "For organizations that need specialized AEM implementation, migration, Cloud Service, Edge Delivery Services, DAM, Forms, Commerce, and ongoing platform support.",
    href: "/services/adobe-experience-manager/",
    capabilities: ["AEM Sites", "Edge Delivery", "Assets", "Forms", "Commerce", "Cloud Service"],
  },
];

export const digitalServices = services.filter((service) => service.group === "Digital Engineering");
export const aemServices = services.filter((service) => service.group === "Adobe Experience Manager");

export const serviceLookup = new Map<string, Service>();
for (const service of services) {
  serviceLookup.set(service.slug, service);
  for (const alias of service.aliases ?? []) {
    serviceLookup.set(alias, service);
  }
}

export const serviceRouteEntries = services.flatMap((service) => {
  const routeSlugs = [service.slug, ...(service.aliases ?? [])];
  return routeSlugs.map((routeSlug) => ({
    routeSlug,
    service,
    isAlias: routeSlug !== service.slug,
  }));
});

export const processSteps = [
  {
    title: "Clarify",
    label: "01",
    description:
      "Map objectives, users, content, data, platform constraints, and the fastest useful version of the build.",
  },
  {
    title: "Architect",
    label: "02",
    description:
      "Translate the brief into data models, component systems, integration maps, authoring flows, and release paths.",
  },
  {
    title: "Build",
    label: "03",
    description:
      "Ship in visible increments with performance, accessibility, SEO, and maintainability measured from the start.",
  },
  {
    title: "Operate",
    label: "04",
    description:
      "Monitor, support, improve, and harden the system so it keeps serving the team after launch.",
  },
];

export const inventory = [
  "Astro",
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "OpenAI API",
  "AEM",
  "PostgreSQL",
  "Cloudflare",
  "Analytics",
  "CI/CD",
];

export type FaqGroup = {
  title: string;
  id: string;
  items: {
    question: string;
    answer: string;
  }[];
};

export const faqGroups: FaqGroup[] = [
  {
    title: "General",
    id: "general",
    items: [
      {
        question: "What does Geekhoppers do?",
        answer:
          "Geekhoppers builds websites, custom web applications, AI workflows, data dashboards, and Adobe Experience Manager systems for teams that need reliable digital engineering.",
      },
      {
        question: "Who do you usually work with?",
        answer:
          "We work with founders, product owners, marketing teams, IT leaders, and enterprise platform teams that need design, engineering, migration, or support help.",
      },
      {
        question: "Where are you located?",
        answer:
          "The studio is based in Noida, India, and works remotely with clients across time zones.",
      },
    ],
  },
  {
    title: "Digital Services",
    id: "digital-services",
    items: [
      {
        question: "Do you handle both design and development?",
        answer:
          "Yes. A project can include UX, interface design, frontend, backend, integrations, deployment, and post-launch support.",
      },
      {
        question: "What is the difference between a website and a web application?",
        answer:
          "A website is usually content and conversion focused. A web application includes richer workflows, accounts, data, dashboards, permissions, and integrations.",
      },
      {
        question: "Can you work with our existing stack?",
        answer:
          "Usually, yes. We commonly work with React, Next.js, Astro, Node.js, Python, PostgreSQL, modern APIs, and cloud hosting, and we adapt when a client already has a maintainable environment.",
      },
    ],
  },
  {
    title: "Adobe Experience Manager",
    id: "aem",
    items: [
      {
        question: "What AEM services do you provide?",
        answer:
          "We support AEM Sites, Edge Delivery Services, AEM Assets, AEM Forms, Commerce integration, AEM as a Cloud Service migration, component development, templates, and authoring systems.",
      },
      {
        question: "Do you help with AEM migrations?",
        answer:
          "Yes. We can help plan and execute migrations from AEM 6.5, AMS, or other content platforms toward AEM as a Cloud Service or Edge Delivery Services.",
      },
      {
        question: "What is the difference between AEM Sites and Edge Delivery Services?",
        answer:
          "AEM Sites is the enterprise CMS platform for structured authoring, components, templates, and content operations. Edge Delivery Services focuses on document-based authoring and high-performance edge delivery for suitable page types.",
      },
    ],
  },
  {
    title: "Process",
    id: "process",
    items: [
      {
        question: "How does a project usually start?",
        answer:
          "It starts with discovery: objectives, users, systems, risks, timeline, and the smallest useful version. If there is a fit, we turn that into a proposal and phased plan.",
      },
      {
        question: "What do you need before starting?",
        answer:
          "A rough brief, known constraints, existing designs or documentation, access requirements, and any systems the build must integrate with.",
      },
      {
        question: "Will we get a dedicated team?",
        answer:
          "For active projects, we assign clear ownership so context stays intact across design, engineering, reviews, and support.",
      },
    ],
  },
  {
    title: "Pricing & Timeline",
    id: "pricing",
    items: [
      {
        question: "What is your pricing model?",
        answer:
          "Pricing depends on scope. Defined builds can be fixed-fee. Exploratory, support, AEM, or ongoing product work often fits retainers or time-and-materials.",
      },
      {
        question: "How long does a typical project take?",
        answer:
          "Focused websites can move in weeks. Web apps, AI workflows, data systems, and AEM programs usually need a phased plan over several months.",
      },
      {
        question: "Do you offer a free consultation?",
        answer:
          "Yes. The initial discovery conversation is used to understand the problem and decide whether Geekhoppers is the right fit.",
      },
    ],
  },
  {
    title: "Support",
    id: "support",
    items: [
      {
        question: "Do you provide maintenance after launch?",
        answer:
          "Yes. Support can include monitoring, dependency updates, performance work, bug fixes, content changes, security checks, and small feature releases.",
      },
      {
        question: "Can you improve an existing website or app?",
        answer:
          "Yes. We can audit the current system, identify performance, accessibility, SEO, UX, or architecture issues, and propose a staged improvement plan.",
      },
    ],
  },
  {
    title: "Privacy & NDA",
    id: "privacy",
    items: [
      {
        question: "Do you sign NDAs?",
        answer:
          "Yes. NDA-friendly discovery is available before discussing sensitive business or technical details.",
      },
      {
        question: "Who owns the code and assets?",
        answer:
          "Project ownership terms are defined in the agreement. Custom project deliverables are typically transferred after agreed payment milestones are complete.",
      },
    ],
  },
  {
    title: "Contact",
    id: "contact",
    items: [
      {
        question: "How quickly do you respond?",
        answer:
          "For new project inquiries, we aim to respond within 24 business hours.",
      },
      {
        question: "What should I include in the first message?",
        answer:
          "Share the outcome you want, the current state, timeline, budget expectations if available, and any links to designs, docs, or existing systems.",
      },
    ],
  },
];

export type BlogSection = {
  heading: string;
  paragraphs?: string[];
  points?: string[];
};

export type BlogPost = {
  slug: string;
  aliases?: string[];
  title: string;
  description: string;
  category: string;
  date: string;
  updated: string;
  readTime: string;
  author: string;
  sections: BlogSection[];
};

export const posts: BlogPost[] = [
  {
    slug: "scalable-web-applications",
    aliases: ["building-scalable-web-applications"],
    title: "Building Scalable Web Applications with Modern Architecture",
    description:
      "A practical guide to web application architecture, database choices, frontend boundaries, backend systems, and observability.",
    category: "Web Development",
    date: "2026-01-29",
    updated: "2026-01-30",
    readTime: "12 min read",
    author: "Geekhoppers Studio",
    sections: [
      {
        heading: "Core principles of scalable architecture",
        paragraphs: [
          "Scalability starts before traffic arrives. The useful work is deciding which parts of a system must change independently, which contracts must stay stable, and which data flows will become bottlenecks when product usage grows.",
          "A scalable application is not only a faster application. It is easier to reason about, easier to deploy, easier to monitor, and easier to evolve without surprising the team that depends on it.",
          "Teams often discover scaling problems late because early builds optimize for feature speed, not operational clarity. The better habit is to document the expected growth path during design: more users, more data, more integrations, more regions, or more internal teams touching the same codebase.",
        ],
      },
      {
        heading: "Microservices and modular architecture",
        paragraphs: [
          "Breaking a system into independent services can help, but only when boundaries are clear. Many products benefit first from a modular monolith: separate domain logic, predictable APIs, and clean deployment paths before adding distributed-system complexity.",
        ],
        points: [
          "Define boundaries around business capability, not folder preference.",
          "Keep shared contracts small and versioned.",
          "Add service boundaries when team ownership or scaling pressure justifies them.",
        ],
      },
      {
        heading: "Database design for growth",
        paragraphs: [
          "The database is often the first visible constraint. Indexing, connection pooling, query shape, read replicas, and archival strategy all matter more than a fashionable stack choice.",
        ],
        points: [
          "Model the most common reads and writes before optimizing edge cases.",
          "Protect core tables with migration discipline and backup strategy.",
          "Track slow queries early so growth does not turn invisible debt into production incidents.",
        ],
      },
      {
        heading: "Frontend architecture",
        paragraphs: [
          "Frontend scalability is about more than bundle size. Stable design tokens, route boundaries, loading states, error states, and reusable interaction patterns keep product surfaces consistent as teams and features grow.",
        ],
      },
      {
        heading: "Monitoring and observability",
        paragraphs: [
          "You cannot improve what the system refuses to reveal. Logs, metrics, traces, user analytics, and release notes create the feedback layer that lets teams fix the right things first.",
          "Start with a small set of service-level indicators: error rate, latency percentiles, queue depth, and saturation on the database or cache layer. Add tracing only where request paths cross multiple services or where intermittent failures are hard to reproduce.",
        ],
      },
      {
        heading: "Caching and delivery strategy",
        paragraphs: [
          "Caching is not a single switch. Static assets, API responses, computed aggregates, and edge-rendered pages each need different invalidation rules. The goal is to move work away from the hottest paths without serving stale data to users who need fresh state.",
        ],
        points: [
          "Cache at the CDN for public pages and immutable assets.",
          "Use application-level caching for expensive reads with explicit TTL or event-driven invalidation.",
          "Avoid caching personalized responses unless the cache key model is well understood.",
        ],
      },
      {
        heading: "API contracts and versioning",
        paragraphs: [
          "Stable APIs reduce coordination cost between frontend, mobile, partner integrations, and background workers. Version endpoints deliberately, document breaking changes, and keep response shapes predictable so client teams can ship without guessing server behavior.",
        ],
      },
      {
        heading: "Deployment and release discipline",
        paragraphs: [
          "Scalable teams ship in small increments with rollback paths. Feature flags, canary releases, database migration plans, and environment parity all reduce the blast radius when something goes wrong during growth.",
        ],
      },
    ],
  },
  {
    slug: "ui-ux-design-guide-2024",
    title: "Practical UI/UX Design Guide for Product Teams",
    description:
      "Design practices for teams that need usable interfaces, clear hierarchy, accessibility, and maintainable design systems.",
    category: "Design",
    date: "2026-01-29",
    updated: "2026-01-29",
    readTime: "11 min read",
    author: "Geekhoppers Studio",
    sections: [
      {
        heading: "Design starts with the task",
        paragraphs: [
          "Good UI/UX work begins with the job the user is trying to complete. Visual polish helps, but it cannot rescue a flow that hides the next action or makes users translate system language into human intent.",
          "Before choosing layout patterns, write the user story in plain language: what they know entering the screen, what decision they need to make, and what proof they need before they trust the next step.",
        ],
      },
      {
        heading: "Hierarchy before decoration",
        points: [
          "Make primary actions unmistakable.",
          "Group related controls and content with spacing, borders, and headings.",
          "Use motion to explain change, not to fill silence.",
          "Keep responsive behavior explicit for common screen sizes.",
        ],
      },
      {
        heading: "Accessibility belongs in the first pass",
        paragraphs: [
          "Contrast, keyboard access, form labels, focus states, reduced-motion behavior, and semantic markup should be part of the initial build. Retrofitting accessibility later usually means reworking the design system itself.",
        ],
      },
      {
        heading: "Prototypes should answer risk",
        paragraphs: [
          "A prototype is most valuable when it tests the hardest unknown: the data density, the onboarding flow, the checkout path, the dashboard scan model, or the authoring experience.",
        ],
      },
      {
        heading: "Content design and microcopy",
        paragraphs: [
          "Labels, empty states, error messages, and confirmation copy shape trust as much as typography does. Write for scanability: short headings, explicit verbs on buttons, and error text that tells users what happened and what to do next.",
        ],
      },
      {
        heading: "Design systems that survive handoff",
        paragraphs: [
          "A design system should reduce decision fatigue for engineers and designers alike. Document spacing rules, component states, form behavior, table density, and responsive breakpoints so new screens do not reinvent the same patterns.",
        ],
        points: [
          "Define tokens for color, type, spacing, and elevation.",
          "Show component states: default, hover, focus, disabled, loading, error.",
          "Pair design guidance with code examples where possible.",
        ],
      },
      {
        heading: "Measuring design quality after launch",
        paragraphs: [
          "Post-launch UX work should combine qualitative signals (support tickets, session replays, user interviews) with quantitative ones (completion rate, time on task, drop-off points). The best design iterations are tied to observed friction, not opinion alone.",
        ],
      },
    ],
  },
  {
    slug: "ai-transforming-small-business",
    title: "How AI Is Transforming Small Business Operations",
    description:
      "Where AI can help small teams: customer support, internal search, reporting, inventory signals, and repetitive workflow automation.",
    category: "AI & ML",
    date: "2026-01-29",
    updated: "2026-01-30",
    readTime: "10 min read",
    author: "Geekhoppers Studio",
    sections: [
      {
        heading: "Accessible AI is an operations question",
        paragraphs: [
          "AI is useful for small businesses when it attaches to a real workflow. The question is not whether the model is impressive; the question is whether it reduces ambiguity, speeds up a task, or helps a team make a better decision.",
          "Small teams usually win with narrow automation: summarizing inbound requests, tagging support messages, drafting first-pass reports, or surfacing anomalies in operational data. Broad 'AI everywhere' initiatives rarely pay off without a clear owner and quality bar.",
        ],
      },
      {
        heading: "Customer service automation",
        paragraphs: [
          "AI assistants can triage common questions, route issues, summarize context, and help teams answer faster. They still need boundaries, escalation paths, and human review for sensitive or high-value interactions.",
        ],
      },
      {
        heading: "Smart inventory and reporting",
        paragraphs: [
          "AI can identify patterns across sales, seasonality, and operations data. The practical path is usually a dashboard or alerting workflow before a fully autonomous system.",
        ],
      },
      {
        heading: "Start small and measure",
        points: [
          "Pick one painful workflow.",
          "Define what better means before building.",
          "Use existing tools and data where possible.",
          "Measure quality, cost, speed, and user trust after launch.",
        ],
      },
      {
        heading: "Data readiness and governance",
        paragraphs: [
          "AI quality depends on the inputs you allow. Document where data comes from, who can access generated outputs, and how long sensitive context is retained. For many small businesses, a lightweight policy plus human review is enough to start responsibly.",
        ],
      },
      {
        heading: "Choosing build vs. buy",
        paragraphs: [
          "Off-the-shelf copilots and platform features are often the fastest path for email drafting, meeting summaries, or document search. Custom workflows make sense when the business process is distinctive and the ROI depends on integration with internal tools.",
        ],
      },
      {
        heading: "Keeping humans in the loop",
        paragraphs: [
          "The safest early AI deployments expose suggestions instead of final decisions. Approval queues, editable drafts, and visible source references help teams adopt automation without losing accountability.",
        ],
      },
    ],
  },
  {
    slug: "cybersecurity-essentials",
    title: "Cybersecurity Essentials for Growing Businesses",
    description:
      "Security practices growing teams should establish before their websites and applications become harder to protect.",
    category: "Security",
    date: "2026-01-29",
    updated: "2026-01-30",
    readTime: "13 min read",
    author: "Geekhoppers Studio",
    sections: [
      {
        heading: "Understand the threat landscape",
        paragraphs: [
          "Growing businesses often add tools, users, vendors, and customer data faster than they add process. That makes basic security hygiene especially important: identity, backups, patching, and incident response.",
          "Most incidents affecting small and mid-size teams still come from predictable sources: stolen credentials, unpatched software, misconfigured cloud storage, phishing, and third-party tools with excessive permissions.",
        ],
      },
      {
        heading: "Build a security foundation",
        points: [
          "Use multi-factor authentication on critical systems.",
          "Limit production access and review permissions regularly.",
          "Patch dependencies and infrastructure on a planned cadence.",
          "Keep offline or isolated backups for critical data.",
          "Document who does what during an incident.",
        ],
      },
      {
        heading: "Train the team",
        paragraphs: [
          "Security is partly a people system. Teams need clear guidance for suspicious emails, credential handling, device updates, access requests, and reporting concerns without fear.",
        ],
      },
      {
        heading: "Plan for recovery",
        paragraphs: [
          "A written incident response plan helps teams move faster during a stressful event. Include identification, containment, communication, recovery, and review steps.",
        ],
      },
      {
        heading: "Application and dependency hygiene",
        paragraphs: [
          "Websites and web apps inherit risk from dependencies, plugins, admin panels, and preview environments. Keep a software inventory, remove unused integrations, and scan for known vulnerabilities as part of the release process rather than once a year.",
        ],
      },
      {
        heading: "Customer data handling",
        paragraphs: [
          "Collect only what you need, store it for only as long as required, and separate production data from test fixtures. Encryption in transit is baseline; access controls, audit logs, and retention policy are what keep trust intact as the business grows.",
        ],
      },
      {
        heading: "Vendor and access review",
        paragraphs: [
          "Every SaaS tool is part of your attack surface. Review OAuth scopes, shared inboxes, contractor accounts, and stale admin users quarterly. Offboarding should remove access the same day, not next sprint.",
        ],
      },
    ],
  },
  {
    slug: "ecommerce-optimization-strategies",
    title: "E-commerce Optimization: Strategies for Higher Conversions",
    description:
      "Practical e-commerce improvements for speed, trust, product pages, checkout flow, and abandoned cart recovery.",
    category: "Business",
    date: "2026-01-29",
    updated: "2026-01-29",
    readTime: "11 min read",
    author: "Geekhoppers Studio",
    sections: [
      {
        heading: "Trust is part of performance",
        paragraphs: [
          "Customers need to understand what they are buying, why they can trust the store, what happens after purchase, and how to recover if something goes wrong.",
          "Conversion work is not only about removing steps. It is about making the store feel legible: pricing logic, delivery expectations, support access, and return policy should be visible before anxiety sets in at checkout.",
        ],
      },
      {
        heading: "Reduce checkout friction",
        points: [
          "Make pricing, shipping, taxes, and return terms visible before the final step.",
          "Avoid unnecessary account creation for first-time buyers.",
          "Keep forms short and mobile-friendly.",
          "Provide clear error states and payment recovery paths.",
        ],
      },
      {
        heading: "Technical optimization",
        paragraphs: [
          "Image delivery, caching, scripts, search behavior, and Core Web Vitals affect both user experience and acquisition. The best conversion work usually combines interface changes with frontend performance work.",
        ],
      },
      {
        heading: "Product page clarity",
        points: [
          "Use benefit-focused descriptions.",
          "Show multiple product visuals where relevant.",
          "Surface availability and delivery expectations.",
          "Connect related products without distracting from the buying decision.",
        ],
      },
      {
        heading: "Search, filters, and discovery",
        paragraphs: [
          "Many stores lose revenue because customers cannot find the right product quickly. Invest in search relevance, filter labels that match user language, and category pages that explain assortment instead of dumping every SKU into one grid.",
        ],
      },
      {
        heading: "Lifecycle messaging",
        paragraphs: [
          "Post-purchase communication is part of conversion optimization too. Order updates, delivery notifications, and thoughtful replenishment reminders build repeat purchase behavior more reliably than aggressive discount blasts alone.",
        ],
      },
      {
        heading: "Analytics that inform action",
        paragraphs: [
          "Track funnel steps, but pair them with qualitative review. A drop between cart and checkout might be a form issue, a shipping surprise, a payment method gap, or a mobile layout failure. Segment by device, traffic source, and new vs. returning customers before changing the experience.",
        ],
      },
    ],
  },
];

export const postRouteEntries = posts.flatMap((post) => {
  const routeSlugs = [post.slug, ...(post.aliases ?? [])];
  return routeSlugs.map((routeSlug) => ({
    routeSlug,
    post,
    isAlias: routeSlug !== post.slug,
  }));
});

export type Inspiration = {
  slug: string;
  title: string;
  category: string;
  type: "Reference" | "Concept" | "Service Direction";
  summary: string;
  fit: string;
  features: string[];
  techStack: string[];
  serviceSlugs: string[];
};

export const inspirations: Inspiration[] = [
  {
    slug: "saas-analytics-dashboard",
    title: "SaaS Analytics Dashboard",
    category: "SaaS",
    type: "Reference",
    summary:
      "A dense but calm dashboard direction for product, revenue, and operations teams that need comparable metrics and clear next actions.",
    fit: "Best for SaaS teams, operations teams, and internal product groups building reporting-heavy workflows.",
    features: ["Metric hierarchy", "Stable chart panels", "Role-aware dashboards", "Export paths", "Anomaly review queues"],
    techStack: ["React", "TypeScript", "PostgreSQL", "Analytics", "Cloud hosting"],
    serviceSlugs: ["web-application-development", "data-science"],
  },
  {
    slug: "e-commerce-platform",
    title: "E-Commerce Platform",
    category: "E-Commerce",
    type: "Service Direction",
    summary:
      "A reference path for online stores, catalog systems, checkout flows, order management, and storefront performance.",
    fit: "Best for boutiques, growing commerce brands, subscription products, and B2B catalog teams.",
    features: ["Catalog architecture", "Checkout optimization", "Payment integration", "Inventory flows", "Product recommendation paths"],
    techStack: ["React", "Node.js", "Stripe", "PostgreSQL", "Search"],
    serviceSlugs: ["web-application-development", "website-design", "data-science"],
  },
  {
    slug: "ai-workflow-console",
    title: "AI Workflow Console",
    category: "AI",
    type: "Concept",
    summary:
      "A controlled interface for AI-assisted tasks: prompt inputs, retrieval context, review queues, evaluation signals, and audit logs.",
    fit: "Best for teams that want AI inside an existing process instead of a disconnected chatbot.",
    features: ["Prompt workspace", "Knowledge retrieval", "Human review queue", "Cost and quality metrics", "Audit trail"],
    techStack: ["OpenAI API", "Python", "Vector search", "FastAPI", "React"],
    serviceSlugs: ["ai-ml", "web-application-development"],
  },
  {
    slug: "enterprise-website-system",
    title: "Enterprise Website System",
    category: "Corporate",
    type: "Reference",
    summary:
      "A structured corporate website direction with clear navigation, accessibility, governance, multilingual planning, and CMS-ready content models.",
    fit: "Best for established organizations, enterprise marketing teams, and multi-stakeholder websites.",
    features: ["Information architecture", "Authoring model", "Accessibility checks", "Governance rules", "Analytics events"],
    techStack: ["Astro", "Next.js", "AEM", "Analytics", "Cloudflare"],
    serviceSlugs: ["website-design", "aem-sites"],
  },
  {
    slug: "startup-mvp-launchpad",
    title: "Startup MVP Launchpad",
    category: "Startup",
    type: "Service Direction",
    summary:
      "A lean path for validating a product idea with a focused landing page, onboarding flow, core feature set, and analytics.",
    fit: "Best for founders who need to launch quickly without baking in throwaway architecture.",
    features: ["Landing page", "Waitlist or lead capture", "MVP scope", "Usage analytics", "Iteration backlog"],
    techStack: ["Astro", "React", "Supabase", "Stripe", "PostHog"],
    serviceSlugs: ["website-design", "web-application-development"],
  },
  {
    slug: "healthcare-portal",
    title: "Healthcare Portal",
    category: "Healthcare",
    type: "Concept",
    summary:
      "A patient or clinic portal direction with appointment flows, document handling, secure access, and accessibility-first interface patterns.",
    fit: "Best for healthcare and wellness teams exploring secure patient-facing workflows.",
    features: ["Patient dashboard", "Appointment flow", "Document upload", "Role-based access", "Accessibility-first forms"],
    techStack: ["React", "Node.js", "PostgreSQL", "Auth", "Cloud hosting"],
    serviceSlugs: ["web-application-development", "maintenance"],
  },
  {
    slug: "aem-content-operations",
    title: "AEM Content Operations",
    category: "AEM",
    type: "Reference",
    summary:
      "A direction for enterprise content teams that need reusable components, authoring governance, assets, forms, and release discipline.",
    fit: "Best for AEM teams modernizing authoring, migration, DAM, forms, or cloud delivery.",
    features: ["Component inventory", "Template governance", "DAM workflow", "Authoring playbook", "Cloud release model"],
    techStack: ["AEM Sites", "AEM Assets", "AEM Forms", "Cloud Manager", "Dispatcher"],
    serviceSlugs: ["aem-sites", "aem-digital-asset-management", "aem-as-a-cloud-service"],
  },
  {
    slug: "portfolio-personal-brand",
    title: "Portfolio & Personal Brand",
    category: "Portfolio",
    type: "Service Direction",
    summary:
      "A focused portfolio direction for people or small teams who need case studies, credibility, writing, and contact paths.",
    fit: "Best for consultants, builders, studios, and creatives who need a precise public surface.",
    features: ["Case study structure", "Writing system", "Contact routing", "Personal narrative", "SEO basics"],
    techStack: ["Astro", "Figma", "CSS", "Analytics"],
    serviceSlugs: ["website-design", "maintenance"],
  },
];

export const careerLanes = [
  {
    title: "Frontend Engineer",
    summary:
      "Crafting responsive, high-fidelity interfaces with component discipline and CSS precision.",
    skills: "React, Astro, Next.js, TypeScript, accessibility, performance",
  },
  {
    title: "Full-Stack Engineer",
    summary:
      "Architecting robust systems and backend infrastructure for complex digital products.",
    skills: "Node.js, PostgreSQL, APIs, cloud infrastructure, CI/CD",
  },
  {
    title: "UI/Product Designer",
    summary:
      "Designing deliberate systems that balance technical logic with editorial beauty.",
    skills: "Figma, typography, design systems, motion, HTML/CSS literacy",
  },
  {
    title: "AEM Engineer",
    summary:
      "Specialized Adobe Experience Manager implementation with focus on authoring and scale.",
    skills: "Java, HTL, Sling, JCR, Maven, AEM Cloud Service",
  },
  {
    title: "AI/Data Engineer",
    summary:
      "Integrating generative AI and data pipelines into practical studio and business workflows.",
    skills: "Python, LLM APIs, vector search, analytics, evaluation",
  },
  {
    title: "Intern Builder",
    summary:
      "For students or early-career builders with strong fundamentals and visible craft.",
    skills: "Curiosity, taste, shipping discipline, clear writing",
  },
];

export const legalDocs = {
  privacy: {
    title: "Privacy Policy",
    description:
      "How Geekhoppers handles project inquiries, contact data, files, and communication details shared through the website.",
    canonicalPath: "/privacy/",
    effectiveDate: "June 27, 2026",
    sections: [
      {
        id: "overview",
        title: "Overview",
        body:
          "This policy explains how Geekhoppers collects and uses information shared through this website and project inquiry channels.",
      },
      {
        id: "information",
        title: "Information We Collect",
        body:
          "We may collect contact details, company details, project descriptions, selected service interests, uploaded reference material, and communication metadata when you contact us.",
      },
      {
        id: "use",
        title: "How We Use Information",
        body:
          "We use information to respond to inquiries, plan project conversations, prepare proposals, provide services, maintain records, and improve the website and service experience.",
      },
      {
        id: "sharing",
        title: "Sharing",
        body:
          "We do not sell personal information. We may share limited information with service providers needed to host the website, process forms, manage communication, or deliver contracted work.",
      },
      {
        id: "retention",
        title: "Retention",
        body:
          "Inquiry information is retained only as long as needed for communication, business records, legal requirements, or active project work.",
      },
      {
        id: "rights",
        title: "Your Rights",
        body:
          "You may request correction or deletion of information you have shared with us, subject to legal, contractual, or operational requirements.",
      },
      {
        id: "contact",
        title: "Contact",
        body:
          "For privacy questions, contact info@geekhoppers.com.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    description:
      "Website terms for visitors exploring Geekhoppers services, project discussions, and public content.",
    canonicalPath: "/terms/",
    effectiveDate: "June 27, 2026",
    sections: [
      {
        id: "acceptance",
        title: "Acceptance of Terms",
        body:
          "By using this website, you agree to these website terms. Project work is governed by separate written agreements, proposals, or statements of work.",
      },
      {
        id: "website-use",
        title: "Website Use",
        body:
          "You may use the website to learn about Geekhoppers, read public content, and submit legitimate project or career inquiries. Misuse, scraping, interference, or unlawful activity is not permitted.",
      },
      {
        id: "services",
        title: "Our Services",
        body:
          "Descriptions of services on this website are informational. Availability, scope, deliverables, pricing, and timelines are confirmed only through a separate agreement.",
      },
      {
        id: "project-agreements",
        title: "Project Agreements",
        body:
          "Client work may require discovery, written scope, payment terms, intellectual property terms, confidentiality terms, and acceptance criteria.",
      },
      {
        id: "payments",
        title: "Payments and Scope",
        body:
          "Payment schedules, deposits, refunds, delays, and change requests are defined in the applicable project agreement.",
      },
      {
        id: "intellectual-property",
        title: "Intellectual Property",
        body:
          "Website content belongs to Geekhoppers unless otherwise stated. Project deliverable ownership is handled in the applicable written agreement.",
      },
      {
        id: "confidentiality",
        title: "Confidentiality",
        body:
          "Sensitive information shared during project discussions can be handled under NDA or specific confidentiality terms where required.",
      },
      {
        id: "liability",
        title: "Limitation of Liability",
        body:
          "The website is provided for informational use. Any liability limits for paid services should be specified in the relevant project agreement.",
      },
      {
        id: "governing-law",
        title: "Governing Law",
        body:
          "Applicable governing law and dispute process should be confirmed in the final legal terms or project agreement.",
      },
      {
        id: "contact",
        title: "Contact",
        body:
          "For questions about these terms, contact info@geekhoppers.com.",
      },
    ],
  },
};

export const proofNotes = [
  {
    title: "Approved testimonials",
    description:
      "Client quotes should appear only after the name, company, quote, and permission to publish are verified.",
  },
  {
    title: "Case studies",
    description:
      "Project proof will be stronger as detailed case studies: problem, system, constraints, delivery, and measurable outcome where approved.",
  },
  {
    title: "Review sources",
    description:
      "Third-party review links, client logos, and metrics should be included only when Geekhoppers has permission and source material.",
  },
];

export function getServicePath(service: Service) {
  return `/services/${service.slug}/`;
}

export function getBlogPath(post: BlogPost) {
  return `/blog/${post.slug}/`;
}

export function getInspirationPath(inspiration: Inspiration) {
  return `/inspirations/${inspiration.slug}/`;
}
