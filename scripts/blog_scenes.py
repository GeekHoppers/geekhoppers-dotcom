"""Illustrated technology scenes per blog image, consumed by scripts/generate-blog-art.py.

Keep every scene about the article's actual subject: the infrastructure, devices, and data
flow the post discusses. Alt text describes what the illustration shows.
"""

W, H = 1280, 720


# --- scene description helpers ---------------------------------------------------------

def n(icon, label="", scale=1.0, badges=(), **kw):
    """A node: icon name, caption, scale, badges [(kind, dx, dy[, text])], icon kwargs."""
    return {"icon": icon, "label": label, "scale": scale, "badges": list(badges), "kw": kw}


def row(*nodes, y=340, links="chain"):
    """Place nodes evenly left-to-right and connect neighbours."""
    count = len(nodes)
    span = {2: 560, 3: 820, 4: 960, 5: 1040}[count]
    xs = [W / 2 - span / 2 + i * span / (count - 1) for i in range(count)]
    grow = {2: 1.45, 3: 1.35, 4: 1.15, 5: 1.0}[count]
    for node, x in zip(nodes, xs):
        node.setdefault("x", x)
        node.setdefault("y", y)
        node["scale"] *= grow
    pairs = [(i, i + 1) for i in range(count - 1)] if links == "chain" else links
    return {"nodes": list(nodes), "links": pairs}


def hub(center, *satellites, both=False):
    """Centre node with satellites around it; links run satellite -> centre (or centre -> satellite)."""
    center.update(x=W / 2, y=372)
    if len(satellites) == 3:
        # one-to-many fan-out: centre on the left, three targets stacked on the right
        center.update(x=450, y=360)
        for node, y in zip(satellites, (140, 360, 575)):
            node.update(x=1000, y=y)
            node["scale"] *= 0.82
    spots = {
        3: None,
        2: [(300, 372), (980, 372)],
        4: [(290, 230), (990, 230), (290, 540), (990, 540)],
        5: [(270, 220), (1010, 220), (270, 540), (1010, 540), (640, 120)],
    }[len(satellites)]
    for node, (x, y) in zip(satellites, spots or ()):
        node.setdefault("x", x)
        node.setdefault("y", y)
    for node in (center, *satellites):
        node["scale"] *= 1.15
    nodes = [center, *satellites]
    links = [(0, i) if not both else (i, 0) for i in range(1, len(nodes))]
    return {"nodes": nodes, "links": links}


def scene(chip, alt, layout, extra_links=()):
    layout["links"] = [*layout["links"], *extra_links]
    return {"chip": chip, "alt": alt, **layout}


