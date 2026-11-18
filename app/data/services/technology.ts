import type { Service } from '../../types/content'

/**
 * G. eCommerce Technology (`/services/technology/`)
 * Voice: calm expert operator. AI framing is honest: AI assists, experts decide.
 * Development capability must be confirmed before launch (see `businessInputs`).
 */
export const technologyServices: Service[] = [
  {
    slug: 'shopify-development',
    category: 'technology',
    approval: 'approved',
    title: 'Shopify Development',
    navLabel: 'Shopify Development',
    icon: 'store',
    short: 'Fast, conversion-focused Shopify stores, custom sections and migrations built to last.',
    intro: 'Turn your Shopify store into a channel that converts and is easy to run. We customize themes, build custom sections, connect the apps you rely on and migrate stores without losing your search history. Every build is planned alongside your marketplace strategy, so your store, Amazon and Walmart tell one consistent brand story.',
    h1: 'Shopify development for growing ecommerce brands',
    problem: {
      heading: 'Your store should sell, not slow your team down',
      points: [
        'Years of apps and theme edits leave many stores slow, fragile and hard to update without a developer.',
        'Generic themes make it hard to show what makes your product different, so marketplace shoppers who visit your site see a weaker version of your brand.',
        'Migrations and redesigns can lose search rankings, customer data or tracking when redirects and data mapping are rushed.'
      ]
    },
    solution: {
      heading: 'A store built around your products and your customers',
      text: 'We start with an audit of your theme, apps, speed and conversion path. Then we plan the work in clear phases: theme customization, custom sections your team can edit, app clean-up and integrations, and conversion improvements based on your own data. For migrations, we map products, customers, orders and redirects before anything moves, and test thoroughly before launch.'
    },
    included: [
      { title: 'Store and theme audit', text: 'A review of speed, theme code, apps, tracking and the path from landing page to checkout.' },
      { title: 'Theme customization', text: 'Online Store 2.0 theme work that matches your brand and stays updatable.' },
      { title: 'Custom sections and blocks', text: 'Reusable, editable sections so your team can build pages without code.' },
      { title: 'Conversion improvements', text: 'Product page, collection and cart improvements prioritized from your analytics and customer feedback.' },
      { title: 'App integrations and clean-up', text: 'Connect the apps you need and remove the ones that slow the store down.' },
      { title: 'Performance optimization', text: 'Image, script and theme improvements aimed at faster load times and stronger Core Web Vitals.' },
      { title: 'Platform migrations', text: 'Moves from WooCommerce, Magento or other platforms with product, customer and redirect mapping.' },
      { title: 'Ongoing support', text: 'Optional monthly development time for updates, fixes and new features.' }
    ],
    process: [
      { title: 'Audit', text: 'We review your store, apps, analytics and goals, and agree on what success looks like for the project.' },
      { title: 'Plan and design', text: 'We define scope, page structure and designs, and share a timeline with clear milestones.' },
      { title: 'Build and test', text: 'We develop in a preview theme, test across devices and browsers, and check tracking before launch.' },
      { title: 'Launch and improve', text: 'We publish, monitor for issues, hand over documentation and plan the next round of improvements.' }
    ],
    deliverables: [
      'Store audit with prioritized recommendations',
      'Project scope, timeline and page designs',
      'Customized theme with editable custom sections',
      'App integration and clean-up report',
      'Redirect map and data migration plan, for migrations',
      'Pre-launch QA checklist and launch support',
      'Handover documentation and editor training'
    ],
    benefits: [
      { title: 'A store your team can run', text: 'Editable sections and documentation reduce your reliance on a developer for everyday changes.' },
      { title: 'A faster, cleaner storefront', text: 'Fewer unnecessary apps and lighter code help pages load quickly on mobile.' },
      { title: 'One brand across every channel', text: 'Store content is planned with your marketplace listings and creative, so the story stays consistent.' },
      { title: 'Safer migrations', text: 'Data mapping, redirects and testing protect your rankings and customer records.' }
    ],
    expertise: [
      'Shopify Online Store 2.0',
      'Liquid and theme development',
      'Custom sections and metafields',
      'Shopify apps and integrations',
      'Core Web Vitals',
      'Conversion rate optimization',
      'Platform migrations',
      'GA4 and pixel tracking'
    ],
    platforms: ['Shopify', 'Shopify Plus', 'Google Analytics 4', 'Shopify App Store'],
    audience: [
      'DTC brands that also sell on Amazon, Walmart or TikTok Shop',
      'Marketplace-first brands building their own store',
      'Brands migrating to Shopify from another platform'
    ],
    faqs: [
      { q: 'Do you build custom themes from scratch?', a: 'We usually customize a well-supported theme and add custom sections, because it is faster to build and easier to maintain. Fully custom themes are possible when the project needs one, and we scope them separately.' },
      { q: 'Can you migrate our store to Shopify?', a: 'Yes. We map products, customers, orders and URLs, set up redirects and test before launch. We agree on exactly which data moves during scoping.' },
      { q: 'Will we be able to edit the store ourselves?', a: 'Yes. We build editable sections and blocks, and we hand over documentation and a short training session for your team.' },
      { q: 'Do you work with Shopify Plus?', a: 'Yes, we work on both Shopify and Shopify Plus stores. Plus-specific features, such as checkout extensibility, are scoped based on your plan and needs.' },
      { q: 'How is a project priced?', a: 'Projects are scoped and quoted after an audit, based on the pages, features and integrations involved. Ongoing development can be set up as monthly support.' },
      { q: 'Can you connect Shopify to our marketplaces?', a: 'Yes. We connect Shopify with Amazon, Walmart, TikTok Shop and your 3PL through apps or custom integrations, covered by our integrations and automation service.' }
    ],
    related: [
      'technology/integrations-automation',
      'technology/woocommerce-development',
      'creative/product-photography',
      'marketplace-expansion/multichannel-strategy',
      'operations/reporting-bi'
    ],
    cta: 'Start a Shopify Project',
    seo: {
      title: 'Shopify Development Agency | Hive Ecommerce',
      description: 'Shopify development for growing brands: theme customization, custom sections, app integrations, speed work and safe migrations. Start your Shopify project.'
    },
    businessInputs: [
      'Confirm in-house Shopify development capability (team size, skills) before approving this page.',
      'Confirm whether Hive holds Shopify Partner status before mentioning it anywhere.',
      'Confirm whether Shopify Plus and checkout extensibility work are offered.',
      'Confirm which source platforms Hive supports for migrations.',
      'Confirm pricing model for projects and monthly support retainers.'
    ]
  },
  {
    slug: 'woocommerce-development',
    category: 'technology',
    approval: 'approved',
    title: 'WooCommerce Development',
    navLabel: 'WooCommerce Development',
    icon: 'code',
    short: 'Custom WooCommerce builds, speed improvements and integrations on a stable foundation.',
    intro: 'Get a WooCommerce store that is fast, secure and built for how you sell. We build and improve WooCommerce stores, clean up plugin overload, tune performance and connect your store to marketplaces, ERPs and 3PLs. You keep the flexibility of WordPress, with a foundation your team can maintain.',
    h1: 'WooCommerce development for brands that need flexibility',
    problem: {
      heading: 'Flexibility can turn into fragility',
      points: [
        'Plugin conflicts, outdated extensions and heavy themes slow stores down and make every update feel risky.',
        'Custom requirements, such as complex pricing, subscriptions or B2B rules, often end up as patches instead of a clean build.',
        'Inventory and orders drift out of sync when WooCommerce is not properly connected to marketplaces and fulfillment partners.'
      ]
    },
    solution: {
      heading: 'A clean, documented WooCommerce build',
      text: 'We audit your hosting, theme, plugins and custom code, then rebuild or improve the store in planned phases. Custom features are built properly instead of stacked as plugins. We tune performance, set up a safe staging and update process, and connect WooCommerce to the systems you rely on. Everything is documented so your team, or any future developer, can maintain it.'
    },
    included: [
      { title: 'Store and code audit', text: 'A review of hosting, theme, plugins, custom code, security and speed.' },
      { title: 'Custom WooCommerce builds', text: 'New stores and custom themes built for your catalog and buying journey.' },
      { title: 'Custom features', text: 'Product configurators, pricing rules, B2B features and checkout changes built cleanly.' },
      { title: 'Plugin clean-up', text: 'Remove conflicts and duplicate plugins, and replace fragile ones with maintained alternatives or custom code.' },
      { title: 'Performance tuning', text: 'Caching, database, image and script work aimed at faster pages and a lighter admin.' },
      { title: 'Staging and update process', text: 'A staging environment and update routine so changes are tested before they go live.' },
      { title: 'Marketplace and system integrations', text: 'Connections to Amazon, Walmart, ERPs and 3PLs for orders, stock and product data.' }
    ],
    process: [
      { title: 'Audit', text: 'We review your store, hosting and code, and agree on goals, risks and priorities with you.' },
      { title: 'Plan', text: 'We define the scope, technical approach and milestones, including how live orders are protected during the work.' },
      { title: 'Build and test', text: 'We develop on staging, test checkout, payments and integrations, and review performance before release.' },
      { title: 'Launch and support', text: 'We release in a planned window, monitor closely, document the build and offer ongoing support.' }
    ],
    deliverables: [
      'Technical audit with prioritized fixes',
      'Project scope, architecture notes and timeline',
      'Custom theme or feature development',
      'Staging environment and update process',
      'Performance and plugin clean-up report',
      'Technical documentation and handover session'
    ],
    benefits: [
      { title: 'A store you can update with confidence', text: 'Staging and a tested update process reduce the risk of breaking checkout.' },
      { title: 'Features built for your business', text: 'Custom requirements are handled properly, not with a chain of plugins.' },
      { title: 'Faster pages, lighter admin', text: 'Performance work helps both shoppers and the team running the store.' },
      { title: 'Connected operations', text: 'Orders, stock and product data stay in sync with your other channels.' }
    ],
    expertise: [
      'WooCommerce and WordPress',
      'PHP and custom plugin development',
      'WooCommerce REST API',
      'Performance and caching',
      'Payment gateway setup',
      'B2B and subscription features',
      'Staging and deployment workflows'
    ],
    platforms: ['WooCommerce', 'WordPress', 'Managed WordPress hosting', 'Payment gateways such as Stripe and PayPal'],
    audience: [
      'Brands already running WooCommerce that need a more stable store',
      'Businesses with custom catalog, pricing or B2B requirements',
      'Multichannel brands connecting WooCommerce to marketplaces'
    ],
    faqs: [
      { q: 'Should we stay on WooCommerce or move to Shopify?', a: 'It depends on your requirements, team and budget. We review both options honestly during the audit and recommend the platform that fits, even if that means staying where you are.' },
      { q: 'Can you fix our existing store instead of rebuilding it?', a: 'Often, yes. Many stores improve a lot with plugin clean-up, performance work and targeted fixes. We recommend a rebuild only when the foundation makes fixes unreliable.' },
      { q: 'Do you provide hosting?', a: 'We advise on hosting and can help you migrate to a suitable managed host. The hosting account stays in your name.' },
      { q: 'How do you protect live orders during development?', a: 'All work happens on staging first. Releases are planned for quieter periods, with backups taken beforehand and a rollback plan ready.' },
      { q: 'Do you offer ongoing maintenance?', a: 'Yes. Monthly support can cover updates, security monitoring, fixes and small improvements.' }
    ],
    related: [
      'technology/integrations-automation',
      'technology/shopify-development',
      'marketplace-expansion/multichannel-strategy',
      'operations/reporting-bi'
    ],
    cta: 'Start a WooCommerce Project',
    seo: {
      title: 'WooCommerce Development Services | Hive Ecommerce',
      description: 'WooCommerce development for brands that need flexibility: custom builds, plugin clean-up, speed work and marketplace integrations. Get a free store audit.'
    },
    businessInputs: [
      'Confirm in-house WooCommerce and PHP development capability before approving this page.',
      'Confirm whether Hive offers ongoing maintenance retainers and what they include.',
      'Confirm preferred or partner hosting providers, if any, and whether any referral arrangements exist.',
      'Confirm whether B2B and subscription builds are in scope.'
    ]
  },
  {
    slug: 'integrations-automation',
    category: 'technology',
    approval: 'approved',
    title: 'Integrations & Automation',
    navLabel: 'Integrations & Automation',
    icon: 'plug',
    short: 'Connect marketplaces, store, ERP and 3PL so orders, stock and data stay in sync.',
    intro: 'Stop copying data between systems by hand. We connect your marketplaces, store, ERP, 3PL and reporting tools so orders, inventory and product data move automatically and reliably. Repetitive tasks become monitored workflows, and your team gets time back for work that needs judgment.',
    h1: 'Ecommerce integrations and automation that keep your systems in sync',
    problem: {
      heading: 'Manual work between systems creates errors and delays',
      points: [
        'Stock counts drift between channels, which leads to overselling on one marketplace and missed sales on another.',
        'Orders, tracking numbers and product updates are copied by hand, which is slow and easy to get wrong.',
        'Connector apps get installed one at a time, with no clear owner, no monitoring and no record of how data actually flows.'
      ]
    },
    solution: {
      heading: 'A mapped, monitored flow of data across your stack',
      text: 'We map how orders, inventory, products and financial data move through your business today, then design the target flow. Where a reliable app or middleware exists, we configure it properly. Where it does not, we build custom API integrations. Every integration has error alerts, logging and documentation, so problems are caught early and your team knows how the system works.'
    },
    included: [
      { title: 'Systems and data flow mapping', text: 'A clear diagram of every system, the data it owns and how information moves between them.' },
      { title: 'Marketplace to store connections', text: 'Order, inventory and listing sync between Amazon, Walmart, TikTok Shop and your store.' },
      { title: 'ERP and 3PL integrations', text: 'Connections for purchase orders, stock levels, fulfillment and tracking updates.' },
      { title: 'Custom API development', text: 'Integrations built against marketplace and platform APIs when off-the-shelf tools fall short.' },
      { title: 'Workflow automation', text: 'Automated alerts, reports and routine tasks using workflow tools or custom scripts.' },
      { title: 'Product data feeds', text: 'Structured product feeds for marketplaces, shopping channels and catalog tools.' },
      { title: 'Monitoring and error alerts', text: 'Logging and notifications so failed syncs are found and fixed quickly.' },
      { title: 'Documentation and handover', text: 'Written documentation of every integration, owner and recovery step.' }
    ],
    process: [
      { title: 'Map', text: 'We document your systems, data flows, manual tasks and pain points, and agree on priorities.' },
      { title: 'Design', text: 'We choose the right approach for each connection, whether app, middleware or custom build, and define data rules.' },
      { title: 'Build and test', text: 'We build integrations in test environments where available and validate them with real scenarios before going live.' },
      { title: 'Monitor and maintain', text: 'We launch with monitoring and alerts, fix issues as they arise and update integrations when platforms change.' }
    ],
    deliverables: [
      'Systems map and data flow diagram',
      'Integration and automation roadmap with priorities',
      'Configured or custom-built integrations',
      'Automated workflows for agreed tasks',
      'Monitoring, logging and alert setup',
      'Technical documentation and runbook'
    ],
    benefits: [
      { title: 'Accurate stock across channels', text: 'Synced inventory reduces overselling and missed sales.' },
      { title: 'Less manual work', text: 'Routine data entry and reporting tasks run on their own, with your team reviewing exceptions.' },
      { title: 'Problems caught early', text: 'Alerts flag failed syncs before customers or marketplaces notice.' },
      { title: 'A stack you understand', text: 'Documentation shows how data moves, so changes and new hires are easier.' }
    ],
    expertise: [
      'Amazon Selling Partner API',
      'Walmart Marketplace API',
      'Shopify and WooCommerce APIs',
      'ERP and 3PL integrations',
      'Middleware and iPaaS tools',
      'Workflow automation',
      'Product data feeds',
      'Webhooks and monitoring'
    ],
    platforms: ['Amazon', 'Walmart', 'Shopify', 'WooCommerce', 'TikTok Shop', 'ERP and 3PL systems', 'Workflow automation tools'],
    audience: [
      'Multichannel brands managing stock across several marketplaces',
      'Growing brands moving from spreadsheets to connected systems',
      'Operations leads who want fewer manual tasks and fewer sync errors'
    ],
    faqs: [
      { q: 'Do you use apps or build custom integrations?', a: 'Both. If a reliable app or middleware fits your needs, we configure it properly, because it is usually faster and cheaper to maintain. We build custom integrations when your requirements go beyond what tools can do.' },
      { q: 'Which ERPs and 3PLs can you connect?', a: 'Most systems with a documented API or file-based import can be connected. We confirm the specific systems, access and data rules during mapping before committing to a scope.' },
      { q: 'What happens when an integration fails?', a: 'Every integration we deliver includes logging and alerts. When something fails, the right person is notified with enough detail to fix it, and the runbook explains recovery steps.' },
      { q: 'Who owns the code and accounts?', a: 'You do. Custom code, API credentials and automation accounts are set up so ownership stays with your business.' },
      { q: 'Do you maintain integrations after launch?', a: 'Yes, if you want us to. Marketplace APIs change over time, and ongoing support keeps your integrations working as they do.' }
    ],
    related: [
      'operations/reporting-bi',
      'operations/inventory-management',
      'marketplace-expansion/multichannel-strategy',
      'technology/shopify-development',
      'technology/ai-commerce'
    ],
    cta: 'Automate Your Operations',
    seo: {
      title: 'Ecommerce Integrations & Automation | Hive Ecommerce',
      description: 'Connect Amazon, Walmart, Shopify, ERP and 3PL so orders, stock and product data stay in sync, with monitoring and documentation. Automate your operations.'
    },
    businessInputs: [
      'Confirm in-house API and integration development capability before approving this page.',
      'Confirm which middleware, iPaaS or automation tools the team uses (for example Make, Zapier, Celigo).',
      'Confirm ERPs and 3PLs the team has integrated before; only name them publicly once confirmed.',
      'Confirm whether Hive is a registered Amazon SP-API developer, or whether integrations run on client-owned app credentials.'
    ]
  },
  {
    slug: 'ai-commerce',
    category: 'technology',
    approval: 'approved',
    title: 'AI Commerce Solutions',
    navLabel: 'AI Commerce',
    icon: 'spark',
    short: 'AI-assisted content, insight mining and product data ready for AI shopping assistants.',
    intro: 'Use AI where it saves time, and keep experts in charge of every decision. We set up AI-assisted workflows for content and catalog work, mine your reviews and questions for product insight, and structure your product data so AI shopping assistants and agentic checkout can understand what you sell. AI assists. Our specialists review, edit and decide.',
    h1: 'AI commerce solutions with expert review at every step',
    problem: {
      heading: 'AI is changing how products are found and bought',
      points: [
        'Shoppers increasingly ask AI assistants for recommendations. If your product data is incomplete or inconsistent, assistants have less to work with when matching your products to a request.',
        'Teams experiment with AI tools for copy and analysis, but without review and brand rules the output can be generic, inaccurate or out of policy.',
        'Thousands of reviews and customer questions hold useful product insight, yet few teams have time to read them systematically.'
      ]
    },
    solution: {
      heading: 'Practical AI workflows, reviewed by experts',
      text: 'We start with an audit of your catalog data, content process and customer feedback. Then we build focused workflows: AI-assisted drafting for listings and catalog content with human editing and policy checks, review and question analysis that turns feedback into clear themes, and structured product data and feeds prepared for AI shopping assistants and emerging agentic checkout options. Every output is checked by a specialist before it reaches a customer.'
    },
    included: [
      { title: 'AI readiness audit', text: 'A review of your product data, content workflows and feedback sources, with practical priorities.' },
      { title: 'AI-assisted content operations', text: 'Drafting workflows for listings, descriptions and catalog updates, with brand rules, human editing and policy review.' },
      { title: 'Review and insight mining', text: 'Customer reviews, questions and returns grouped into themes, with recommended product, listing and creative actions.' },
      { title: 'Structured product data', text: 'Complete, consistent attributes, specifications and identifiers across your catalog.' },
      { title: 'Feeds for AI shopping surfaces', text: 'Product feeds and structured data prepared for AI shopping assistants and agentic checkout programs as they become available.' },
      { title: 'Brand and policy guardrails', text: 'Written rules for tone, claims and marketplace policy that every AI-assisted output must pass.' },
      { title: 'Team enablement', text: 'Documented workflows and training so your team can use the tools responsibly.' }
    ],
    process: [
      { title: 'Assess', text: 'We review your catalog data, content process and feedback sources, and identify where AI can help and where it should not be used.' },
      { title: 'Design', text: 'We design workflows, guardrails and review steps, and agree on which outputs need expert approval.' },
      { title: 'Pilot', text: 'We run the workflows on a focused set of products, compare results with your current process and refine.' },
      { title: 'Scale and govern', text: 'We roll out what works, document it, and review outputs and data quality on an ongoing schedule.' }
    ],
    deliverables: [
      'AI readiness audit with prioritized opportunities',
      'Product data gap report and attribute completion plan',
      'AI-assisted content workflow with brand and policy guardrails',
      'Review and question insight report with recommended actions',
      'Structured product feed prepared for AI shopping surfaces',
      'Workflow documentation and team training'
    ],
    benefits: [
      { title: 'Ready for AI-led discovery', text: 'Complete, structured product data gives AI shopping assistants clearer information about your products.' },
      { title: 'Faster content, same standards', text: 'AI handles first drafts and repetitive work; specialists keep quality, accuracy and compliance in check.' },
      { title: 'Customer insight at scale', text: 'Themes from reviews and questions point to specific fixes for products, listings and creative.' },
      { title: 'Responsible use by design', text: 'Clear guardrails and human review reduce the risk of inaccurate or off-policy content.' }
    ],
    expertise: [
      'Large language model workflows',
      'Prompt and guardrail design',
      'Product data and attributes',
      'Structured data and product feeds',
      'Agentic commerce readiness',
      'Review and sentiment analysis',
      'Marketplace content policies',
      'Human-in-the-loop review'
    ],
    platforms: ['Amazon', 'Walmart', 'Shopify', 'Google Merchant Center', 'AI shopping assistants and agentic checkout programs'],
    audience: [
      'Brands with large catalogs and heavy content workloads',
      'Marketplace brands that want to prepare for AI-led product discovery',
      'Teams that want to use AI responsibly, with clear review steps'
    ],
    faqs: [
      { q: 'Does AI write our listings without human review?', a: 'No. AI produces drafts and analysis. A specialist reviews, edits and approves every output against your brand rules and marketplace policies before it is published.' },
      { q: 'What is agentic commerce readiness?', a: 'AI shopping assistants and agents can now research and, in some programs, complete purchases for shoppers. Readiness means your product data, feeds and policies are complete and structured so these systems can understand your products accurately.' },
      { q: 'Can you make our products appear in AI assistant answers?', a: 'No one can promise that. How AI assistants choose products changes often and is not fully disclosed. We focus on what you can control: accurate, complete and well-structured product information.' },
      { q: 'Which AI tools do you use?', a: 'We choose tools based on the task, your data policies and your existing stack. We confirm tools with you before use and do not share your confidential data with tools you have not approved.' },
      { q: 'Is our data used to train AI models?', a: 'We use tools and settings that keep your data out of model training wherever those options exist, and we agree on data handling rules with you before any work starts.' },
      { q: 'Where should we start?', a: 'Most brands start with the readiness audit. It shows where your product data has gaps and which workflows will save the most time, so you can prioritize with confidence.' }
    ],
    related: [
      'amazon/listing-optimization',
      'technology/integrations-automation',
      'operations/reporting-bi',
      'creative/a-plus-content',
      'walmart/listing-optimization'
    ],
    cta: 'Explore AI Commerce',
    seo: {
      title: 'AI Commerce Solutions for Ecommerce Brands | Hive Ecommerce',
      description: 'AI-assisted content, review insight mining and structured product data for AI shopping assistants and agentic checkout, with expert review at every step.'
    },
    businessInputs: [
      'Confirm in-house capability for AI workflows, data engineering and product feeds before approving this page.',
      'Confirm the AI tools and vendors Hive uses and their data-retention and training settings.',
      'Confirm the client data-handling policy for AI tools (what data may be processed, where, and with which approvals).',
      'Confirm which agentic checkout or AI shopping programs Hive can actively support at launch; update this page as programs change.'
    ]
  }
]
