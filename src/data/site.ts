export const site = {
  name: "Geek Hoppers",
  url: "https://www.geekhoppers.com",
  email: "info@geekhoppers.com",
  hrEmail: "human.resource@geekhoppers.com",
  phone: "+91 88403 14498",
  phoneHref: "tel:+918840314498",
  location: "Noida, Uttar Pradesh, India — PIN 201301",
  hours: "Monday to Friday, 9:00 AM to 7:00 PM IST",
  description:
    "Reliable digital engineering for websites, web applications, AI workflows, data dashboards, and Adobe Experience Manager programs.",
  linkedin: "https://in.linkedin.com/company/geekhoppers",
  instagram: "https://www.instagram.com/geekhoppers/",
};

/** Routes kept in code but hidden from public nav until content is approved. */
export const publicFeatures = {
  work: false,
  wallOfLove: false,
  legalPages: false,
} as const;

export const navItems = [
  { label: "Work", href: "/work/", id: "work" },
  { label: "Inspirations", href: "/inspirations/", id: "inspirations" },
  { label: "Services", href: "/services/", id: "services" },
  { label: "About", href: "/about/", id: "company" },
  { label: "Blog", href: "/blog/", id: "blog" },
  { label: "Careers", href: "/careers/", id: "careers" },
];

export function isNavItemVisible(id: string) {
  if (id === "work" && !publicFeatures.work) return false;
  return true;
}

export const visibleNavItems = navItems.filter((item) => isNavItemVisible(item.id));

export type OpenRole = {
  id: string;
  title: string;
  location: string;
  type: string;
  stipend?: string;
  description: string;
  requirements: string[];
  niceToHave: string[];
  applyEmail: string;
  applySubject: string;
};