SCENES = {
    # --- Web development -------------------------------------------------------------
    ("accessibility-build-constraint", "cover.jpg"): scene(
        "Web Development · Accessibility",
        "Illustration of a person using a keyboard to navigate an accessible website on a laptop, with an accessibility check passed",
        row(n("a11y", "Every visitor", 0.95), n("keyboard", "Keyboard navigation", 1.0),
            n("laptop", "Accessible interface", 1.1, [("check", 86, -66)], screen_kind="focus")),
    ),
    ("accessibility-build-constraint", "keyboard.jpg"): scene(
        "Accessibility · Keyboard path",
        "Illustration of the Tab key moving focus through a web form, with a visible focus ring on the active field",
        row(n("keyboard", "Tab moves focus", 1.15), n("browser", "Visible focus ring", 1.25, [("check", 92, -70)], screen_kind="focus", url="shop.example.com")),
    ),
    ("api-contracts-for-frontends", "cover.jpg"): scene(
        "Web Development · API contracts",
        "Illustration of a frontend laptop and an API server exchanging data through a shared, signed API contract document",
        row(n("laptop", "Frontend app", 1.05, screen_kind="page"), n("doc", "Shared API contract", 1.0, seal=True),
            n("server", "API server", 1.0, [("check", 70, -90)]), links=[(0, 1), (2, 1)]),
    ),
    ("cache-as-architecture", "cover.jpg"): scene(
        "Web Development · Caching",
        "Illustration of a request travelling from a browser to a CDN edge cache that serves a hit, with the origin server and database behind it",
        row(n("laptop", "Visitor browser", 0.95), n("cloud", "CDN edge cache", 1.0, [("pill", 0, -88, "HIT")], tag="CDN"),
            n("server", "Origin server", 0.95), n("database", "Database", 0.9)),
    ),
    ("cache-as-architecture", "layers.jpg"): scene(
        "Caching · Purge on publish",
        "Illustration of a CMS publish purging the CDN edge cache by tag, then the CDN refilling from the origin server",
        row(n("docs", "Content published", 1.0), n("cloud", "CDN purge by tag", 1.0, [("pill-warn", 0, -88, "PURGE")], tag="CDN"),
            n("server", "Origin refills cache", 1.0, [("check", 70, -90)])),
    ),
    ("content-preview-environments", "cover.jpg"): scene(
        "Web Development · Preview environments",
        "Illustration of a content change creating a pull request, deploying a preview website, and a reviewer approving it",
        row(n("doc", "Content change", 0.95), n("gear", "Pull request build", 0.95),
            n("browser", "Preview link", 1.05, [("pill-warn", 0, -92, "PREVIEW")], screen_kind="preview", url="pr-142.preview.site"),
            n("user", "Reviewer approves", 0.85, [("check", 52, -70)])),
    ),
    ("dns-domain-ownership", "cover.jpg"): scene(
        "Web Development · DNS & domains",
        "Illustration of a registrar key securing a domain, DNS resolving it across the internet, and the hosting server answering",
        row(n("key", "Registrar lock", 1.0), n("globe", "DNS records", 1.05, [("check", 60, -64)]), n("server", "Hosting server", 1.0)),
    ),
    ("documentation-as-product", "cover.jpg"): scene(
        "Web Development · Internal docs",
        "Illustration of an internal documentation hub with runbooks, search, and the people who rely on it",
        hub(n("docs", "Internal docs", 1.2), n("user", "New hire", 0.8), n("users", "On-call team", 0.8),
            n("magnifier", "Searchable", 0.75), n("calendar", "Reviewed often", 0.75)),
    ),
    ("error-pages-trust", "cover.jpg"): scene(
        "Web Development · Error UX",
        "Illustration of a server error turned into a calm, friendly error page with a retry button so the visitor stays",
        row(n("server", "Server error", 1.0, [("warn", 66, -92)], leds=("#E07A5F", "#8DB073", "#E07A5F", "#8DB073")),
            n("browser", "Friendly error page", 1.2, screen_kind="error", url="example.com"),
            n("user", "Visitor stays", 0.9, [("check", 52, -70)])),
    ),
    ("feature-flags-discipline", "cover.jpg"): scene(
        "Web Development · Feature flags",
        "Illustration of a feature flag toggle rolling a feature out to a group of users, with an expiry date on the calendar",
        row(n("toggle", "Feature flag", 1.05), n("users", "10% rollout", 1.0), n("calendar", "Expiry date", 0.95, [("warn", 72, -70)])),
    ),
    ("frontend-observability", "cover.jpg"): scene(
        "Web Development · Observability",
        "Illustration of real users' browsers sending performance and error signals to a monitoring dashboard that triggers an alert",
        row(n("laptop", "Real users", 0.95), n("network", "Signals collected", 0.95), n("chart", "Monitoring dashboard", 1.0, bars=(0.4, 0.45, 0.95, 0.5), bad=False),
            n("bell", "Alert on spikes", 0.85)),
    ),
    ("i18n-url-strategy", "cover.jpg"): scene(
        "Web Development · Internationalisation",
        "Illustration of a globe serving localized versions of a website in English, German and French, each on its own URL",
        hub(n("globe", "One site, many locales", 1.2), n("bubble", "/en/", 0.8, tag="EN"), n("bubble", "/de/", 0.8, tag="DE"),
            n("browser", "Localized pages", 0.85, screen_kind="lang", url="example.com/de/")),
    ),
    ("image-delivery-pipeline", "cover.jpg"): scene(
        "Web Development · Image pipeline",
        "Illustration of a large original image passing through an automated pipeline that outputs small responsive renditions for phones and laptops",
        row(n("picture", "Original 2.4 MB", 1.0, [("pill-bad", 0, -80, "2.4 MB")]), n("gear", "Image pipeline", 0.95),
            n("pictures", "WebP renditions", 0.95, [("pill", 0, -96, "31 KB")]), n("phone", "Fast on mobile", 0.85)),
    ),
    ("lead-form-reliability", "cover.jpg"): scene(
        "Web Development · Lead forms",
        "Illustration of a website lead form submitting to an API server and landing safely in the CRM database",
        row(n("form", "Lead form", 1.0), n("server", "Form API", 1.0, [("check", 70, -90)]), n("database", "CRM", 1.0)),
    ),
    ("lead-form-reliability", "envelopes.jpg"): scene(
        "Lead forms · Fail paths",
        "Illustration of a failed form submission going to a retry queue and then being delivered, with a confirmation email to the visitor",
        row(n("form", "Submission fails", 0.95, [("cross", 70, -84)], error=True), n("refresh", "Retry queue", 0.9),
            n("database", "Delivered to CRM", 0.95, [("check", 64, -66)]), n("envelope", "Receipt email", 0.85)),
    ),
    ("marketing-site-not-spa", "cover.jpg"): scene(
        "Web Development · Static-first sites",
        "Illustration of pre-rendered HTML pages served from a global CDN to a fast-loading laptop and phone",
        row(n("docs", "Pre-rendered HTML", 1.0), n("globe", "Global CDN", 1.0), n("laptop", "Instant pages", 1.0, [("check", 86, -66)])),
    ),
    ("marketing-site-not-spa", "pages.jpg"): scene(
        "Static-first · Request path",
        "Illustration of a build server generating static pages that the CDN serves directly to a phone without a heavy JavaScript app",
        row(n("server", "Build once", 0.95), n("cloud", "CDN edge", 1.0, tag="CDN"), n("phone", "Fast on mobile", 1.0, [("pill", 0, -100, "3 KB JS")])),
    ),
    ("monorepo-site-repos", "cover.jpg"): scene(
        "Web Development · Repository strategy",
        "Illustration of a monorepo folder containing shared packages, owned by separate teams for the website, dashboard and design system",
        hub(n("folder", "Monorepo", 1.2), n("users", "Web team", 0.75), n("users", "Product team", 0.75), n("blocks", "Shared UI package", 0.75)),
    ),
    ("performance-budget", "cover.jpg"): scene(
        "Web Development · Performance budgets",
        "Illustration of a stopwatch and speed gauge measuring page load against a performance budget before a release",
        row(n("stopwatch", "Load time", 1.0), n("gauge", "Performance budget", 1.05, value=0.78, tag="2.1s"),
            n("laptop", "Fast release", 1.0, [("check", 86, -66)])),
    ),
    ("performance-budget", "measure.jpg"): scene(
        "Performance · Measure every release",
        "Illustration of a release chart crossing the budget line, a CI gate blocking the regression, and a fixed release passing",
        row(n("chart", "Release over budget", 1.05, bars=(0.5, 0.55, 0.9), threshold=0.7, bad=True), n("gate", "CI gate blocks", 1.0),
            n("chart", "Fixed release", 1.05, [("check", 82, -66)], bars=(0.5, 0.55, 0.5), threshold=0.7)),
    ),
    ("post-launch-ownership", "cover.jpg"): scene(
        "Web Development · Post-launch ownership",
        "Illustration of a maintenance calendar connected to updates, security reviews and on-call alerts after a website launch",
        hub(n("calendar", "Maintenance calendar", 1.15), n("gear", "Monthly updates", 0.7), n("shield", "Security reviews", 0.7),
            n("bell", "On-call alerts", 0.7), n("user", "Named owner", 0.7)),
    ),
    ("post-launch-ownership", "calendar.jpg"): scene(
        "Ownership · Maintenance calendar",
        "Illustration of recurring maintenance tasks on a calendar, each assigned to an owner and checked off",
        row(n("calendar", "Recurring tasks", 1.1, mark=(1, 2)), n("user", "Clear owner", 0.95), n("doc", "Checklist done", 1.0, [("check", 50, -70)])),
    ),
    ("redirect-migration-map", "cover.jpg"): scene(
        "Web Development · Migrations",
        "Illustration of old URLs being sent through a 301 redirect signpost to the matching pages on the new website",
        row(n("browser", "Old URL", 1.0, [("cross", 86, -66)], screen_kind="error", url="old.example.com"), n("signpost", "301 redirect map", 1.0),
            n("browser", "New page", 1.0, [("check", 86, -66)], screen_kind="page", url="example.com/new")),
    ),
    ("staging-matches-production", "cover.jpg"): scene(
        "Web Development · Environment parity",
        "Illustration of a staging server and a production server running the same build artifact so they behave identically",
        row(n("server", "Staging", 1.0), n("equals", "Same build & config", 0.95), n("server", "Production", 1.0, [("check", 70, -90)]), links=[]),
    ),
    ("technical-seo-systems", "cover.jpg"): scene(
        "Web Development · Technical SEO",
        "Illustration of a search engine crawler reading a site map and indexing clean, canonical web pages",
        row(n("magnifier", "Search crawler", 1.0), n("network", "Site structure", 1.0), n("browser", "Indexed page", 1.05, [("check", 86, -66)], url="example.com/pricing/")),
    ),
    ("technical-seo-systems", "orient.jpg"): scene(
        "Technical SEO · Index hygiene",
        "Illustration of a sitemap, crawler and canonical pages feeding a growing index coverage chart",
        row(n("doc", "XML sitemap", 0.95), n("magnifier", "Crawl & canonical", 0.95), n("chart", "Index coverage", 1.0, bars=(0.45, 0.55, 0.65, 0.85))),
    ),
    ("webhook-reliability", "cover.jpg"): scene(
        "Web Development · Webhooks",
        "Illustration of a payment provider server sending a webhook event to your API, which queues it and retries failed deliveries",
        row(n("server", "Payment provider", 0.95), n("envelope", "Webhook event", 0.85, [("pill-warn", 0, -70, "RETRY")]),
            n("server", "Your API", 0.95, [("check", 70, -90)]), n("queue", "Work queue", 0.95)),
    ),
    # --- Adobe Experience Manager ------------------------------------------------------
    ("aem-dam-reuse-contract", "cover.jpg"): scene(
        "Adobe Experience Manager · DAM",
        "Illustration of a central AEM Assets library reusing approved images across the website, mobile app, email and print",
        hub(n("pictures", "AEM Assets (DAM)", 1.15), n("laptop", "Website", 0.75), n("phone", "Mobile app", 0.75),
            n("envelope", "Email", 0.75), n("doc", "Print", 0.75)),
    ),
    ("edge-delivery-content-contract", "cover.jpg"): scene(
        "Adobe Experience Manager · Edge Delivery",
        "Illustration of authors writing in documents that publish through AEM Edge Delivery Services to a global edge network and a fast website",
        row(n("docs", "Author in Docs", 0.95), n("cloud", "Edge Delivery", 1.0, tag="AEM"), n("globe", "Edge network", 0.95),
            n("laptop", "Fast website", 0.95, [("check", 86, -66)])),
    ),
    ("edge-delivery-content-contract", "coexistence-art.jpg"): scene(
        "Edge Delivery · Coexistence",
        "Illustration of one domain routing some pages to AEM Edge Delivery Services and others to classic AEM Sites servers",
        row(n("cloud", "Edge Delivery pages", 1.0, tag="EDS"), n("signpost", "One domain routes", 1.0, code="/blog"),
            n("server", "Classic AEM Sites", 1.0), links=[(1, 0), (1, 2)]),
    ),
    # --- AI & ML --------------------------------------------------------------------------
    ("ai-workflow-evaluation", "cover.jpg"): scene(
        "AI & ML · Evaluation",
        "Illustration of requests flowing into an AI model whose answers are scored on a quality gauge before shipping, with a human reviewing the rest",
        row(n("docs", "Requests", 0.95), n("chip", "AI model", 0.95), n("gauge", "Quality score", 1.0, value=0.87, tag="87%"),
            n("user", "Human review", 0.85)),
    ),
    ("ai-workflow-evaluation", "stations.jpg"): scene(
        "AI workflows · Grade gate",
        "Illustration of an AI workflow: intake documents, a knowledge database for context, the AI model, and a grading gate",
        row(n("doc", "Intake", 0.9), n("database", "Context", 0.9), n("chip", "AI model", 0.9), n("gate", "Grade gate", 0.95, [("check", 70, -70)], closed=False)),
    ),
    # --- Security --------------------------------------------------------------------------
    ("auth-boundary-marketing-app", "cover.jpg"): scene(
        "Security · Trust boundaries",
        "Illustration of a public marketing website separated by a security shield from the logged-in application server and its session cookie",
        row(n("browser", "Public marketing site", 1.0, url="example.com"), n("shield", "Trust boundary", 1.0, inner="lock"),
            n("server", "Logged-in app", 1.0, [("lock", 70, -90)]), n("cookie", "Session cookie", 0.75)),
    ),
    ("cookie-consent-product", "cover.jpg"): scene(
        "Security · Consent",
        "Illustration of a cookie consent banner on a website, the visitor's privacy choice, and analytics cookies only after opt-in",
        row(n("browser", "Consent banner", 1.05, screen_kind="banner", url="example.com"), n("toggle", "Visitor's choice", 0.95),
            n("cookie", "Analytics cookies", 1.05, [("lock", 58, -62)]), n("shield", "Privacy respected", 0.85)),
    ),
    ("logging-without-pii", "cover.jpg"): scene(
        "Security · Logging",
        "Illustration of an application server writing logs that pass through a redaction shield, so stored logs contain no personal data",
        row(n("server", "Application", 1.0), n("shield", "Redact personal data", 1.0, inner="user"), n("doc", "Safe logs", 1.0, lock_it=True)),
    ),
    ("rate-limits-public-apis", "cover.jpg"): scene(
        "Security · Rate limiting",
        "Illustration of heavy traffic from many users stopped at a rate-limit gate returning 429, protecting the API server",
        row(n("users", "Burst of requests", 1.0), n("gate", "Rate limit", 1.0, [("pill-bad", 0, -82, "429")]), n("server", "Protected API", 1.0, [("check", 70, -90)])),
    ),
    # --- Data & analytics ------------------------------------------------------------------
    ("dashboard-decision-first", "cover.jpg"): scene(
        "Data & Analytics · Dashboards",
        "Illustration of a warehouse database feeding a dashboard metric with a threshold, owned by a person who acts on it",
        row(n("database", "Data warehouse", 0.95), n("chart", "Metric with threshold", 1.1, bars=(0.5, 0.6, 0.68, 0.8), threshold=0.55),
            n("user", "Owner takes action", 0.9, [("check", 52, -70)])),
    ),
    ("dashboard-decision-first", "signals.jpg"): scene(
        "Dashboards · Signal vs decoration",
        "Illustration comparing a vanity chart with no owner against a decision metric with a threshold and an owner",
        row(n("chart", "Vanity metric", 1.1, [("cross", 82, -66)], bars=(0.4, 0.55, 0.7, 0.9)),
            n("chart", "Decision metric", 1.1, [("check", 82, -66)], bars=(0.55, 0.65, 0.6, 0.8), threshold=0.5), links=[]),
    ),
    # --- Design systems ----------------------------------------------------------------------
    ("component-library-sprawl", "cover.jpg"): scene(
        "Design Systems · Components",
        "Illustration of one shared component library feeding consistent buttons and blocks into the website, web app and mobile app",
        hub(n("blocks", "Component library", 1.25), n("browser", "Website", 0.75), n("laptop", "Web app", 0.75), n("phone", "Mobile app", 0.8)),
    ),
    ("design-tokens-contract", "cover.jpg"): scene(
        "Design Systems · Design tokens",
        "Illustration of brand color swatches as design tokens exported to the website, iOS and Android apps",
        hub(n("swatches", "Design tokens", 1.15), n("browser", "Web (CSS)", 0.75), n("phone", "iOS", 0.75), n("phone", "Android", 0.75)),
    ),
}



