import type { Service } from '../../types/content'

/**
 * E. Marketplace Expansion
 * Hub: /services/marketplace-expansion/
 * Compliance note: Hive coordinates with qualified tax and compliance providers.
 * Copy must never present Hive as giving tax or legal advice.
 */
export const expansionServices: Service[] = [
  {
    slug: 'international-amazon',
    category: 'marketplace-expansion',
    approval: 'approved',
    title: 'International Amazon Expansion',
    navLabel: 'International Amazon',
    icon: 'globe',
    short: 'Launch on Amazon UK, EU, Canada, Australia and beyond with a compliant, localized plan.',
    intro: 'Take a proven Amazon business into new countries without repeating the early mistakes. We assess which marketplaces suit your products, coordinate compliance with qualified tax and regulatory providers, localize your listings and plan inventory for each region. You get one expansion roadmap with clear owners and milestones.',
    h1: 'International Amazon expansion: sell on Amazon Europe, UK and beyond',
    problem: {
      heading: 'New marketplaces bring new rules, not just new customers',
      points: [
        'Tax registrations, EPR obligations, product safety rules and labeling requirements differ by country and are easy to miss.',
        'Machine-translated listings read poorly and miss the keywords local shoppers actually search.',
        'Inventory, fulfillment options and pricing need to be planned per region, or margin disappears.'
      ]
    },
    solution: {
      heading: 'A staged expansion plan with compliance coordinated from day one',
      text: 'We start with market selection based on demand, competition and fulfillment cost for your catalog. Compliance topics such as VAT, EPR, GPSR, product safety and labeling are mapped early and handled with your qualified tax and compliance providers. Listings are localized by native-level linguists with keyword research per market, and inventory is planned around each region’s fulfillment options.'
    },
    included: [
      { title: 'Market selection', text: 'Demand, competition, pricing and fee analysis to choose and sequence target marketplaces.' },
      { title: 'Account setup', text: 'Unified account configuration, marketplace activation and settings for each region.' },
      { title: 'Compliance coordination', text: 'VAT, EPR, GPSR, product safety and labeling topics mapped and coordinated with qualified tax and compliance providers.' },
      { title: 'Listing localization', text: 'Native-level translation and local keyword research, not word-for-word conversion.' },
      { title: 'Catalog sync', text: 'Listing creation or offer linking across marketplaces, including Build International Listings where suitable.' },
      { title: 'Fulfillment planning', text: 'Choosing between local FBA, Pan-European FBA and the European Fulfillment Network, with inventory plans for each.' },
      { title: 'Pricing and advertising', text: 'Local pricing strategy and launch advertising campaigns for each marketplace.' },
      { title: 'Launch reporting', text: 'Weekly progress updates by marketplace during the launch window.' }
    ],
    process: [
      { title: 'Assess', text: 'We review your catalog, margins and brand assets to select and sequence target marketplaces.' },
      { title: 'Prepare', text: 'We set up accounts, map compliance requirements and coordinate them with your tax and compliance providers.' },
      { title: 'Localize', text: 'We research local keywords, localize listings and plan inventory and fulfillment for each region.' },
      { title: 'Launch', text: 'We go live, run launch advertising and report weekly on each new marketplace.' }
    ],
    deliverables: [
      'Market selection report and expansion roadmap',
      'Compliance requirements map for coordination with your providers',
      'Localized listings with keyword research per market',
      'Fulfillment and inventory plan by region',
      'Launch advertising plan per marketplace',
      'Weekly launch reports'
    ],
    benefits: [
      { title: 'Lower launch risk', text: 'Compliance topics are identified and assigned before inventory ships.' },
      { title: 'Listings that read as local', text: 'Native-level localization and market-specific keywords help shoppers find and trust you.' },
      { title: 'Sequenced growth', text: 'You enter markets in a deliberate order, so cash and team time are not spread too thin.' }
    ],
    expertise: ['Amazon Unified Accounts', 'Pan-European FBA', 'European Fulfillment Network', 'Build International Listings', 'Listing localization', 'VAT, EPR and GPSR coordination', 'International Amazon Ads'],
    platforms: ['Amazon UK', 'Amazon EU (DE, FR, IT, ES, NL, PL, SE, BE)', 'Amazon Canada', 'Amazon Mexico', 'Amazon Australia', 'Amazon UAE'],
    audience: ['US brands with proven Amazon products', 'Brands planning a European rollout', 'Sellers already live abroad but underperforming'],
    faqs: [
      { q: 'Do you handle VAT registration?', a: 'We do not give tax advice or file returns. We map what each market likely requires and coordinate with qualified tax providers who handle registration and filing.' },
      { q: 'What are EPR and GPSR?', a: 'EPR covers producer responsibility for packaging and certain product types. GPSR is the EU General Product Safety Regulation. We help you identify and coordinate them with compliance specialists.' },
      { q: 'Which marketplace should we start with?', a: 'It depends on your products, margins and logistics. Many US brands start with the UK, Canada or Germany, but we recommend an order based on your data.' },
      { q: 'Do you use machine translation?', a: 'Translation is done or reviewed by native-level linguists, with keyword research in each language.' },
      { q: 'Can you manage the new marketplaces after launch?', a: 'Yes. After launch, the new regions can move into our ongoing Amazon account management.' },
      { q: 'Do we need local inventory?', a: 'Not always. We compare local FBA, Pan-European FBA and the European Fulfillment Network and recommend the option that fits your volumes.' }
    ],
    related: ['amazon/account-management', 'amazon/listing-optimization', 'marketplace-expansion/multichannel-strategy'],
    cta: 'Plan Your Expansion',
    seo: {
      title: 'International Amazon Expansion | Hive Ecommerce',
      description: 'Expand to Amazon UK, EU, Canada and Australia with market selection, localized listings and VAT, EPR and GPSR coordination. Plan your expansion with Hive.'
    },
    businessInputs: [
      'Confirm which marketplaces are supported at launch (UK, EU, CA, MX, AU, UAE and others).',
      'Confirm the tax and compliance providers Hive refers clients to; do not name them publicly until agreements exist.',
      'Confirm whether translation is in-house or through a partner, and which languages are covered.'
    ]
  },
  {
    slug: 'tiktok-shop',
    category: 'marketplace-expansion',
    approval: 'approved',
    title: 'TikTok Shop Management',
    navLabel: 'TikTok Shop',
    icon: 'tiktok',
    short: 'Shop setup, creator partnerships and Shop Ads, run as one connected TikTok Shop program.',
    intro: 'Turn TikTok attention into orders you can track. We set up and manage your TikTok Shop, build the creator affiliate program that drives most of its sales, and run Shop Ads around the content that performs. You get one team coordinating listings, creators, ads and fulfillment, with clear weekly reporting.',
    h1: 'TikTok Shop agency for setup, creators and Shop Ads management',
    problem: {
      heading: 'TikTok Shop moves fast and rewards consistency',
      points: [
        'Shop setup, product approval and policy rules trip up brands used to Amazon.',
        'Creator outreach is time-consuming, and samples go out without clear briefs or follow-up.',
        'Ads, organic content and affiliates are run separately, so nobody knows what is driving sales.'
      ]
    },
    solution: {
      heading: 'One program for shop, creators and ads',
      text: 'We set up your shop and listings to TikTok Shop requirements, then build a creator program with targeted outreach, clear briefs and sample tracking. Shop Ads amplify the content that is already working. Fulfillment and customer-service standards are monitored so your shop stays in good standing.'
    },
    included: [
      { title: 'Shop setup', text: 'Seller account setup, shop settings, warehouse and shipping configuration and policy review.' },
      { title: 'Product listings', text: 'Listings with search-friendly titles, compliant images and clear pricing and promotions.' },
      { title: 'Creator affiliate program', text: 'Commission structure, targeted outreach, sample management and creator briefs.' },
      { title: 'Content guidance', text: 'Hooks, talking points and formats creators can use to show your product well.' },
      { title: 'Shop Ads', text: 'Campaign setup and optimization that amplifies proven content and creators.' },
      { title: 'Promotions and campaigns', text: 'Planning for flash deals, vouchers and TikTok Shop campaign events.' },
      { title: 'Shop health monitoring', text: 'Shipping, response and policy metrics tracked against platform standards.' },
      { title: 'Weekly reporting', text: 'Sales by source: affiliates, ads, shop tab and your own content.' }
    ],
    process: [
      { title: 'Set up', text: 'We prepare your shop, listings, logistics and policies for approval and launch.' },
      { title: 'Recruit', text: 'We identify and contact relevant creators, agree terms and ship samples with clear briefs.' },
      { title: 'Amplify', text: 'We run Shop Ads around the content and creators that convert.' },
      { title: 'Optimize', text: 'We report weekly on sales by source and adjust creators, offers and ads.' }
    ],
    deliverables: [
      'Shop setup and launch checklist',
      'Optimized product listings',
      'Creator outreach list and brief templates',
      'Sample tracking log',
      'Shop Ads campaign structure',
      'Weekly performance report by sales source'
    ],
    benefits: [
      { title: 'A working creator engine', text: 'Outreach, samples and briefs run as a repeatable process.' },
      { title: 'Clear attribution', text: 'You see which creators, videos and ads generate orders.' },
      { title: 'A healthy shop', text: 'Fulfillment and policy metrics are watched before they become problems.' }
    ],
    expertise: ['TikTok Shop Seller Center', 'Affiliate Center', 'Creator outreach', 'Shop Ads and GMV Max', 'Short-form video briefs', 'TikTok Shop policies', 'Fulfilled by TikTok'],
    platforms: ['TikTok Shop US', 'TikTok Shop UK'],
    audience: ['Amazon brands adding a social commerce channel', 'DTC brands with strong visual products', 'Brands with existing TikTok audiences'],
    faqs: [
      { q: 'Do we need an existing TikTok following?', a: 'No. Most TikTok Shop sales come through creators and ads, so a large following is helpful but not required.' },
      { q: 'Do you create videos for us?', a: 'We brief and coordinate creators, and our product video service can produce brand content when you need it.' },
      { q: 'How are creators paid?', a: 'Most creators earn a commission on sales through the TikTok Shop affiliate program. Some may also ask for a flat fee, which we agree with you first.' },
      { q: 'Can you manage fulfillment?', a: 'We configure shipping and monitor performance. Physical fulfillment runs through your warehouse, 3PL or Fulfilled by TikTok where available.' },
      { q: 'Which countries do you support?', a: 'We support TikTok Shop in the markets confirmed during onboarding. Ask us about your target region.' }
    ],
    related: ['creative/product-video', 'marketplace-expansion/multichannel-strategy', 'operations/customer-support'],
    cta: 'Launch on TikTok Shop',
    seo: {
      title: 'TikTok Shop Agency | Hive Ecommerce',
      description: 'TikTok Shop agency for shop setup, creator affiliate programs and Shop Ads, with weekly reporting by sales source. Launch on TikTok Shop with Hive.'
    },
    businessInputs: [
      'Confirm which TikTok Shop regions are supported (US, UK, others).',
      'Confirm whether Hive runs creator outreach in-house or through a creator network, and how creator fees are handled.',
      'Confirm whether live shopping (LIVE) support is offered.'
    ]
  },
  {
    slug: 'ebay',
    category: 'marketplace-expansion',
    approval: 'approved',
    title: 'eBay Store Management',
    navLabel: 'eBay',
    icon: 'cart',
    short: 'eBay store setup, listings, Promoted Listings and daily operations, managed for you.',
    intro: 'Add eBay as a profitable channel without adding another job to your week. We set up or tidy your eBay store, build listings that rank in eBay search, run Promoted Listings and keep seller performance on track. Your eBay catalog stays in sync with your other channels, so stock and pricing stay accurate.',
    h1: 'eBay store management for brands growing beyond Amazon',
    problem: {
      heading: 'eBay works differently from Amazon',
      points: [
        'Listings copied from Amazon miss eBay item specifics and rank poorly in eBay search.',
        'Promoted Listings campaigns run on default settings and spend without a clear return.',
        'Seller performance standards slip when messages, returns and shipping times are not watched.'
      ]
    },
    solution: {
      heading: 'An eBay channel run to eBay’s own rules',
      text: 'We structure your store and listings around eBay’s search and category requirements, including complete item specifics. Promoted Listings are set up with clear ad rate rules and reviewed against sales. Day-to-day operations such as messages, returns and performance metrics are monitored to keep your account in good standing.'
    },
    included: [
      { title: 'Store setup', text: 'Store configuration, business policies, categories and branding.' },
      { title: 'Listing optimization', text: 'Titles, item specifics, descriptions and images built for eBay search.' },
      { title: 'Catalog sync', text: 'Inventory and pricing kept consistent with your other channels through your listing tool or integration.' },
      { title: 'Promoted Listings', text: 'Standard and Advanced campaigns with ad rate rules tied to margin.' },
      { title: 'Pricing and promotions', text: 'Markdown sales, volume pricing and offers planned around your margins.' },
      { title: 'Performance monitoring', text: 'Seller level, defect rate, late shipments and tracking uploads watched weekly.' },
      { title: 'Message and return handling', text: 'Buyer messages, returns and cases handled within eBay timelines, if included in scope.' }
    ],
    process: [
      { title: 'Audit', text: 'We review your current eBay account or plan a new one around your catalog and goals.' },
      { title: 'Build', text: 'We set up the store and policies and build or rework listings for eBay search.' },
      { title: 'Promote', text: 'We launch Promoted Listings and promotions, with rules tied to your margins.' },
      { title: 'Manage', text: 'We run daily operations and report monthly on sales, ad return and account health.' }
    ],
    deliverables: [
      'eBay account audit or setup plan',
      'Configured store and business policies',
      'Optimized listings with complete item specifics',
      'Promoted Listings campaign structure',
      'Monthly performance report',
      'Seller performance monitoring log'
    ],
    benefits: [
      { title: 'Another source of sales', text: 'Reach eBay shoppers with listings built for how they search.' },
      { title: 'Controlled ad spend', text: 'Promoted Listings rates are set against your margins, not defaults.' },
      { title: 'A healthy account', text: 'Performance metrics are watched weekly, not after a warning.' }
    ],
    expertise: ['eBay Seller Hub', 'Item specifics', 'Cassini search', 'Promoted Listings', 'eBay seller standards', 'Multichannel listing tools'],
    platforms: ['eBay US', 'eBay UK'],
    audience: ['Amazon brands adding a secondary marketplace', 'Brands with broad catalogs or replacement parts', 'Sellers with an underperforming eBay account'],
    faqs: [
      { q: 'Can you use our Amazon listings on eBay?', a: 'We use them as a starting point, then rebuild titles and item specifics for eBay search and category rules.' },
      { q: 'Do you handle customer messages?', a: 'Yes, if included in your scope. Our customer support service can also cover eBay alongside your other channels.' },
      { q: 'How do you keep inventory in sync?', a: 'We work with your existing multichannel tool or help set one up through our integrations service.' },
      { q: 'What are Promoted Listings?', a: 'They are eBay’s advertising options. Sellers pay an ad rate on attributed sales or bid per click, depending on the campaign type.' },
      { q: 'Do you support eBay outside the US?', a: 'We confirm supported eBay sites during onboarding based on your target markets.' }
    ],
    related: ['marketplace-expansion/multichannel-strategy', 'technology/integrations-automation', 'operations/customer-support'],
    cta: 'Grow on eBay',
    seo: {
      title: 'eBay Store Management Services | Hive Ecommerce',
      description: 'eBay store management covering setup, item specifics, Promoted Listings and seller performance, with your catalog synced across channels. Grow on eBay now.'
    },
    businessInputs: [
      'Confirm which eBay sites are supported (US, UK, DE, AU).',
      'Confirm whether customer message handling is included in eBay management or sold separately.'
    ]
  },
  {
    slug: 'etsy',
    category: 'marketplace-expansion',
    approval: 'approved',
    title: 'Etsy Shop Management',
    navLabel: 'Etsy',
    icon: 'tag',
    short: 'Etsy SEO, listings, Etsy Ads and shop branding for makers and design-led brands.',
    intro: 'Help Etsy shoppers find and choose your products. We optimize your listings for Etsy search, refresh your shop branding and manage Etsy Ads with clear budget rules. Everything stays within Etsy’s seller policies, so your shop grows on the platform’s terms, not against them.',
    h1: 'Etsy shop management with Etsy SEO, listings and ads',
    problem: {
      heading: 'Great products get lost in Etsy search',
      points: [
        'Titles and tags do not match the phrases buyers use, so listings rarely appear.',
        'Shop branding and photos are inconsistent, which lowers trust and conversion.',
        'Etsy Ads run on a daily budget with little review of which listings earn a return.'
      ]
    },
    solution: {
      heading: 'Etsy-specific search, branding and advertising',
      text: 'We research the phrases Etsy buyers use and rebuild titles, tags, attributes and descriptions around them. Your shop banner, about section and listing photos are aligned into one brand. Etsy Ads budgets are reviewed against listing-level results, and the shop is checked against Etsy’s seller policies.'
    },
    included: [
      { title: 'Etsy keyword research', text: 'Search phrase research for titles, tags and attributes.' },
      { title: 'Listing optimization', text: 'Titles, tags, attributes, descriptions and categories rebuilt for Etsy search.' },
      { title: 'Shop branding', text: 'Banner, icon, about section and shop policies aligned with your brand.' },
      { title: 'Photo and thumbnail review', text: 'Guidance and edits so first images read clearly in search.' },
      { title: 'Etsy Ads management', text: 'Budget, listing selection and regular performance review.' },
      { title: 'Sales and coupons', text: 'Promotions planned around seasonal demand and your margins.' },
      { title: 'Policy review', text: 'Listings checked against Etsy’s seller policies and creativity standards.' }
    ],
    process: [
      { title: 'Review', text: 'We audit your shop, listings and ad performance against Etsy search and policy.' },
      { title: 'Research', text: 'We build a keyword set for your products and your buyers.' },
      { title: 'Optimize', text: 'We rework listings, branding and photos, then set up Etsy Ads.' },
      { title: 'Refine', text: 'We review results monthly and adjust listings, ads and promotions.' }
    ],
    deliverables: [
      'Etsy shop audit',
      'Keyword set by product',
      'Optimized listings',
      'Shop branding updates',
      'Etsy Ads setup and budget plan',
      'Monthly performance report'
    ],
    benefits: [
      { title: 'Easier to find', text: 'Listings match the phrases Etsy shoppers type.' },
      { title: 'A shop that feels like a brand', text: 'Consistent visuals and copy build trust with first-time buyers.' },
      { title: 'Purposeful ad spend', text: 'Etsy Ads budgets are reviewed against listing-level results.' }
    ],
    expertise: ['Etsy SEO', 'Etsy listing attributes', 'Etsy Ads', 'Etsy seller policies', 'Shop branding', 'Product photography direction'],
    platforms: ['Etsy'],
    audience: ['Handmade and maker brands', 'Design-led and personalized product brands', 'Vintage and craft supply sellers'],
    faqs: [
      { q: 'Is Etsy right for our products?', a: 'Etsy suits handmade, vintage, craft supply and design-led products. We review fit against Etsy’s policies before we start.' },
      { q: 'Can you manage Etsy alongside Shopify?', a: 'Yes. We can keep inventory and product content aligned between Etsy and your own store.' },
      { q: 'Do you manage Etsy offsite ads?', a: 'Offsite Ads are run by Etsy. We help you understand the fees and factor them into pricing.' },
      { q: 'Do you handle orders and messages?', a: 'Order and message handling can be added through our customer support service.' },
      { q: 'How long until we see results?', a: 'Etsy search updates as listings gain views and sales, so changes take time to show. We report monthly so you can see what is moving.' }
    ],
    related: ['creative/product-photography', 'marketplace-expansion/multichannel-strategy', 'technology/shopify-development'],
    cta: 'Grow on Etsy',
    seo: {
      title: 'Etsy Shop Management & Etsy SEO | Hive Ecommerce',
      description: 'Etsy shop management with Etsy SEO, optimized listings, shop branding and Etsy Ads, built within Etsy seller policies. Grow on Etsy with Hive today.'
    },
    businessInputs: [
      'Confirm Etsy is offered at launch and which seller types Hive will accept, given Etsy’s handmade and creativity policies.'
    ]
  },
  {
    slug: 'multichannel-strategy',
    category: 'marketplace-expansion',
    approval: 'approved',
    title: 'Multichannel Strategy',
    icon: 'compass',
    short: 'Choose where to sell next, then align pricing, stock and fulfillment across channels.',
    intro: 'Grow across channels without letting them compete with each other. We help you decide which marketplaces to enter and in what order, then set the pricing rules, inventory allocation and fulfillment model that keep every channel profitable. You leave with a channel plan your whole team can follow.',
    h1: 'Multichannel ecommerce strategy that keeps every channel profitable',
    problem: {
      heading: 'Adding channels without a plan creates conflict',
      points: [
        'Prices drift between Amazon, Walmart and your own site, triggering price matching and margin loss.',
        'Stock is split across channels by guesswork, so one runs out while another sits on excess.',
        'Each channel is reported separately, so you cannot compare profit or decide where to invest.'
      ]
    },
    solution: {
      heading: 'One channel plan with shared rules for price, stock and data',
      text: 'We evaluate each channel on demand, fees, fulfillment cost and fit with your brand, then sequence them into a roadmap. Pricing and MAP policies, inventory allocation rules and fulfillment options such as Amazon Multi-Channel Fulfillment are set at the portfolio level. Reporting is unified so you compare channels on contribution margin, not just revenue.'
    },
    included: [
      { title: 'Channel assessment', text: 'Demand, fees, fulfillment cost and operational effort compared for each potential channel.' },
      { title: 'Expansion roadmap', text: 'A sequenced plan showing which channels to enter, when and with which products.' },
      { title: 'Pricing and MAP policy', text: 'Channel pricing rules and a minimum advertised price policy framework to review with your legal advisor.' },
      { title: 'Inventory allocation', text: 'Rules for splitting stock across channels and fulfillment nodes.' },
      { title: 'Fulfillment model', text: 'Comparison of FBA, Multi-Channel Fulfillment, WFS, 3PL and in-house options.' },
      { title: 'Content consistency', text: 'A plan to keep product data, images and brand messaging aligned across channels.' },
      { title: 'Unified reporting', text: 'A reporting framework that compares channels on profit, not just sales.' }
    ],
    process: [
      { title: 'Assess', text: 'We review your current channels, margins, operations and goals.' },
      { title: 'Prioritize', text: 'We score potential channels and agree a sequenced roadmap with you.' },
      { title: 'Design', text: 'We set pricing, inventory, fulfillment and content rules for the portfolio.' },
      { title: 'Activate', text: 'We hand off to channel teams, set up reporting and review progress monthly.' }
    ],
    deliverables: [
      'Channel assessment scorecard',
      'Sequenced expansion roadmap',
      'Pricing and MAP policy framework',
      'Inventory allocation rules',
      'Fulfillment model comparison',
      'Unified reporting framework',
      'Monthly progress review'
    ],
    benefits: [
      { title: 'Channels that support each other', text: 'Shared pricing and stock rules reduce conflict between marketplaces.' },
      { title: 'Investment where it counts', text: 'You compare channels on contribution margin and put resources behind the strongest.' },
      { title: 'A plan the team can run', text: 'Clear rules and owners replace channel-by-channel guesswork.' }
    ],
    expertise: ['Channel prioritization', 'MAP policy frameworks', 'Amazon Multi-Channel Fulfillment', 'Walmart Fulfillment Services', 'Inventory allocation', 'Contribution margin analysis', 'Product data management'],
    platforms: ['Amazon', 'Walmart', 'Shopify', 'TikTok Shop', 'eBay', 'Etsy', 'WooCommerce'],
    audience: ['Amazon-first brands planning their next channel', 'DTC brands adding marketplaces', 'Multichannel brands with channel conflict'],
    faqs: [
      { q: 'Which channel should we add after Amazon?', a: 'It depends on your products, margins and operations. Walmart, your own store and TikTok Shop are common next steps, and we recommend an order based on your data.' },
      { q: 'Do you enforce our MAP policy?', a: 'We help you design the framework and monitor pricing. The policy itself should be reviewed by your legal advisor, and enforcement steps are agreed with you.' },
      { q: 'What is Multi-Channel Fulfillment?', a: 'It is Amazon’s service for fulfilling orders from other channels using your FBA inventory. We compare it with other options for your volumes.' },
      { q: 'Do you manage the channels after the strategy?', a: 'Yes. Our channel services can run each marketplace, or we can hand the plan to your team.' },
      { q: 'How do you compare channel profitability?', a: 'We look at contribution margin after fees, fulfillment, advertising and returns, so channels are compared on what they actually earn.' },
      { q: 'Can you connect our systems?', a: 'Yes. Our integrations service can connect marketplaces, your store, inventory and accounting tools.' }
    ],
    related: ['walmart/onboarding', 'operations/reporting-bi', 'technology/integrations-automation'],
    cta: 'Get a Channel Plan',
    seo: {
      title: 'Multichannel Ecommerce Strategy | Hive Ecommerce',
      description: 'A multichannel ecommerce strategy that picks your next channels and aligns pricing, MAP, inventory and fulfillment across them. Get a channel plan today.'
    },
    businessInputs: [
      'Confirm whether MAP monitoring and enforcement support is offered, and which tool is used.',
      'SEO: this page targets "multichannel ecommerce strategy"; "marketplace expansion services" stays on the hub page per the IA keyword map. Validate volumes before launch.'
    ]
  }
]
