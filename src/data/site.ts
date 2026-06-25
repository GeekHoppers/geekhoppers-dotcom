export const site = {
  name: "Geekhoppers",
  email: "info@geekhoppers.com",
  phone: "+91 88403 14498",
  phoneHref: "tel:+918840314498",
  location: "Noida, Uttar Pradesh, India",
  description:
    "Reliable digital systems for startups, growing teams, and enterprise AEM programs.",
};

export const navItems = [
  { label: "Work", href: "/work/saas-analytics-dashboard/", id: "work" },
  { label: "Services", href: "/services/", id: "services" },
  { label: "AEM", href: "/services/#aem", id: "aem" },
  { label: "Company", href: "/careers/", id: "company" },
  { label: "Blog", href: "/blog/", id: "blog" },
  { label: "Contact", href: "/contact/", id: "contact" },
];

export const serviceLanes = [
  {
    label: "[ LANE: DIGITAL_ENGINEERING ]",
    title: "Agile Product & Technical Strategy",
    description:
      "For startups and growing teams that need a dedicated engineering arm for high-performance websites, SaaS products, custom AI workflows, and scalable data systems.",
    href: "/services/#digital-engineering",
    capabilities: ["Web applications", "AI workflows", "Data dashboards", "Support retainers"],
  },
  {
    label: "[ LANE: ENTERPRISE_AEM ]",
    title: "Enterprise Adobe Experience Manager",
    description:
      "For organizations that need specialized AEM implementation, migration, Cloud Service, Edge Delivery Services, DAM, Forms, and ongoing platform support.",
    href: "/services/#aem",
    capabilities: ["AEM Sites", "Edge Delivery", "Cloud Service", "Assets and Forms"],
  },
];

export const digitalCapabilities = [
  {
    title: "Web Application Development",
    description:
      "SaaS platforms, portals, dashboards, and internal tools built with clean architecture, secure APIs, and scalable infrastructure.",
    href: "/services/web-application-development/",
  },
  {
    title: "AI & Machine Learning",
    description:
      "Workflow assistants, model integrations, retrieval systems, and automations that fit into real business operations.",
    href: "/services/#ai-machine-learning",
  },
  {
    title: "Website Designing",
    description:
      "Fast, responsive, search-ready brand and marketing sites with a design system that can grow with the business.",
    href: "/services/#website-designing",
  },
  {
    title: "Data Science & Analytics",
    description:
      "Dashboards, data models, reporting interfaces, and decision systems for teams that need clarity from complex information.",
    href: "/services/#data-science",
  },
  {
    title: "Maintenance & Support",
    description:
      "Ongoing performance, security, accessibility, and feature support after launch so platforms remain dependable.",
    href: "/services/#support",
  },
];

export const aemCapabilities = [
  "AEM Sites implementation",
  "AEM Edge Delivery Services",
  "AEM as a Cloud Service",
  "AEM Assets (DAM)",
  "AEM Forms",
  "CIF Commerce integration",
];

export const processSteps = [
  {
    title: "Clarify",
    label: "01",
    description:
      "Map objectives, users, risks, platform constraints, and the fastest useful version of the build.",
  },
  {
    title: "Architect",
    label: "02",
    description:
      "Translate the brief into a technical plan: data model, component system, integration map, and release path.",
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
  "React",
  "Next.js",
  "Node.js",
  "Astro",
  "OpenAI API",
  "AEM",
  "PostgreSQL",
  "Cloudflare",
  "Analytics",
  "CI/CD",
];

export const faqGroups = [
  {
    title: "General",
    id: "general",
    items: [
      {
        question: "What does Geekhoppers do?",
        answer:
          "We are a digital engineering studio that builds websites, custom applications, AI workflows, data dashboards, and Adobe Experience Manager implementations.",
      },
      {
        question: "Who do you usually work with?",
        answer:
          "We work with founders, marketing teams, product owners, and IT departments looking for specialized engineering support for digital platforms.",
      },
      {
        question: "Where are you located?",
        answer:
          "Our studio is in Noida, India. We work with clients globally using standard digital communication tools.",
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
          "Yes. We can handle the full lifecycle from UI/UX design to frontend, backend, integrations, and launch support.",
      },
      {
        question: "What is the difference between a website and a web application?",
        answer:
          "Websites are usually content-focused. Web applications involve richer user interactions, data processing, accounts, dashboards, workflows, and integrations.",
      },
      {
        question: "Can you work with our existing tech stack?",
        answer:
          "Usually, yes. We specialize in React, Next.js, Node.js, Astro, and modern data tooling, and we can adapt to most maintainable web environments.",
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
          "We provide implementation, component development, templates, integrations, Cloud Service support, DAM, Forms, and platform optimization.",
      },
      {
        question: "Do you help with AEM migrations?",
        answer:
          "Yes. We help teams migrate from on-premise or 6.5 versions to AEM as a Cloud Service and plan phased modernization paths.",
      },
      {
        question: "What is the difference between AEM Sites and Edge Delivery Services?",
        answer:
          "AEM Sites is the traditional CMS platform. Edge Delivery Services is a performance-focused delivery model for faster page loads and document-based authoring workflows.",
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
          "It starts with a discovery call to understand goals, risks, scope, and fit. If there is a match, we provide a clear proposal and phased plan.",
      },
      {
        question: "What do you need from us before starting?",
        answer:
          "A clear description of the goal, existing documentation or designs, known constraints, and any systems the build must integrate with.",
      },
      {
        question: "Will we get a dedicated team?",
        answer:
          "Yes. We assign specific engineers and a project lead so context stays intact throughout the engagement.",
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
          "Pricing depends on scope. We offer fixed-fee plans for defined builds and retainers or time-and-materials for ongoing work.",
      },
      {
        question: "How long does a typical project take?",
        answer:
          "A focused website can take a few weeks. Web apps, AI workflows, data systems, and AEM work usually need a phased plan over several months.",
      },
      {
        question: "Do you offer a free consultation?",
        answer:
          "Yes. We offer an initial discovery call at no cost to see whether we are the right fit for your project.",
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
          "Project ownership terms are defined in the agreement. Custom code and assets are typically transferred after final payment.",
      },
    ],
  },
];

export const posts = [
  {
    title: "Building Scalable Web Applications",
    description:
      "Core principles for designing web applications that can grow without collapsing under feature, team, or traffic pressure.",
    href: "/blog/building-scalable-web-applications/",
    category: "Architecture",
    date: "2026-06-20",
    readTime: "8 min read",
  },
  {
    title: "How AI Is Transforming Small Business Operations",
    description:
      "A practical look at where AI workflows create leverage for small teams without replacing the need for clear process design.",
    href: "/blog/#ai-operations",
    category: "AI",
    date: "2026-06-12",
    readTime: "6 min read",
  },
  {
    title: "Cybersecurity Essentials for Growing Businesses",
    description:
      "The security practices that matter before a product team grows into a more complex platform organization.",
    href: "/blog/#security-essentials",
    category: "Security",
    date: "2026-06-04",
    readTime: "7 min read",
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
