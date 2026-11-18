import type { Service } from '../../types/content'

/**
 * F. Operations & Management (`/services/operations/`)
 * Voice: calm expert operator. No invented metrics, SLAs or outcomes.
 * Anything that needs confirmation lives in `businessInputs` (never rendered).
 */
export const operationsServices: Service[] = [
  {
    slug: 'inventory-management',
    category: 'operations',
    approval: 'approved',
    title: 'Inventory & FBA Operations',
    navLabel: 'Inventory & FBA',
    icon: 'box',
    short: 'Forecasting, restock planning and FBA shipments that keep you in stock without overbuying.',
    intro: 'Stay in stock without tying up cash in slow inventory. We forecast demand by SKU, plan restocks around lead times and FBA capacity limits, and build inbound shipments that arrive on time. You get one plan that connects your advertising calendar, your suppliers and your warehouse, reviewed every week.',
    h1: 'Inventory management and FBA operations that keep you in stock',
    problem: {
      heading: 'Stockouts and overstock cost more than most brands measure',
      points: [
        'A stockout on a hero ASIN stops sales and can weaken the organic rank you spent months building. Restarting it usually takes more ad spend than staying in stock would have.',
        'Overbuying ties up cash, adds storage and aged-inventory fees, and squeezes your capacity limits for the products that actually sell.',
        'Restock decisions often live in one person’s spreadsheet. When lead times, promotions or capacity change, the plan does not change with them.'
      ]
    },
    solution: {
      heading: 'One inventory plan, connected to sales, ads and suppliers',
      text: 'We build a SKU-level forecast from your sales history, seasonality and planned promotions, then turn it into reorder points and a shipment calendar. We manage FBA capacity and inventory performance signals, create and track inbound shipments, and flag risks early. Your advertising and launch plans feed the forecast, so a big promotion never meets an empty shelf.'
    },
    included: [
      { title: 'SKU-level demand forecasting', text: 'Forecasts built from sales velocity, seasonality and your promotion calendar, refreshed on a regular cadence.' },
      { title: 'Reorder points and restock planning', text: 'Reorder quantities and dates set against supplier lead times, transit times and safety stock targets.' },
      { title: 'FBA capacity management', text: 'Ongoing review of capacity limits and inventory performance signals so space goes to the SKUs that earn it.' },
      { title: 'Inbound shipment creation', text: 'Shipment plans built in Seller Central, with labeling, box content and placement choices checked before anything ships.' },
      { title: 'Shipment tracking and reconciliation', text: 'We follow each inbound from booking to check-in and raise discrepancies so they can be claimed.' },
      { title: 'Aged and excess inventory plans', text: 'Clear options for slow stock: promotions, removals, liquidation or reallocation to another channel.' },
      { title: 'Multichannel stock allocation', text: 'Allocation rules across FBA, Walmart Fulfillment Services, your 3PL and your own store where relevant.' },
      { title: 'Supplier and forwarder coordination', text: 'Purchase order timing shared with your suppliers and freight partners so production matches the plan.' }
    ],
    process: [
      { title: 'Audit', text: 'We review your stock positions, sales history, lead times, fees and current restock process to find the biggest risks.' },
      { title: 'Model', text: 'We build the SKU-level forecast, reorder points and shipment calendar, and agree on safety stock rules with you.' },
      { title: 'Operate', text: 'We create shipments, manage capacity, track inbounds and adjust the plan as sales and lead times move.' },
      { title: 'Review', text: 'Each month we review stock health, fees and forecast accuracy with you, then refine the model for the next cycle.' }
    ],
    deliverables: [
      'Inventory health audit with prioritized risks',
      'SKU-level demand forecast and reorder point model',
      'Rolling restock and inbound shipment calendar',
      'Weekly stock position and risk summary',
      'Aged and excess inventory action list',
      'Monthly inventory review covering fees, stock health and forecast accuracy'
    ],
    benefits: [
      { title: 'Fewer stockouts on the SKUs that matter', text: 'Reorder points tied to real lead times help protect the rank and revenue of your best sellers.' },
      { title: 'Cash where it works hardest', text: 'Buying to a forecast instead of a hunch keeps less money sitting in slow inventory and storage fees.' },
      { title: 'A plan that moves with your business', text: 'Promotions, launches and supplier delays update the forecast, not just a spreadsheet nobody opens.' },
      { title: 'Time back for your team', text: 'Shipment creation and tracking run on a schedule, so founders stop living inside the restock report.' }
    ],
    expertise: [
      'FBA capacity limits',
      'Inventory performance signals',
      'Demand forecasting',
      'Inbound shipment planning',
      'Safety stock modeling',
      'Aged inventory and storage fees',
      'Walmart Fulfillment Services',
      '3PL and prep center coordination'
    ],
    platforms: ['Amazon Seller Central (FBA)', 'Walmart Seller Center (WFS)', 'Shopify', '3PL and prep center portals'],
    audience: [
      'Amazon FBA brands with growing catalogs and lean teams',
      'Multichannel brands sharing stock across marketplaces and their own store',
      'Established sellers who want to outsource day-to-day operations'
    ],
    faqs: [
      { q: 'Do you need access to our Seller Central account?', a: 'Yes. We work through a user permission you control, limited to the inventory, shipment and reporting areas we need. You can change or remove access at any time.' },
      { q: 'Which inventory planning tools do you use?', a: 'We work in Seller Central and in the planning or forecasting tools you already use where possible. If you do not have one, we recommend an approach that fits your catalog size and budget before anything is purchased.' },
      { q: 'Do you handle physical warehousing or prep?', a: 'We coordinate with your prep centers, 3PLs and freight forwarders. Physical handling stays with those partners, and we make sure their work matches the plan.' },
      { q: 'How do you handle FBA capacity limits?', a: 'We review your limits and inventory performance signals regularly, prioritize space for the SKUs that earn it, and plan removals or promotions for slow stock before limits become a problem.' },
      { q: 'Can you work with our existing suppliers and forwarders?', a: 'Yes. We share the restock calendar with your current partners and align purchase order timing with their lead times. We can also connect you with our sourcing and supply chain services if you need new partners.' },
      { q: 'Is this a monthly service or a one-off project?', a: 'Most brands use it as an ongoing monthly service, because inventory planning only works when it is maintained. A one-off audit and forecast model is also available as a starting point.' }
    ],
    related: [
      'product-research-sourcing/supply-chain',
      'amazon/reimbursements',
      'operations/reporting-bi',
      'marketplace-expansion/multichannel-strategy',
      'amazon/account-management'
    ],
    cta: 'Fix Your Inventory Planning',
    seo: {
      title: 'FBA Inventory Management Services | Hive Ecommerce',
      description: 'FBA inventory management that keeps your best sellers in stock: SKU forecasts, restock plans, capacity and inbound shipments. Get a free inventory review.'
    },
    businessInputs: [
      'Confirm which inventory planning or forecasting tools Hive uses or licenses (if any) and whether clients pay for them.',
      'Confirm whether Hive creates inbound shipments directly or only plans them for the client team.',
      'Confirm partner prep centers, 3PLs and freight forwarders that can be named publicly, if any.',
      'Confirm whether Walmart Fulfillment Services and Shopify stock allocation are in scope at launch.'
    ]
  },
  {
    slug: 'customer-support',
    category: 'operations',
    approval: 'approved',
    title: 'Order & Customer Support Management',
    navLabel: 'Customer Support',
    icon: 'headset',
    short: 'Policy-safe handling of buyer messages, returns and claims by a trained team.',
    intro: 'Answer every buyer quickly and stay inside marketplace rules while you do it. Our team handles buyer messages, returns, A-to-z claims and feedback monitoring across your marketplaces, using response templates and escalation rules you approve. You keep the customer experience consistent, protect your account health metrics and get your inbox back.',
    h1: 'Marketplace customer support that protects your account health',
    problem: {
      heading: 'Slow or careless replies show up in your account health',
      points: [
        'Marketplaces track response times and order defects. Missed messages and unmanaged claims can affect account health long before anyone notices.',
        'Review and feedback requests have strict rules. Well-meant messages that incentivize or steer reviews can put listings at risk.',
        'Support is often split between a founder, a freelancer and a shared inbox, so tone, refund decisions and product answers vary from day to day.'
      ]
    },
    solution: {
      heading: 'A trained support team working from your playbook',
      text: 'We build a support playbook with you: approved templates, refund and replacement rules, and clear escalation paths for product, safety or legal questions. Our team then handles buyer messages, returns and claims across your marketplaces within agreed hours. Recurring issues are logged and shared, so your product, listing and packaging teams can fix the cause, not just the ticket.'
    },
    included: [
      { title: 'Buyer message management', text: 'Timely, accurate replies to pre-sale and post-sale questions across your marketplace inboxes.' },
      { title: 'Returns and refunds handling', text: 'Return requests processed against the refund and replacement rules you approve.' },
      { title: 'A-to-z and chargeback responses', text: 'Claim responses prepared with order evidence and submitted within marketplace deadlines.' },
      { title: 'Feedback and review monitoring', text: 'Daily monitoring of seller feedback and product reviews, with policy-compliant responses and removal requests where eligible.' },
      { title: 'Support playbook and templates', text: 'A written playbook covering tone, templates, escalation paths and approval limits.' },
      { title: 'Escalation management', text: 'Safety, legal and high-value issues routed to your named contact quickly, with full context.' },
      { title: 'Voice-of-customer reporting', text: 'Recurring complaints and questions grouped by product and theme, so you can fix root causes.' }
    ],
    process: [
      { title: 'Onboard', text: 'We review your current inboxes, metrics and policies, and agree on hours, languages and approval limits.' },
      { title: 'Build the playbook', text: 'We write templates, refund rules and escalation paths with you, then test them on real tickets.' },
      { title: 'Run support', text: 'Our team handles messages, returns and claims each day and escalates anything outside the playbook.' },
      { title: 'Improve', text: 'Monthly reports show volumes, response performance and recurring issues, with recommended fixes.' }
    ],
    deliverables: [
      'Support audit covering response metrics and open issues',
      'Written support playbook with approved templates',
      'Escalation matrix with named contacts',
      'Daily inbox, returns and claims handling',
      'Monthly support report with response performance and volumes',
      'Voice-of-customer summary with recommended product and listing fixes'
    ],
    benefits: [
      { title: 'Protected account health', text: 'Timely replies and managed claims help keep the metrics marketplaces watch in good standing.' },
      { title: 'Consistent customer experience', text: 'Every buyer gets the same tone and the same rules, whichever marketplace they bought on.' },
      { title: 'Insight you can act on', text: 'Recurring complaints become a clear list of product, listing and packaging improvements.' },
      { title: 'Your inbox, handled', text: 'Founders and operators stop starting the day in buyer messages.' }
    ],
    expertise: [
      'Amazon Buyer-Seller Messaging',
      'A-to-z Guarantee claims',
      'Chargeback responses',
      'Review and feedback policies',
      'Order defect rate management',
      'Walmart Seller Center cases',
      'Support playbooks and escalation'
    ],
    platforms: ['Amazon Seller Central', 'Walmart Seller Center', 'TikTok Shop Seller Center', 'eBay', 'Shopify and helpdesk tools'],
    audience: [
      'Marketplace brands with growing order volumes and no dedicated support team',
      'Multichannel brands that want one consistent support standard',
      'Established sellers outsourcing day-to-day operations'
    ],
    faqs: [
      { q: 'What hours do you cover?', a: 'Coverage hours and response targets are agreed during onboarding and written into your playbook, based on your order volume and the marketplaces you sell on.' },
      { q: 'Do you request reviews from customers?', a: 'We only use methods each marketplace allows, such as Amazon’s Request a Review feature. We never offer incentives or ask only happy customers for reviews.' },
      { q: 'Who decides on refunds and replacements?', a: 'You do. We agree on approval limits up front. Anything above those limits, or outside the playbook, is escalated to your named contact before we act.' },
      { q: 'Can you handle product safety or legal complaints?', a: 'We recognize and escalate them immediately to you with full context. Decisions on safety, legal or regulatory matters stay with your team and your qualified advisers.' },
      { q: 'Can you work inside our helpdesk tool?', a: 'Yes, where possible we work in the helpdesk you already use. If you do not have one, we can recommend options that fit your channels and volume.' }
    ],
    related: [
      'amazon/account-health',
      'operations/dedicated-specialist',
      'amazon/listing-optimization',
      'operations/reporting-bi',
      'amazon/account-management'
    ],
    cta: 'Outsource Support',
    seo: {
      title: 'Ecommerce Customer Support Outsourcing | Hive Ecommerce',
      description: 'Outsourced marketplace customer support: buyer messages, returns, A-to-z claims and feedback monitoring, handled within the rules. Talk to Hive today.'
    },
    businessInputs: [
      'Confirm support coverage hours, time zones and any weekend coverage.',
      'Confirm supported languages for buyer communication.',
      'Confirm response-time targets (SLAs) Hive is willing to commit to in contracts.',
      'Confirm helpdesk tools the team is trained on (for example Gorgias, Zendesk, eDesk).',
      'Confirm whether TikTok Shop, eBay and Shopify support are in scope at launch.'
    ]
  },
  {
    slug: 'reporting-bi',
    category: 'operations',
    approval: 'approved',
    title: 'Reporting & Business Intelligence',
    navLabel: 'Reporting & BI',
    icon: 'dashboard',
    short: 'One dashboard for profit, TACoS and inventory across every channel you sell on.',
    intro: 'See what is actually making you money. We bring your marketplace, advertising and store data into one set of dashboards built around profit, not vanity metrics. You get contribution margin by product, TACoS by channel and inventory health in one place, with a monthly review that turns the numbers into decisions.',
    h1: 'Ecommerce reporting and business intelligence built around profit',
    problem: {
      heading: 'More data than ever, and still no clear answer',
      points: [
        'Each marketplace, ad console and store has its own reports. Nobody has time to stitch them together every week, so decisions get made on partial numbers.',
        'Ad reports show ACoS and ROAS but miss fees, returns and landed costs. A campaign can look healthy while the product loses money.',
        'Leadership asks simple questions, like which SKUs to scale and which to cut, and the answer takes days to assemble.'
      ]
    },
    solution: {
      heading: 'One source of truth for profit across every channel',
      text: 'We map your data sources, agree on metric definitions with you, and build dashboards that combine sales, advertising, fees, returns and product costs. Every view answers a business question: where profit comes from, where spend is wasted and where stock is at risk. Data refreshes on a schedule, and a monthly review walks you through what changed and what to do next.'
    },
    included: [
      { title: 'Data source mapping', text: 'An inventory of every marketplace, ad account, store and spreadsheet that feeds your numbers.' },
      { title: 'Metric definitions', text: 'Agreed definitions for revenue, contribution margin, TACoS and returns, so every report means the same thing.' },
      { title: 'Profit and unit economics dashboard', text: 'Contribution margin by SKU, brand and channel after fees, ad spend, returns and landed costs.' },
      { title: 'Advertising performance views', text: 'ACoS, TACoS and ROAS side by side with organic sales, by channel and by campaign type.' },
      { title: 'Inventory health views', text: 'Days of cover, aged stock and restock risks alongside sales trends.' },
      { title: 'Cohort and customer views', text: 'Repeat purchase and cohort analysis where your store and marketplace data allow it.' },
      { title: 'Scheduled data refresh', text: 'Automated data pulls on an agreed schedule, with checks that flag missing or broken feeds.' },
      { title: 'Monthly business review', text: 'A walkthrough of the numbers with clear recommendations and owners.' }
    ],
    process: [
      { title: 'Discover', text: 'We list the questions you need answered, map your data sources and review the reports you use today.' },
      { title: 'Define', text: 'We agree on metric definitions, cost inputs and dashboard structure with you before building.' },
      { title: 'Build', text: 'We connect data sources, model the data and build dashboards, then check the totals against your source systems.' },
      { title: 'Review and refine', text: 'Monthly reviews turn the dashboards into decisions, and we adjust views as your questions change.' }
    ],
    deliverables: [
      'Data source map and metric definitions document',
      'Profit and unit economics dashboard by SKU and channel',
      'Advertising and organic performance dashboard',
      'Inventory health dashboard',
      'Automated data refresh with data quality checks',
      'Monthly business review with recommendations'
    ],
    benefits: [
      { title: 'Decisions based on profit', text: 'See contribution margin, not just revenue and ACoS, before you scale a product or a campaign.' },
      { title: 'One version of the truth', text: 'Agreed definitions end debates about whose spreadsheet is right.' },
      { title: 'Answers in minutes, not days', text: 'Common leadership questions are answered by a dashboard, not a manual export.' },
      { title: 'Problems spotted earlier', text: 'Falling margins, rising spend or thin stock show up in the weekly view, not the quarterly post-mortem.' }
    ],
    expertise: [
      'TACoS and contribution margin',
      'Unit economics modeling',
      'Amazon Business Reports',
      'Amazon Ads reporting',
      'Walmart Seller Center reports',
      'Shopify analytics',
      'Looker Studio and Power BI',
      'Data modeling and validation'
    ],
    platforms: ['Amazon Seller Central', 'Amazon Ads', 'Walmart Seller Center', 'Walmart Connect', 'Shopify', 'TikTok Shop', 'Google Sheets'],
    audience: [
      'Scaling marketplace brands that need profit visibility by SKU',
      'Multichannel brands with data spread across marketplaces and their own store',
      'Founders and finance leads preparing for growth, investment or hiring decisions'
    ],
    faqs: [
      { q: 'Which BI tools do you build in?', a: 'We build in the tool that fits your team, often one you already use. We confirm the tool, licensing and data access during discovery, before any build starts.' },
      { q: 'Where do product costs come from?', a: 'From you. We set up a simple cost input sheet for landed costs and other inputs, and we flag SKUs where cost data is missing so margins are never estimated silently.' },
      { q: 'Will our numbers match Seller Central exactly?', a: 'We reconcile totals against source systems and document any known differences, such as timing of fees or returns. Where numbers differ, you will know why.' },
      { q: 'Who owns the dashboards and data?', a: 'You do. Dashboards and data connections are set up in accounts you own or can take over, so your reporting stays with you.' },
      { q: 'Can this replace our existing reports?', a: 'Often, yes. We review the reports you use today and either fold them into the new dashboards or recommend retiring them.' },
      { q: 'Is this only for Amazon sellers?', a: 'No. We work with Amazon, Walmart, TikTok Shop and Shopify data. The goal is one view across every channel you sell on.' }
    ],
    related: [
      'operations/inventory-management',
      'amazon/ppc-management',
      'technology/integrations-automation',
      'marketplace-expansion/multichannel-strategy',
      'amazon/account-audit'
    ],
    cta: 'See a Sample Dashboard',
    seo: {
      title: 'Ecommerce Reporting & BI Dashboards | Hive Ecommerce',
      description: 'Ecommerce reporting that shows profit, TACoS and inventory across Amazon, Walmart and Shopify in one view, with a monthly review. See a sample dashboard.'
    },
    businessInputs: [
      'Confirm the BI and visualization tools Hive builds in (for example Looker Studio, Power BI, Tableau) and who pays for licenses.',
      'Confirm data connectors or pipeline tools used and whether client data is stored in Hive-owned or client-owned accounts.',
      'Prepare an anonymized sample dashboard to support the CTA, with no real client data.',
      'Confirm data refresh frequency Hive can support.'
    ]
  },
  {
    slug: 'dedicated-specialist',
    category: 'operations',
    approval: 'approved',
    title: 'Dedicated Marketplace Specialist',
    navLabel: 'Dedicated Specialist',
    icon: 'user',
    short: 'A trained, full-time marketplace specialist embedded in your team and managed by Hive.',
    intro: 'Add a full-time marketplace specialist to your team without the hiring risk. We match you with a trained specialist who works your hours, your tools and your priorities, while Hive handles training, quality checks and backup cover. You get a dedicated person and the support of a wider team behind them.',
    h1: 'A dedicated marketplace specialist for your ecommerce team',
    problem: {
      heading: 'Hiring for marketplace operations is slow and risky',
      points: [
        'Finding someone who already knows Seller Central, listings and marketplace policies takes time, and a bad hire costs more than the salary.',
        'Freelancers and general virtual assistants often lack marketplace training, so the work needs constant checking.',
        'When one person holds all the knowledge, a resignation or sick week can stall operations.'
      ]
    },
    solution: {
      heading: 'A specialist who is yours, with a team behind them',
      text: 'We select a specialist whose skills match your needs, train them on your catalog and processes, and embed them in your daily workflow. They work from documented procedures, report on a set cadence and have direct access to Hive strategists when questions go beyond their role. If they are away, a trained backup steps in, and your process documentation stays with you.'
    },
    included: [
      { title: 'Role scoping', text: 'We define the tasks, tools, hours and success measures for the role with you before matching.' },
      { title: 'Specialist matching', text: 'A specialist selected for the skills your role needs, such as catalog work, operations or advertising support.' },
      { title: 'Onboarding and training', text: 'Training on your brand, catalog, tools and procedures before daily work begins.' },
      { title: 'Documented procedures', text: 'Standard operating procedures written for recurring tasks, kept in a space you own.' },
      { title: 'Quality review', text: 'Regular checks on the specialist’s work by a Hive lead, with feedback and coaching.' },
      { title: 'Strategist access', text: 'Escalation to Hive’s advertising, listing and account health specialists when tasks need deeper expertise.' },
      { title: 'Backup cover', text: 'A trained backup during planned leave and absences, so work keeps moving.' }
    ],
    process: [
      { title: 'Scope', text: 'We map the tasks, tools, hours and priorities for the role and agree on how success is measured.' },
      { title: 'Match', text: 'We select a specialist with the right skills and introduce them to you before they start.' },
      { title: 'Onboard', text: 'The specialist learns your catalog, tools and processes, and we document procedures as they go.' },
      { title: 'Manage', text: 'Hive reviews quality, handles coaching and cover, and meets with you regularly to adjust priorities.' }
    ],
    deliverables: [
      'Role scope with tasks, hours and success measures',
      'Matched, trained full-time specialist',
      'Standard operating procedures for recurring tasks',
      'Daily or weekly task log, as agreed',
      'Regular quality review with a Hive lead',
      'Backup cover plan for leave and absences'
    ],
    benefits: [
      { title: 'Capacity without the hiring cycle', text: 'Add marketplace skills to your team without running a recruitment process yourself.' },
      { title: 'Managed quality', text: 'A Hive lead reviews the work, so you are not the only one checking it.' },
      { title: 'Knowledge that stays with you', text: 'Documented procedures mean the work does not depend on one person’s memory.' },
      { title: 'Expert backup on hand', text: 'Your specialist can call on Hive strategists when a task needs deeper expertise.' }
    ],
    expertise: [
      'Seller Central operations',
      'Catalog and listing management',
      'Inventory and shipment tasks',
      'Buyer messaging',
      'Advertising support tasks',
      'Standard operating procedures',
      'Walmart Seller Center'
    ],
    platforms: ['Amazon Seller Central', 'Walmart Seller Center', 'Shopify', 'TikTok Shop Seller Center', 'Your project management and communication tools'],
    audience: [
      'Growing brands that need full-time marketplace capacity',
      'Established sellers replacing or supporting in-house operations staff',
      'Agencies of record or in-house teams that need reliable execution support'
    ],
    faqs: [
      { q: 'Is the specialist a Hive employee or ours?', a: 'The specialist is engaged and managed by Hive and works dedicated to your account. Employment, payroll and training stay with Hive.' },
      { q: 'What hours will the specialist work?', a: 'Working hours and overlap with your team are agreed during scoping. We match specialists to the schedule your role needs.' },
      { q: 'What tasks can a specialist handle?', a: 'Typical tasks include catalog updates, listing fixes, inventory and shipment work, buyer messages, reporting and advertising support. Strategy and complex cases are supported by Hive leads.' },
      { q: 'What happens if the specialist is not the right fit?', a: 'Tell us. We review the issue with you, adjust training or priorities, and replace the specialist if needed, with documented procedures to shorten the handover.' },
      { q: 'How do we communicate with the specialist?', a: 'Directly, in the tools your team already uses, such as Slack, email or your project management platform.' },
      { q: 'How is data access handled?', a: 'The specialist uses individual user permissions you control, limited to the areas their role needs. You can change or remove access at any time.' }
    ],
    related: [
      'amazon/account-management',
      'operations/customer-support',
      'operations/inventory-management',
      'amazon/listing-optimization'
    ],
    cta: 'Hire a Specialist',
    seo: {
      title: 'Dedicated Amazon & Marketplace Specialist | Hive Ecommerce',
      description: 'Add a trained, full-time marketplace specialist to your team. Hive handles matching, training, quality reviews and backup cover. Tell us about your role.'
    },
    businessInputs: [
      'Business decision required: confirm Hive will offer this service at launch (replaces the "Hire VA" offer).',
      'Confirm employment model (Hive employees or contractors), specialist locations and working-hour coverage.',
      'Confirm notice periods, replacement policy and minimum engagement terms.',
      'Confirm the training program and how specialist quality is reviewed.',
      'Confirm languages spoken by specialists.'
    ]
  }
]