export const openRoles: OpenRole[] = [
  {
    id: "software-developer-intern",
    title: "Software Developer Intern",
    location: "Noida — on-site only",
    type: "Internship",
    description:
      "Geek Hoppers is looking for a Software Developer Intern to join our engineering team in Noida. You'll work directly with senior engineers across real client projects — web applications, AI-driven workflows, and enterprise Adobe Experience Manager (AEM) builds — getting hands-on experience with production code from day one instead of toy assignments. This is a good fit if you have strong fundamentals, are comfortable being challenged, and want to grow fast in a small, senior-led team.",
    requirements: [
      "Solid understanding of core Java and object-oriented programming",
      "Familiarity with data structures and algorithms",
      "Basic exposure to Spring Boot or willingness to learn it quickly",
      "Comfortable in a fast-paced, small-team environment",
      "Currently pursuing or recently completed a degree in Computer Science / IT or a related field",
    ],
    niceToHave: [
      "Exposure to AEM, Python, or LLM/AI tooling",
      "Personal projects or a GitHub profile showing real code",
      "Prior internship experience",
    ],
    applyEmail: "human.resource@geekhoppers.com",
    applySubject: "Software Developer Intern — Geek Hoppers",
  },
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
      "Website design and development by Geek Hoppers for responsive, fast, SEO-ready marketing websites and landing pages.",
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
        question: "What does Geek Hoppers do?",
        answer:
          "Geek Hoppers builds websites, custom web applications, AI workflows, data dashboards, and Adobe Experience Manager systems for teams that need reliable digital engineering.",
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
          "Yes. The initial discovery conversation is used to understand the problem and decide whether Geek Hoppers is the right fit.",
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

export type DashboardCell = {
  label: string;
  value: string;
  status: "healthy" | "watch" | "alert";
};

export type DashboardSignal = {
  height: number;
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "flat";
  sparkline: string;
  cells: DashboardCell[];
};

export const dashboardSignals: DashboardSignal[] = [
  {
    height: 38,
    label: "Discovery load",
    value: "2.4k",
    delta: "+8%",
    trend: "up",
    sparkline: "M0,26 L18,22 L36,24 L54,18 L72,20 L90,14 L108,10 L120,8",
    cells: [
      { label: "scope_map", value: "94%", status: "healthy" },
      { label: "user_need", value: "12 open", status: "watch" },
      { label: "constraint_log", value: "3 flags", status: "alert" },
      { label: "brief_fit", value: "High", status: "healthy" },
    ],
  },
  {
    height: 66,
    label: "Conversion path",
    value: "68%",
    delta: "+12%",
    trend: "up",
    sparkline: "M0,28 L18,24 L36,20 L54,16 L72,18 L90,12 L108,8 L120,6",
    cells: [
      { label: "conversion_path", value: "68%", status: "healthy" },
      { label: "risk_cluster", value: "2 zones", status: "watch" },
      { label: "authoring_flow", value: "Stable", status: "healthy" },
      { label: "release_signal", value: "Green", status: "healthy" },
    ],
  },
  {
    height: 52,
    label: "Repeat use",
    value: "41%",
    delta: "-3%",
    trend: "down",
    sparkline: "M0,10 L18,14 L36,12 L54,18 L72,16 L90,22 L108,20 L120,24",
    cells: [
      { label: "repeat_use", value: "41%", status: "watch" },
      { label: "feature_depth", value: "Tier 2", status: "healthy" },
      { label: "alert_load", value: "6 open", status: "alert" },
      { label: "support_tickets", value: "14", status: "watch" },
    ],
  },
  {
    height: 78,
    label: "Plan mix",
    value: "$84k",
    delta: "+6%",
    trend: "up",
    sparkline: "M0,24 L18,20 L36,16 L54,12 L72,14 L90,10 L108,6 L120,4",
    cells: [
      { label: "plan_mix", value: "Pro 62%", status: "healthy" },
      { label: "expansion", value: "+9 seats", status: "healthy" },
      { label: "churn_watch", value: "4 accts", status: "watch" },
      { label: "pricing_test", value: "Running", status: "watch" },
    ],
  },
  {
    height: 62,
    label: "Bundle size",
    value: "142kb",
    delta: "-11%",
    trend: "up",
    sparkline: "M0,8 L18,10 L36,14 L54,12 L72,16 L90,18 L108,22 L120,20",
    cells: [
      { label: "bundle_size", value: "142kb", status: "healthy" },
      { label: "cache_hit", value: "91%", status: "healthy" },
      { label: "edge_ttl", value: "4h", status: "healthy" },
      { label: "api_p95", value: "186ms", status: "watch" },
    ],
  },
  {
    height: 86,
    label: "Template policy",
    value: "98%",
    delta: "+2%",
    trend: "up",
    sparkline: "M0,22 L18,18 L36,14 L54,10 L72,12 L90,8 L108,6 L120,4",
    cells: [
      { label: "template_policy", value: "98%", status: "healthy" },
      { label: "workflow_state", value: "3 pending", status: "watch" },
      { label: "preview_path", value: "Live", status: "healthy" },
      { label: "authoring_flow", value: "Aligned", status: "healthy" },
    ],
  },
  {
    height: 70,
    label: "Release signal",
    value: "Ready",
    delta: "0%",
    trend: "flat",
    sparkline: "M0,16 L18,16 L36,14 L54,16 L72,14 L90,16 L108,14 L120,16",
    cells: [
      { label: "release_signal", value: "Ready", status: "healthy" },
      { label: "rollback_ready", value: "Yes", status: "healthy" },
      { label: "qa_gate", value: "Passed", status: "healthy" },
      { label: "change_log", value: "12 items", status: "watch" },
    ],
  },
  {
    height: 92,
    label: "Health check",
    value: "99.8%",
    delta: "+0.2%",
    trend: "up",
    sparkline: "M0,20 L18,16 L36,12 L54,8 L72,10 L90,6 L108,4 L120,2",
    cells: [
      { label: "health_check", value: "99.8%", status: "healthy" },
      { label: "incident_mttr", value: "18m", status: "healthy" },
      { label: "alert_route", value: "Active", status: "healthy" },
      { label: "status_page", value: "Green", status: "healthy" },
    ],
  },
];

export const heroLanes = {
  digital: {
    label: "Digital Engineering",
    summary: "Websites, SaaS products, AI workflows, and data systems for teams that need to ship and own the result.",
    steps: ["Discovery", "Architecture", "Build", "Release"],
    footer: ["Inputs clarified", "Architecture mapped", "Release path visible"],
    href: "/services/digital-engineering/",
  },
  aem: {
    label: "Enterprise AEM",
    summary: "Component systems, authoring governance, DAM, Forms, and cloud migration for enterprise content platforms.",
    steps: ["Audit", "Model", "Author", "Operate"],
    footer: ["Components mapped", "Governance set", "Cloud path clear"],
    href: "/services/adobe-experience-manager/",
  },
  operate: {
    label: "Operate",
    summary: "Monitoring, performance tuning, accessibility, and support retainers so systems keep working after launch.",
    steps: ["Monitor", "Tune", "Support", "Improve"],
    footer: ["Alerts routed", "SLOs tracked", "Handoff complete"],
    href: "/services/maintenance/",
  },
} as const;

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

export type WorkProject = {
  slug: string;
  title: string;
  category: string;
  type: "Lab" | "Delivery pattern";
  summary: string;
  outcomes: string[];
  inspirationSlug?: string;
};

export const workProjects: WorkProject[] = [
  {
    slug: "saas-analytics-dashboard",
    title: "QuantPulse Analytics",
    category: "SaaS",
    type: "Lab",
    summary:
      "A lab exploration of a dense but calm SaaS dashboard: stable controls, comparable metrics, and scan-first hierarchy for revenue operations teams.",
    outcomes: ["Metric hierarchy", "Live signal model", "Role-aware panels", "Export and review flows"],
    inspirationSlug: "saas-analytics-dashboard",
  },
  {
    slug: "websites-and-marketing-systems",
    title: "Websites & Marketing Systems",
    category: "Websites",
    type: "Delivery pattern",
    summary:
      "Brand sites, landing pages, and content-led experiences with responsive UI systems, SEO-ready structure, and CMS-ready component models.",
    outcomes: ["Component libraries", "Performance budgets", "Accessibility checks", "Launch handoff"],
  },
  {
    slug: "web-applications-and-saas",
    title: "Web Applications & SaaS",
    category: "Products",
    type: "Delivery pattern",
    summary:
      "Custom portals, SaaS products, internal tools, and workflow systems with secure APIs, role-based access, and release discipline.",
    outcomes: ["Full-stack delivery", "API design", "Auth and permissions", "CI/CD and observability"],
  },
  {
    slug: "aem-enterprise-programs",
    title: "AEM Enterprise Programs",
    category: "AEM",
    type: "Delivery pattern",
    summary:
      "Adobe Experience Manager work across Sites, Assets, Forms, cloud migration, authoring governance, and dispatcher-ready release paths.",
    outcomes: ["Component inventory", "Authoring playbooks", "Cloud releases", "DAM and forms workflows"],
  },
  {
    slug: "ai-and-data-systems",
    title: "AI & Data Systems",
    category: "Data",
    type: "Delivery pattern",
    summary:
      "AI-assisted workflows, reporting layers, ETL flows, and dashboards that teams can understand, audit, and operate after launch.",
    outcomes: ["Review queues", "Dashboard scan models", "Pipeline design", "Decision-ready reporting"],
  },
];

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
      "How Geek Hoppers handles project inquiries, contact data, files, and communication details shared through the website.",
    canonicalPath: "/privacy/",
    effectiveDate: "June 1, 2026",
    sections: [
      {
        id: "overview",
        title: "Overview",
        body:
          "This policy explains how Geek Hoppers collects and uses information shared through this website and project inquiry channels.",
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
        id: "processors",
        title: "Data Processors",
        body:
          "We use Google Forms to receive project inquiries and Google Analytics (GA4) to understand website usage. These services may process information according to their own privacy policies.",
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
      "Website terms for visitors exploring Geek Hoppers services, project discussions, and public content.",
    canonicalPath: "/terms/",
    effectiveDate: "June 1, 2026",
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
          "You may use the website to learn about Geek Hoppers, read public content, and submit legitimate project or career inquiries. Misuse, scraping, interference, or unlawful activity is not permitted.",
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
          "Website content belongs to Geek Hoppers unless otherwise stated. Project deliverable ownership is handled in the applicable written agreement.",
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
          "These website terms are governed by the laws of Uttar Pradesh, India. Dispute process for paid project work should be confirmed in the applicable project agreement.",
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
      "Third-party review links, client logos, and metrics should be included only when Geek Hoppers has permission and source material.",
  },
];

export function getServicePath(service: Service) {
  return `/services/${service.slug}/`;
}

export function getWorkPath(project: WorkProject) {
  if (project.type === "Lab") {
    return `/work/${project.slug}/`;
  }

  if (project.slug === "aem-enterprise-programs") {
    return "/services/adobe-experience-manager/";
  }

  if (project.slug === "websites-and-marketing-systems") {
    return "/services/website-design/";
  }

  if (project.slug === "web-applications-and-saas") {
    return "/services/web-application-development/";
  }

  if (project.slug === "ai-and-data-systems") {
    return "/services/data-science/";
  }

  return "/services/";
}

export function getInspirationPath(inspiration: Inspiration) {
  return `/inspirations/${inspiration.slug}/`;
}

export type ContactHrefOptions = {
  service?: string;
  inspiration?: string;
  lane?: string;
};

export function buildContactHref(options: ContactHrefOptions = {}) {
  const params = new URLSearchParams();

  if (options.service) params.set("service", options.service);
  if (options.inspiration) params.set("inspiration", options.inspiration);
  if (options.lane) params.set("lane", options.lane);

  const query = params.toString();
  return `/contact/${query ? `?${query}` : ""}#project-inquiry`;
}

const workProjectServiceMap: Record<string, string> = {
  "websites-and-marketing-systems": "website-design",
  "web-applications-and-saas": "web-application-development",
  "aem-enterprise-programs": "aem-sites",
  "ai-and-data-systems": "data-science",
};

export function getWorkProjectContactHref(project: WorkProject) {
  if (project.inspirationSlug) {
    return buildContactHref({ inspiration: project.inspirationSlug });
  }

  const service = workProjectServiceMap[project.slug];
  return service ? buildContactHref({ service }) : buildContactHref();
}

export function getInspirationContactHref(inspiration: Inspiration) {
  return buildContactHref({ inspiration: inspiration.slug });
}

export function getServiceContactHref(service: Service) {
  return buildContactHref({ service: service.slug });
}