# --- Page illustrations (written to public/assets/images/scenes/<name>.jpg) ---------------
PAGE_SCENES = {
    "inspiration-saas-analytics-dashboard": scene(
        "SaaS · Analytics dashboard",
        "Illustration of product data flowing from a database into a SaaS analytics dashboard used by a product team",
        row(n("database", "Product events", 0.95), n("chart", "Analytics dashboard", 1.1, bars=(0.45, 0.6, 0.55, 0.85)),
            n("users", "Product team decides", 0.95)),
    ),
    "inspiration-e-commerce-platform": scene(
        "E-Commerce · Storefront",
        "Illustration of shoppers on phone and laptop buying from an online store backed by a commerce server and secure payments",
        row(n("phone", "Mobile shoppers", 0.95), n("browser", "Online storefront", 1.05, screen_kind="page", url="shop.example.com"),
            n("server", "Commerce platform", 0.95), n("shield", "Secure payments", 0.85, inner="lock")),
    ),
    "inspiration-ai-workflow-console": scene(
        "AI · Workflow console",
        "Illustration of support tickets processed by an AI model with a knowledge base, reviewed by a person before replies go out",
        row(n("docs", "Incoming tickets", 0.95), n("database", "Knowledge base", 0.9), n("chip", "AI assistant", 0.95),
            n("user", "Human approves", 0.85, [("check", 52, -70)])),
    ),
    "inspiration-enterprise-website-system": scene(
        "Corporate · Website system",
        "Illustration of a CMS feeding an enterprise website delivered globally through a CDN to visitors on every device",
        row(n("docs", "CMS content", 0.95), n("server", "Website platform", 0.95), n("globe", "Global CDN", 0.95),
            n("laptop", "Every visitor", 0.95)),
    ),
    "inspiration-startup-mvp-launchpad": scene(
        "Startup · MVP launch",
        "Illustration of a startup MVP going from idea to a cloud-hosted web app with its first users and analytics",
        row(n("doc", "Idea & scope", 0.95), n("cloud", "Cloud app", 1.0, tag="MVP"), n("phone", "First users", 0.95),
            n("chart", "Learn & iterate", 0.95, bars=(0.3, 0.45, 0.6, 0.8))),
    ),
    "inspiration-healthcare-portal": scene(
        "Healthcare · Patient portal",
        "Illustration of patients signing in to a secure healthcare portal protected by encryption and access controls",
        row(n("user", "Patients", 0.9), n("browser", "Secure patient portal", 1.05, screen_kind="form", url="portal.clinic.com"),
            n("shield", "Privacy & access control", 0.95, inner="lock"), n("database", "Encrypted records", 0.9, [("lock", 64, -66)])),
    ),
    "inspiration-aem-content-operations": scene(
        "AEM · Content operations",
        "Illustration of content authors publishing through Adobe Experience Manager to websites, apps and campaigns",
        hub(n("cloud", "Adobe Experience Manager", 1.15, tag="AEM"), n("users", "Content authors", 0.75), n("laptop", "Websites", 0.75),
            n("phone", "Apps", 0.75), n("pictures", "Campaign assets", 0.75)),
    ),
    "inspiration-portfolio-personal-brand": scene(
        "Portfolio · Personal brand",
        "Illustration of a personal portfolio website showcasing work, found through search and shared to clients",
        row(n("pictures", "Selected work", 1.0), n("browser", "Portfolio site", 1.05, screen_kind="page", url="yourname.com"),
            n("magnifier", "Found in search", 0.9), n("envelope", "Client inquiries", 0.85)),
    ),
    "careers-team": scene(
        "Careers · Engineering team",
        "Illustration of a small engineering team building real client systems: web apps, cloud servers and AI workflows",
        hub(n("users", "Small senior-led team", 1.15), n("laptop", "Web apps", 0.75), n("server", "Cloud platforms", 0.7),
            n("chip", "AI workflows", 0.7), n("cloud", "AEM programs", 0.75, tag="AEM")),
    ),
}

PAGE_SCENES.update({
    "services-map": scene(
        "Services · Two lanes",
        "Illustration of Geek Hoppers' two service lanes: digital engineering for websites, apps, AI and data, and enterprise Adobe Experience Manager",
        hub(n("users", "Your team's goal", 1.1), n("laptop", "Websites & web apps", 0.75), n("chip", "AI workflows", 0.7),
            n("chart", "Data dashboards", 0.7), n("cloud", "Enterprise AEM", 0.75, tag="AEM")),
    ),
    "aem-authoring": scene(
        "AEM · Shared model",
        "Illustration of content authors, developers and release teams working from one Adobe Experience Manager component model",
        row(n("users", "Content authors", 0.95), n("blocks", "Shared component model", 1.0), n("cloud", "AEM release", 1.0, tag="AEM"),
            n("laptop", "Consistent pages", 0.95, [("check", 86, -66)])),
    ),
})
