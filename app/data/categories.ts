import type { ServiceCategory } from '../types/content'

export const categories: ServiceCategory[] = [
  {
    slug: 'amazon',
    approval: 'approved',
    title: 'Amazon Growth Solutions',
    navLabel: 'Amazon',
    icon: 'amazon',
    short: 'Advertising, listings, account health and operations, planned as one growth system.',
    h1: 'A full-service Amazon agency that runs growth as one connected system',
    intro: 'Your ads, listings, creative and account health all affect each other. We plan them together. As your Amazon agency, Hive gives you one accountable team, a clear quarterly plan and weekly reporting you can actually read. You get decisions tied to profit, not a stack of disconnected tasks.',
    challenges: [
      { title: 'Ad spend rises, profit doesn’t', text: 'Campaigns grow over time without structure. Spend drifts toward broad terms, and nobody connects ad costs to contribution margin or organic rank.' },
      { title: 'Listings that rank but don’t convert', text: 'Keywords get stuffed into titles while images, bullets and A+ Content tell a different story. Traffic arrives, then leaves.' },
      { title: 'Account health problems found too late', text: 'A policy warning, a suppressed listing or a stranded shipment sits unnoticed for days. By the time someone looks, sales have already slipped.' },
      { title: 'Too many vendors, no single owner', text: 'One freelancer runs PPC, another writes copy, a third handles images. Each optimizes their own piece, and nobody owns the whole account.' }
    ],
    system: {
      heading: 'One plan across every lever on Amazon',
      text: 'We start with an audit, then build a 90-day plan that sets targets for advertising, listings, creative and operations together. PPC data informs which keywords go into your listings. Listing changes inform bids. Inventory signals inform budgets. A named strategist owns the plan, and you see every change in a weekly action log.'
    },
    faqs: [
      { q: 'What does a full-service Amazon agency actually do?', a: 'We run the day-to-day work on your Seller Central account: advertising, listing optimization, catalog upkeep, account-health monitoring and reporting. You can bring us in for the whole account or for one service, such as PPC or listings.' },
      { q: 'Do I have to sign up for everything?', a: 'No. Many brands start with one service or a fixed-scope project. Your free growth audit shows where the biggest gaps are, and we recommend a scope from there.' },
      { q: 'Which Amazon marketplaces do you work in?', a: 'We work in Amazon US and can support other Amazon marketplaces, such as Canada, the UK, Europe and Australia, depending on your scope. We’ll confirm coverage for your markets during the audit.' },
      { q: 'How do you report on performance?', a: 'You get a weekly action log that lists what changed and why, plus a monthly business review covering sales, advertising efficiency, TACoS and profit drivers. Reports are written in plain language.' },
      { q: 'Will I keep ownership of my account and data?', a: 'Yes. You own your account, campaigns, listings, content and data. We work through user permissions that you control and can change at any time.' },
      { q: 'How do I get started?', a: 'Request a free growth audit. We review your account, share a prioritized list of opportunities on a walkthrough call, and propose a scope if it makes sense to work together.' }
    ],
    cta: 'Get a Free Amazon Growth Audit',
    seo: {
      title: 'Amazon Agency: Full-Service Amazon Growth | Hive Ecommerce',
      description: 'Amazon account management, PPC, SEO, listings and brand protection, connected into one growth plan. Request your free Amazon growth audit today.'
    }
  },
  {
    slug: 'walmart',
    approval: 'approved',
    title: 'Walmart Marketplace Solutions',
    navLabel: 'Walmart',
    icon: 'walmart',
    short: 'Onboarding, listings, advertising and account health for brands growing on Walmart.',
    h1: 'A Walmart Marketplace agency for brands growing beyond Amazon',
    intro: 'Walmart Marketplace rewards brands that treat it as its own channel, not a copy of Amazon. Hive helps you get approved, build listings that meet Walmart’s quality standards, run Walmart Connect campaigns and protect your seller performance. One team manages the whole account so your Walmart growth stays on plan.',
    challenges: [
      { title: 'Amazon content that underperforms on Walmart', text: 'Walmart uses different attributes, content rules and search behavior. Copy-pasted listings often score poorly on Listing Quality and struggle to get found.' },
      { title: 'Advertising without a clear structure', text: 'Walmart Connect campaigns get launched with default settings and broad targeting, and the spend is hard to tie back to profit.' },
      { title: 'Strict performance standards', text: 'Walmart holds sellers to standards for on-time shipping, cancellations and response times. Slipping on these can limit your visibility or your account.' },
      { title: 'Unclear path from application to first sale', text: 'Application, setup, catalog mapping and fulfillment choices all need to happen in the right order. Small setup mistakes slow everything down.' }
    ],
    system: {
      heading: 'Walmart, planned alongside your other channels',
      text: 'We treat Walmart as part of your wider marketplace plan. Keyword research, creative and pricing decisions are adapted from what works on Amazon, then tuned for Walmart’s search and content rules. Advertising, listing quality and performance standards are reviewed together each week, so one fix doesn’t create a new problem somewhere else.'
    },
    faqs: [
      { q: 'Is Walmart Marketplace a good fit for my brand?', a: 'It often suits brands with proven products, reliable fulfillment and competitive pricing. Your free audit looks at your catalog, margins and operations to help you decide whether Walmart makes sense now or later.' },
      { q: 'Can you help us get approved to sell on Walmart?', a: 'We prepare your application and walk you through what Walmart looks for. Walmart reviews every application and makes the final decision, so we can’t promise approval, but we help you submit a complete, accurate application.' },
      { q: 'Can my Amazon listings be moved to Walmart?', a: 'Yes, with adaptation. We map your Amazon catalog to Walmart’s item setup, then rewrite and complete content and attributes for Walmart’s Listing Quality standards.' },
      { q: 'Do you manage Walmart Fulfillment Services (WFS)?', a: 'We help you decide whether WFS fits your products and plan your setup and inbound shipments. Day-to-day support is confirmed in your scope.' },
      { q: 'How is Walmart work reported?', a: 'You get a weekly action log and a monthly review that covers sales, advertising results, Listing Quality and seller performance metrics.' }
    ],
    cta: 'Get a Free Walmart Readiness Audit',
    seo: {
      title: 'Walmart Marketplace Agency | Hive Ecommerce',
      description: 'Walmart Marketplace management, advertising and listing optimization for brands expanding beyond Amazon. Get a free Walmart readiness audit today.'
    }
  },
  {
    slug: 'product-research-sourcing',
    approval: 'approved',
    title: 'Product Research & Sourcing',
    navLabel: 'Research & Sourcing',
    icon: 'factory',
    short: 'Validated product ideas, vetted suppliers and inspected inventory before you commit capital.',
    h1: 'Product research and sourcing services that lower the risk of your next launch',
    intro: 'The costliest launch mistakes happen before a single unit ships. Hive helps you choose products with real demand and workable margins, find and vet suppliers, and check quality before goods leave the factory. You make sourcing decisions with clear data in front of you.',
    challenges: [
      { title: 'Choosing products on instinct', text: 'A product looks promising in a tool, but nobody checks competition depth, review barriers, seasonality or the true landed cost.' },
      { title: 'Supplier risk you can’t see from a listing', text: 'Factories vary widely in capability, communication and consistency. Picking the wrong one can mean delays, defects and lost stock.' },
      { title: 'Quality problems found by customers', text: 'Without inspections, defects show up in returns and reviews first, after your inventory is already in a fulfillment center.' },
      { title: 'Margins that disappear in logistics', text: 'Freight, duties, prep and marketplace fees add up. If they aren’t modeled early, a product that looked profitable can lose money.' }
    ],
    system: {
      heading: 'From idea to inbound, in one connected process',
      text: 'Research feeds sourcing, sourcing feeds quality control, and quality control feeds your launch plan. We carry the same unit economics model from the first product idea through supplier quotes, landed cost and launch pricing, so every decision is checked against margin.'
    },
    faqs: [
      { q: 'Do you only research products for Amazon?', a: 'Amazon is our main data source because its demand signals are strong, but we also consider Walmart and other channels when they fit your plan.' },
      { q: 'Which countries do you source from?', a: 'We’ll confirm the sourcing regions that fit your product during scoping. Our process covers supplier vetting, quotes, samples and negotiation wherever your product is made.' },
      { q: 'Who performs quality inspections?', a: 'Inspections are carried out by qualified inspection partners at the factory. You receive a report with photos and results against agreed quality criteria.' },
      { q: 'Can you help with product compliance?', a: 'We build a compliance checklist for your product and marketplace and flag the documents and testing you are likely to need. For regulated products, we coordinate with your compliance specialists or testing labs. We don’t provide legal advice.' },
      { q: 'Can I use only one service, like supplier sourcing?', a: 'Yes. Each service works on its own, though they share data when you use more than one.' }
    ],
    cta: 'Request Product Research',
    seo: {
      title: 'Product Research & Sourcing Services | Hive Ecommerce',
      description: 'Data-led product research, supplier sourcing, quality inspection and supply chain planning for marketplace brands. Request product research today.'
    }
  },
  {
    slug: 'creative',
    approval: 'approved',
    title: 'Creative & Branding',
    navLabel: 'Creative & Branding',
    icon: 'palette',
    short: 'Listing images, A+ Content, Brand Stores and packaging designed to convert shoppers.',
    h1: 'Amazon creative and branding designed to win the click and the sale',
    intro: 'Shoppers decide in seconds, mostly from images. Hive designs listing images, A+ Content, Brand Stores, photography, video and packaging that explain your product clearly and look like one brand. Every piece is planned from keyword and customer research, not from a template.',
    challenges: [
      { title: 'Creative that looks like every competitor', text: 'Generic templates and stock styling make your product blend in on a crowded results page.' },
      { title: 'Images that don’t answer buyer questions', text: 'Shoppers want to know size, use, materials and what makes you different. If your images don’t show it, they scroll on.' },
      { title: 'Inconsistent brand across channels', text: 'Listings, A+ Content, your Brand Store and your packaging were all made at different times by different people, and it shows.' }
    ],
    system: {
      heading: 'Creative that is planned with your data',
      text: 'Our creative work starts from the same research that drives your listings and ads: search terms, review themes and competitor gaps. That means your images, A+ Content and Brand Store reinforce the message your copy and campaigns are already using.'
    },
    faqs: [
      { q: 'Do you only design for Amazon?', a: 'Amazon is our focus, but we adapt creative for Walmart, Shopify, TikTok Shop and other channels so your brand stays consistent.' },
      { q: 'Do you follow Amazon’s image requirements?', a: 'Yes. Main images are built to Amazon’s image standards, and secondary images follow current style guidelines for your category.' },
      { q: 'Will I own the final files?', a: 'Yes. You receive final exports and editable source files for the work you commission, unless we agree otherwise in your scope.' },
      { q: 'Can I see examples of your work?', a: 'Yes. Our work page shows listing images, A+ Content, Brand Stores and packaging examples. Concept work created for our website is clearly labeled.' },
      { q: 'How many revision rounds are included?', a: 'Revision rounds are set out in your project scope before work begins, so you know exactly what to expect.' }
    ],
    cta: 'See Our Creative Work',
    seo: {
      title: 'Amazon Creative & Brand Design Agency | Hive Ecommerce',
      description: 'Listing images, A+ Content, Brand Stores, photography, video and packaging designed from real customer research to convert shoppers. See our work.'
    }
  },
  {
    slug: 'marketplace-expansion',
    approval: 'approved',
    title: 'Marketplace Expansion',
    navLabel: 'Marketplace Expansion',
    icon: 'globe',
    short: 'New Amazon regions, TikTok Shop, eBay and Etsy, launched with a channel plan.',
    h1: 'Marketplace expansion services for brands ready for their next channel',
    intro: 'A new marketplace can add real revenue, or add cost and complexity with little return. Hive helps you choose the right next channel, prepare for its compliance and logistics, and launch with listings and advertising built for that audience. You expand on a plan, not on a hunch.',
    challenges: [
      { title: 'Not knowing which channel comes next', text: 'Walmart, Europe, TikTok Shop, eBay and Etsy all look attractive. Without a clear comparison, brands spread effort across too many channels at once.' },
      { title: 'Compliance and tax requirements', text: 'International marketplaces bring VAT, product safety and packaging rules that vary by country and change over time.' },
      { title: 'Channel conflict', text: 'Different prices and inconsistent content across channels can hurt your brand and your relationships with retail partners.' },
      { title: 'Inventory spread too thin', text: 'Every new channel needs stock. Without allocation planning, you risk running out on your strongest channel.' }
    ],
    system: {
      heading: 'One catalog, one plan, more channels',
      text: 'We build a channel plan that sets priorities, pricing rules and inventory allocation before launch. Your product data, creative and keyword research are adapted for each channel instead of rebuilt from scratch, and performance is reported side by side so you can see where growth is actually coming from.'
    },
    faqs: [
      { q: 'Which marketplaces do you support?', a: 'We support Amazon regions beyond the US, plus TikTok Shop, eBay and Etsy. Walmart has its own dedicated service line.' },
      { q: 'Do you handle VAT and EPR registration?', a: 'We coordinate the process and work with qualified tax and compliance providers who handle registrations and filings. We don’t provide tax or legal advice.' },
      { q: 'Do you translate listings?', a: 'Yes. Listings for non-English marketplaces are localized for language, units and search terms, not just translated word for word.' },
      { q: 'Should I expand before my main channel is stable?', a: 'Usually not. Your free audit looks at your current channel’s health first. Expansion works best on a stable base.' }
    ],
    cta: 'Plan Your Expansion',
    seo: {
      title: 'Marketplace Expansion Services | Hive Ecommerce',
      description: 'Expand to new Amazon regions, TikTok Shop, eBay and Etsy with a clear channel plan, compliant setup and localized listings. Plan your expansion today.'
    }
  },
  {
    slug: 'operations',
    approval: 'approved',
    title: 'Operations & Management',
    navLabel: 'Operations',
    icon: 'gear',
    short: 'Inventory planning, customer support and reporting, run by a team that knows marketplaces.',
    h1: 'Ecommerce outsourcing for the operations that keep your store running',
    intro: 'Stockouts, slow support replies and scattered reports quietly cost you sales. Hive takes on the daily operational work behind your marketplace business: inventory planning, buyer support and reporting. You get documented processes, clear ownership and more time to focus on growth.',
    challenges: [
      { title: 'Stockouts and overstock', text: 'Restock decisions made from gut feel lead to lost rank when you run out, and storage fees when you overbuy.' },
      { title: 'Buyer messages left waiting', text: 'Slow responses, unresolved returns and A-to-z claims put your account metrics and reviews at risk.' },
      { title: 'Reports that don’t add up', text: 'Data sits in Seller Central, ad consoles, spreadsheets and other tools. Nobody has one view of profit across channels.' },
      { title: 'Knowledge that walks out the door', text: 'When an in-house hire leaves, their processes often leave with them.' }
    ],
    system: {
      heading: 'Operations that support your growth plan',
      text: 'Operations work runs on the same plan as your advertising and listings. Inventory forecasts shape ad budgets. Support trends feed listing and product improvements. Reporting pulls everything into one view, so decisions are made with the full picture.'
    },
    faqs: [
      { q: 'What does ecommerce outsourcing include?', a: 'It covers the recurring operational work behind your store, such as inventory planning, shipment creation, buyer messaging, returns and reporting. You choose which areas you want us to run.' },
      { q: 'Will you use our existing tools?', a: 'Where possible, yes. We work inside your marketplace accounts and existing tools, and we recommend changes only when they solve a clear problem.' },
      { q: 'How do you document processes?', a: 'We write standard operating procedures for the work we run, so the knowledge stays with your business.' },
      { q: 'Do you offer a dedicated specialist?', a: 'We offer a dedicated marketplace specialist model for brands that want someone embedded in their team. Ask about availability during your audit.' }
    ],
    cta: 'Talk to Our Operations Team',
    seo: {
      title: 'Ecommerce Outsourcing & Operations | Hive Ecommerce',
      description: 'Outsourced ecommerce operations for marketplace brands: inventory and FBA planning, customer support and unified reporting. Talk to our ops team.'
    }
  },
  {
    slug: 'technology',
    approval: 'approved',
    title: 'eCommerce Technology',
    navLabel: 'Technology',
    icon: 'code',
    short: 'Shopify, WooCommerce, integrations and AI-assisted commerce that connect your channels.',
    h1: 'Ecommerce technology that connects your store, marketplaces and data',
    intro: 'Your storefront, marketplaces and back-office tools should share data without manual copying. Hive builds and improves Shopify and WooCommerce stores, connects them to your marketplaces and systems, and helps you prepare product data for AI-driven shopping. The result is less manual work and fewer errors.',
    challenges: [
      { title: 'Manual work between systems', text: 'Orders, inventory and product data get copied between tools by hand, which is slow and error-prone.' },
      { title: 'A store that doesn’t support your brand', text: 'Slow pages, rigid themes and missing features make your own website the weakest part of your customer journey.' },
      { title: 'Product data that isn’t ready for new surfaces', text: 'AI shopping assistants and new sales channels rely on structured, complete product data. Many catalogs aren’t ready.' }
    ],
    system: {
      heading: 'Technology that serves your channels',
      text: 'We plan technology work around how your channels actually operate. Store builds, integrations and automations are scoped against the inventory, order and reporting flows your team uses every day, so each change removes a real bottleneck.'
    },
    faqs: [
      { q: 'Do you build new stores or improve existing ones?', a: 'Both. We can customize your current Shopify or WooCommerce store, migrate you to a new one, or build specific features.' },
      { q: 'What systems can you integrate?', a: 'Common projects connect marketplaces, storefronts, inventory tools, 3PLs and ERPs. We confirm feasibility for your specific systems during scoping.' },
      { q: 'What is AI commerce readiness?', a: 'It means your product data is structured, complete and accurate so AI shopping assistants and search surfaces can understand and recommend your products.' },
      { q: 'Who owns the code?', a: 'You do. Ownership terms are set out in your project scope before work begins.' }
    ],
    cta: 'Start a Technology Project',
    seo: {
      title: 'Ecommerce Technology & Development | Hive Ecommerce',
      description: 'Shopify and WooCommerce development, marketplace integrations, workflow automation and AI commerce readiness for growing brands. Start a project.'
    }
  }
]
