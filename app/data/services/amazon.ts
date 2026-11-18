import type { Service } from '../../types/content'

export const amazonServices: Service[] = [
  {
    slug: 'account-management',
    category: 'amazon',
    approval: 'approved',
    title: 'Amazon Account Management',
    navLabel: 'Account Management',
    icon: 'dashboard',
    short: 'One accountable team runs your Seller Central, from strategy to daily execution.',
    intro: 'Get your week back and a clear plan for growth. A named strategist and a team of specialists run your Seller Central account end to end: advertising, listings, catalog, inventory signals and account health. You get a 90-day plan, a weekly action log and a monthly business review focused on profit.',
    h1: 'Amazon account management agency for brands that want one accountable team',
    problem: {
      heading: 'Your Amazon account needs an owner, not more tasks',
      points: [
        'You spend your week inside Seller Central fixing listings, checking ads and chasing support cases instead of growing the brand.',
        'Freelancers and tools each handle one piece. Nobody connects advertising, listings, inventory and account health into one plan.',
        'Reports arrive full of numbers but say little about what changed, why it matters or what happens next.'
      ]
    },
    solution: {
      heading: 'A dedicated team working from one growth plan',
      text: 'We start with a full audit of your account, then agree a 90-day growth plan with clear priorities and targets. Your strategist owns that plan and coordinates specialists in advertising, content and operations. Every week you see what we changed and why. Every month we review results against profit, not just sales.'
    },
    included: [
      { title: 'Growth strategy', text: 'A 90-day plan with priorities, targets and owners, refreshed each quarter.' },
      { title: 'Advertising management', text: 'Sponsored Products, Sponsored Brands and Sponsored Display managed against your TACoS and margin targets.' },
      { title: 'Listing and catalog care', text: 'Copy, attributes, variations and listing fixes kept accurate and optimized.' },
      { title: 'Inventory signals', text: 'Restock alerts, capacity limits and stranded inventory flagged before they hurt sales.' },
      { title: 'Account health monitoring', text: 'Regular checks of your Account Health dashboard with fast triage of new issues.' },
      { title: 'Competitor tracking', text: 'Pricing, content and share-of-search changes from key competitors reviewed regularly.' },
      { title: 'Promotions calendar', text: 'Deals, coupons and seasonal events planned around inventory and margin.' },
      { title: 'Reporting and reviews', text: 'Weekly action logs and monthly business reviews written in plain language.' }
    ],
    process: [
      { title: 'Audit', text: 'We review your advertising, listings, catalog, inventory and account health to find the biggest gaps and quickest wins.' },
      { title: 'Architect', text: 'We agree a 90-day growth plan with you, including targets, priorities and how we’ll measure progress.' },
      { title: 'Activate', text: 'Your team executes the plan week by week and records every change in a shared action log.' },
      { title: 'Amplify', text: 'Each month we review results, double down on what works and adjust the plan for the next quarter.' }
    ],
    deliverables: [
      'Onboarding audit across advertising, listings, catalog and account health',
      '90-day growth plan with a quarterly refresh',
      'Weekly action log showing what changed and why',
      'Monthly business review covering sales, TACoS and profit drivers',
      'Ongoing account-health monitoring with issue escalation',
      'Catalog maintenance and listing fixes'
    ],
    benefits: [
      { title: 'One accountable owner', text: 'A named strategist owns your plan, so you always know who to ask and who is responsible.' },
      { title: 'Fewer fires', text: 'Regular monitoring catches suppressed listings, inventory issues and policy warnings early.' },
      { title: 'Profit-focused decisions', text: 'Every recommendation is weighed against margin and TACoS, not just top-line sales.' },
      { title: 'Time back for founders', text: 'You spend less time inside Seller Central and more time on product and brand.' }
    ],
    expertise: ['Seller Central', 'Amazon Ads', 'Brand Analytics', 'Search Query Performance', 'Business Reports', 'Account Health dashboard', 'FBA Capacity Limits', 'Helium 10'],
    platforms: ['Amazon Seller Central', 'Amazon Ads'],
    audience: ['Scaling private-label brands', 'Multi-channel DTC brands selling on Amazon', 'Established sellers outsourcing day-to-day management'],
    faqs: [
      { q: 'What does Amazon account management include?', a: 'It covers the ongoing work of running your Seller Central account: strategy, advertising, listings, catalog upkeep, inventory signals, account health and reporting. The exact scope is agreed after your audit.' },
      { q: 'Who will I work with day to day?', a: 'You work with a named strategist who owns your plan. They coordinate specialists in advertising, content and operations and are your main point of contact.' },
      { q: 'How often will we hear from you?', a: 'You get a weekly update with the action log and a monthly business review. Urgent account issues are flagged as soon as we find them.' },
      { q: 'Do you work with Vendor Central accounts?', a: 'Our managed service is built around Seller Central. If you sell through Vendor Central, tell us during your audit and we’ll confirm what support we can offer.' },
      { q: 'How is pricing structured?', a: 'Pricing is tailored to your catalog size, channels and scope. You’ll receive a written proposal after your audit, before any work begins.' },
      { q: 'Do I keep control of my account?', a: 'Yes. You own your account, campaigns, content and data. We work through user permissions that you grant and can change at any time.' }
    ],
    related: ['amazon/ppc-management', 'amazon/listing-optimization', 'operations/reporting-bi'],
    cta: 'Get a Free Amazon Account Audit',
    seo: {
      title: 'Amazon Account Management Agency | Hive Ecommerce',
      description: 'A dedicated Amazon account management team for strategy, PPC, listings and account health, with transparent weekly reporting. Book a free audit.'
    },
    businessInputs: [
      'Confirm team structure (named strategist plus specialists) and client-to-strategist ratio.',
      'Confirm Vendor Central capability, or keep the FAQ wording as is.',
      'Confirm marketplaces covered (US, CA, UK, EU, AU).',
      'Confirm pricing model (retainer, % of sales, hybrid) and minimum term/notice period.',
      'Confirm reporting tools and response-time SLA for urgent account issues.'
    ]
  },
  {
    slug: 'ppc-management',
    category: 'amazon',
    approval: 'approved',
    title: 'Amazon PPC Management',
    navLabel: 'PPC Management',
    icon: 'target',
    short: 'Profit-first Amazon Ads management across Sponsored Products, Brands and Display.',
    intro: 'Cut wasted spend and grow sales you can actually keep. We rebuild your Amazon Ads around margin and TACoS targets, then manage bids, keywords and budgets every week. You see exactly what changed and how advertising connects to organic rank and profit.',
    h1: 'Amazon PPC management services built around profit, not just ACoS',
    problem: {
      heading: 'Ad spend keeps climbing, but profit doesn’t follow',
      points: [
        'Campaigns have grown without a clear structure, so spend leaks into broad, irrelevant and duplicate terms.',
        'ACoS looks acceptable on paper, but nobody connects ad costs to contribution margin or total sales.',
        'Automated rules run without human review, and budgets run out before the best hours of the day.'
      ]
    },
    solution: {
      heading: 'A campaign structure built around your margins',
      text: 'We set targets from your unit economics, then restructure campaigns so every keyword has a clear role: research, ranking or profit. We harvest winning search terms, cut waste with negative keywords and adjust bids, placements and budgets weekly. Tools handle the repetitive work. Strategy stays with people.'
    },
    included: [
      { title: 'Account structure', text: 'Campaigns organized by product, match type and goal so data stays clean and controllable.' },
      { title: 'Keyword harvesting', text: 'Converting search terms are promoted into exact-match campaigns on a regular schedule.' },
      { title: 'Negative keyword hygiene', text: 'Irrelevant and unprofitable terms are blocked to protect your budget.' },
      { title: 'Bid and placement optimization', text: 'Bids and placement adjustments tuned against your target ACoS and TACoS.' },
      { title: 'Budget pacing and dayparting', text: 'Budgets spread across the day and month so campaigns stay live when shoppers buy.' },
      { title: 'Sponsored Brands and Display', text: 'Brand, video and audience campaigns used where they support your goals.' },
      { title: 'Tool-assisted automation', text: 'Rules and bulk operations for repetitive tasks, always reviewed by a specialist.' },
      { title: 'Organic rank tracking', text: 'Ad activity tracked against organic rank for your priority keywords.' }
    ],
    process: [
      { title: 'Audit', text: 'We review your campaigns, search terms and spend to find waste, gaps and structural problems.' },
      { title: 'Architect', text: 'We set profit-based targets and design a new campaign structure with clear roles for every keyword.' },
      { title: 'Activate', text: 'We rebuild campaigns, migrate proven keywords and start a weekly optimization cycle.' },
      { title: 'Amplify', text: 'We scale budgets into profitable campaigns and test new formats as performance data grows.' }
    ],
    deliverables: [
      'Full PPC audit with prioritized fixes',
      'Campaign restructure plan and build',
      'Documented bid and automation rules',
      'Weekly optimization log',
      'Monthly performance report covering ACoS, TACoS, ROAS and contribution margin',
      'Keyword and search-term harvesting reports'
    ],
    benefits: [
      { title: 'Less wasted spend', text: 'Negative keywords, clean structure and regular reviews keep budget on terms that convert.' },
      { title: 'A clear link to organic growth', text: 'You see how advertising supports organic rank, not just paid sales.' },
      { title: 'Predictable scaling', text: 'Budgets grow where the numbers support it, based on targets you’ve agreed.' }
    ],
    expertise: ['Sponsored Products', 'Sponsored Brands', 'Sponsored Brands Video', 'Sponsored Display', 'Search term reports', 'Bulk operations', 'Brand Analytics', 'Amazon Marketing Stream'],
    platforms: ['Amazon Ads', 'Amazon Seller Central'],
    audience: ['Scaling private-label brands', 'Multi-channel brands with Amazon ad spend', 'Sellers unhappy with rising ACoS'],
    faqs: [
      { q: 'What is the difference between ACoS and TACoS?', a: 'ACoS compares ad spend to ad-attributed sales. TACoS compares ad spend to your total sales, including organic. TACoS shows whether advertising is helping your whole business grow, which is why we report both.' },
      { q: 'Will you rebuild my existing campaigns?', a: 'Only where it helps. We keep proven keywords and data, then restructure the parts that are wasting spend or hiding performance.' },
      { q: 'Do you use PPC software?', a: 'Yes. We use tools for bid automation and reporting, but a specialist reviews every rule and change. Software supports the strategy. It doesn’t replace it.' },
      { q: 'Do you manage Amazon DSP?', a: 'Our core service covers Sponsored Products, Sponsored Brands and Sponsored Display. If DSP fits your goals, we’ll discuss it during your audit and confirm scope in writing.' },
      { q: 'How soon will I see changes?', a: 'You’ll see changes in your account from the first week, recorded in the optimization log. How results move depends on your category, competition and starting point, so we set expectations after your audit.' },
      { q: 'Is my ad budget included in your fee?', a: 'No. Your ad spend is paid directly to Amazon from your account. Our management fee is separate and agreed in your proposal.' }
    ],
    related: ['amazon/listing-optimization', 'amazon/account-audit', 'creative/listing-images'],
    cta: 'Get a Free PPC Audit',
    seo: {
      title: 'Amazon PPC Management Services | Hive Ecommerce',
      description: 'Amazon PPC management focused on profit, not just ACoS. Campaign restructures, bid optimization and transparent reporting. Get a free PPC audit.'
    },
    businessInputs: [
      'Confirm Amazon DSP capability and whether it is offered in-house or via partner.',
      'Confirm PPC tools used (e.g., Helium 10 Adtomic, Perpetua, Pacvue, in-house scripts) before naming any publicly.',
      'Confirm pricing model (flat fee, % of ad spend, hybrid) and minimum ad spend, if any.',
      'Confirm whether Amazon Marketing Stream / API-level work is actually used.'
    ]
  },
  {
    slug: 'listing-optimization',
    category: 'amazon',
    approval: 'approved',
    title: 'Amazon SEO & Listing Optimization',
    navLabel: 'Listing Optimization',
    icon: 'search',
    short: 'Keyword-led listings that rank and convert, from titles to backend search terms.',
    intro: 'Turn more search traffic into sales. We research the terms your customers actually use, then write titles, bullets, descriptions and backend fields that help Amazon understand your product and help shoppers choose it. We also fix suppressed listings, category errors and broken variations.',
    h1: 'Amazon listing optimization that helps your products get found and chosen',
    problem: {
      heading: 'Good products, hidden by weak listings',
      points: [
        'Titles and bullets were written once at launch and never updated as search behavior and competitors changed.',
        'Missing attributes and wrong categories limit where your product appears in search and filters.',
        'Suppressed listings, broken variations and inactive ASINs quietly cost sales until someone notices.'
      ]
    },
    solution: {
      heading: 'Research-led copy that ranks and converts',
      text: 'We build a keyword map for each product from search data, competitor listings and your own advertising reports. Then we write copy that places priority terms naturally and answers real buyer questions. Backend terms and attributes are completed, and we track rank for priority keywords after changes go live.'
    },
    included: [
      { title: 'Search-term research', text: 'Keyword discovery from Amazon search data, Brand Analytics and your ad reports.' },
      { title: 'Competitor gap analysis', text: 'A review of top competitor listings to find missing terms, claims and angles.' },
      { title: 'Conversion copywriting', text: 'Titles, bullets and descriptions written to rank and to persuade.' },
      { title: 'Backend search terms', text: 'Hidden search fields completed with relevant terms that don’t fit in visible copy.' },
      { title: 'Attribute completion', text: 'Category attributes filled accurately so your product appears in filters and refinements.' },
      { title: 'Variation structure', text: 'Parent-child relationships set up or repaired so reviews and traffic are shared correctly.' },
      { title: 'Listing fixes', text: 'Suppressed, inactive or miscategorized listings diagnosed and resolved.' },
      { title: 'Rank tracking', text: 'Organic rank monitored for priority keywords after updates go live.' }
    ],
    process: [
      { title: 'Research', text: 'We gather search, competitor and advertising data and build a keyword map for each product.' },
      { title: 'Write', text: 'We draft titles, bullets, descriptions and backend terms, and share them with you for review.' },
      { title: 'Publish', text: 'We upload approved content, complete attributes and fix any listing errors.' },
      { title: 'Measure', text: 'We track rank and conversion data and refine copy where the numbers point to it.' }
    ],
    deliverables: [
      'Keyword map for each product',
      'Optimized title, bullets and description for each ASIN',
      'Backend search term file',
      'Attribute and category audit',
      'Listing error and suppression fix log',
      '30-day and 60-day rank snapshots'
    ],
    benefits: [
      { title: 'More qualified traffic', text: 'Your listings show up for the terms real buyers use.' },
      { title: 'Higher conversion potential', text: 'Copy that answers buyer questions gives shoppers a reason to choose you.' },
      { title: 'Better ad efficiency', text: 'Relevant listings support better ad relevance and help your PPC budget go further.' },
      { title: 'Cleaner catalog', text: 'Fixed attributes, categories and variations reduce suppressions and errors.' }
    ],
    expertise: ['Brand Analytics', 'Search Query Performance', 'Backend search terms', 'Category style guides', 'Parent-child variations', 'Flat file uploads', 'Helium 10', 'Rufus-ready product data'],
    platforms: ['Amazon Seller Central'],
    audience: ['Scaling private-label brands', 'New brands preparing to launch', 'Sellers with suppressed or underperforming listings', 'Multi-channel brands entering Amazon'],
    faqs: [
      { q: 'What is Amazon listing optimization?', a: 'It is the process of improving your titles, bullets, descriptions, backend terms and attributes so Amazon shows your product for relevant searches and shoppers have the information they need to buy.' },
      { q: 'Can you promise a specific ranking?', a: 'No. Amazon’s ranking depends on many factors, including sales history, price, reviews and competition. We improve the factors you control and track rank so you can see what moved.' },
      { q: 'Will I approve the copy before it goes live?', a: 'Yes. You review every draft before we publish, and you can request edits.' },
      { q: 'Do you fix suppressed or inactive listings?', a: 'Yes. Listing fixes are included. We diagnose the cause, correct the data and work with Seller Support where needed.' },
      { q: 'Do you also design listing images and A+ Content?', a: 'Our creative team handles images, A+ Content and Brand Stores as separate services, planned from the same keyword research.' },
      { q: 'How often should listings be updated?', a: 'Review priority listings at least each quarter, and sooner when search trends, competitors or your product change.' }
    ],
    related: ['creative/listing-images', 'creative/a-plus-content', 'amazon/ppc-management'],
    cta: 'Request a Listing Review',
    seo: {
      title: 'Amazon Listing Optimization & SEO Services | Hive Ecommerce',
      description: 'Amazon listing optimization built on keyword research and conversion copy. Titles, bullets, backend terms and attributes. Request a free listing review.'
    },
    businessInputs: [
      'Confirm pricing model (per ASIN, per batch, or included in retainer).',
      'Confirm number of revision rounds per listing.',
      'Confirm turnaround time per ASIN batch before publishing any timeline.'
    ]
  },
  {
    slug: 'product-launch',
    category: 'amazon',
    approval: 'approved',
    title: 'Amazon Product Launch',
    navLabel: 'Product Launch',
    icon: 'rocket',
    short: 'A structured 90-day launch plan for early sales, compliant reviews and rank.',
    intro: 'Give your new product a focused start. We plan your Amazon launch in clear phases: listing and creative readiness, compliant early-review programs, phased advertising and promotions. You get a 90-day roadmap, rank milestones to watch and a weekly launch report.',
    h1: 'Amazon product launch services with a clear 90-day plan',
    problem: {
      heading: 'Most launches lose momentum in the first weeks',
      points: [
        'Products go live before the listing, images and keyword research are ready, and first impressions are hard to undo.',
        'Advertising starts too broad or too timid, burning budget without building relevance.',
        'Early reviews are slow to arrive, and some sellers turn to tactics that put their account at risk.'
      ]
    },
    solution: {
      heading: 'A phased launch that builds relevance step by step',
      text: 'We check that your listing, creative and inventory are ready before launch day. Then we run advertising in phases, from discovery to ranking to profit, alongside coupons and promotions where they make sense. Early reviews come only from Amazon-approved programs such as Vine. Every week you see progress against agreed milestones.'
    },
    included: [
      { title: 'Launch readiness review', text: 'Listing, creative, pricing and inventory checked against a pre-launch checklist.' },
      { title: 'Keyword and rank targets', text: 'Priority keywords chosen and rank milestones set for the launch window.' },
      { title: 'Phased PPC plan', text: 'Discovery, ranking and profit phases with clear budgets and exit criteria.' },
      { title: 'Amazon Vine guidance', text: 'Advice on enrollment and unit counts for Amazon’s own early-review program.' },
      { title: 'Coupons and promotions', text: 'Launch offers planned around margin and visibility goals.' },
      { title: 'External traffic options', text: 'Options for sending traffic from social, email or creators, with Amazon Attribution tracking.' },
      { title: 'Weekly launch reporting', text: 'Sales, rank, ad metrics and review progress tracked against the plan.' }
    ],
    process: [
      { title: 'Prepare', text: 'We review your product, competitors and margins and confirm the listing and creative are launch-ready.' },
      { title: 'Plan', text: 'We build a 90-day roadmap with keyword targets, ad phases, promotions and inventory checkpoints.' },
      { title: 'Launch', text: 'We go live with phased advertising and promotions and monitor results daily in the first weeks.' },
      { title: 'Stabilize', text: 'We shift campaigns toward profit and hand over to ongoing management or to your team.' }
    ],
    deliverables: [
      '90-day launch roadmap',
      'Listing and creative readiness checklist',
      'Keyword targets and rank milestones',
      'Phased PPC plan with budgets',
      'Promotions and Vine plan',
      'Weekly launch report'
    ],
    benefits: [
      { title: 'A clear plan from day one', text: 'You know what happens each week and what decisions are coming.' },
      { title: 'Compliant review building', text: 'Early reviews come only from Amazon-approved programs, protecting your account.' },
      { title: 'Spend with a purpose', text: 'Each ad phase has a goal and a budget, so launch spend is controlled.' }
    ],
    expertise: ['Amazon Vine', 'Sponsored Products', 'Sponsored Brands', 'Coupons', 'Prime Exclusive Discounts', 'Amazon Attribution', 'Brand Referral Bonus', 'Jungle Scout'],
    platforms: ['Amazon Seller Central', 'Amazon Ads'],
    audience: ['New and early-stage brands', 'Established brands launching new products', 'Brands relaunching underperforming ASINs'],
    faqs: [
      { q: 'When should we start planning a launch?', a: 'Ideally before your inventory ships. That gives time to finish the listing, creative and keyword research so the product is ready on the day it goes live.' },
      { q: 'How do you get early reviews?', a: 'Only through Amazon-approved methods such as the Vine program and Amazon’s own review request tools. We never use incentivized or manipulated reviews.' },
      { q: 'Can you promise a page-one ranking?', a: 'No. Ranking depends on your category, competition, price and how shoppers respond. We set rank milestones as targets to steer by and report honestly against them.' },
      { q: 'How much ad budget does a launch need?', a: 'It depends on your category, price point and competition. We recommend a launch budget during planning, based on your margins and goals.' },
      { q: 'What happens after the 90 days?', a: 'You can move into ongoing account or PPC management with us, or we hand over a documented setup to your team.' }
    ],
    related: ['product-research-sourcing/product-research', 'amazon/ppc-management', 'creative/listing-images'],
    cta: 'Plan Your Launch',
    seo: {
      title: 'Amazon Product Launch Services | Hive Ecommerce',
      description: 'Launch new Amazon products with a 90-day plan for listings, creative, PPC phases and compliant early reviews. Plan your product launch with Hive today.'
    },
    businessInputs: [
      'Confirm whether external traffic (creators, social ads) is executed in-house or only advised on.',
      'Confirm launch pricing model (fixed project fee vs retainer) and whether ad spend minimums apply.'
    ]
  },
  {
    slug: 'brand-protection',
    category: 'amazon',
    approval: 'approved',
    title: 'Brand Registry & Brand Protection',
    navLabel: 'Brand Protection',
    icon: 'shield',
    short: 'Brand Registry enrollment, trademark coordination and ongoing protection from hijackers.',
    intro: 'Keep control of your listings and your brand. We help you enroll in Amazon Brand Registry, coordinate with trademark attorneys, and use Amazon’s protection tools to monitor and report hijackers, counterfeits and listing abuse. You get a monthly log of what we found and what we reported.',
    h1: 'Amazon Brand Registry service and ongoing brand protection',
    problem: {
      heading: 'Your brand is exposed without the right protections',
      points: [
        'Without Brand Registry, you have limited control over your listing content and fewer tools to act on abuse.',
        'Unauthorized sellers and counterfeiters can win sales on your listings and damage your reviews.',
        'Reporting violations takes time, evidence and follow-up that busy teams rarely have.'
      ]
    },
    solution: {
      heading: 'Registration, monitoring and reporting in one service',
      text: 'We guide your Brand Registry enrollment and coordinate with your trademark attorney or one of Amazon’s IP Accelerator law firms. Once you are enrolled, we set up the protection programs your brand qualifies for, monitor your listings for unauthorized sellers and content changes, and file violation reports with clear evidence.'
    },
    included: [
      { title: 'Brand Registry enrollment', text: 'Step-by-step support through the Brand Registry application and verification.' },
      { title: 'Trademark coordination', text: 'We work with your trademark attorney or an IP Accelerator firm. We don’t file trademarks ourselves.' },
      { title: 'Protection program setup', text: 'Guidance on Transparency and Project Zero where your brand is eligible.' },
      { title: 'Listing monitoring', text: 'Regular checks for unauthorized sellers, hijacked content and suspicious offers.' },
      { title: 'Violation reporting', text: 'Infringement reports filed through Amazon’s Report a Violation tool with supporting evidence.' },
      { title: 'Content lock-down', text: 'Brand-owned content reviewed and corrected where third parties have changed it.' },
      { title: 'Walmart Brand Portal', text: 'Optional setup if you also sell on Walmart Marketplace.' }
    ],
    process: [
      { title: 'Assess', text: 'We review your trademark status, Brand Registry status and current listing risks.' },
      { title: 'Register', text: 'We coordinate trademark steps with your attorney and guide your Brand Registry enrollment.' },
      { title: 'Protect', text: 'We set up eligible protection programs and start monitoring your listings.' },
      { title: 'Enforce', text: 'We report violations, follow up on cases and log every action in a monthly report.' }
    ],
    deliverables: [
      'Brand protection risk assessment',
      'Brand Registry enrollment support',
      'Protection program setup guidance',
      'Ongoing listing and seller monitoring',
      'Monthly infringement and action log'
    ],
    benefits: [
      { title: 'More control over your listings', text: 'Brand Registry gives you stronger influence over your product content.' },
      { title: 'Faster response to abuse', text: 'Regular monitoring means problems are found and reported sooner.' },
      { title: 'A clear record', text: 'A monthly log documents every issue and report, useful for your attorney if escalation is needed.' }
    ],
    expertise: ['Amazon Brand Registry', 'IP Accelerator', 'Transparency', 'Project Zero', 'Report a Violation', 'Brand Analytics', 'Walmart Brand Portal'],
    platforms: ['Amazon Brand Registry', 'Walmart Brand Portal'],
    audience: ['Private-label brand owners', 'Brands facing hijackers or counterfeits', 'Brands preparing for a launch'],
    faqs: [
      { q: 'Do I need a trademark for Amazon Brand Registry?', a: 'Yes. Amazon requires a registered or pending trademark in an eligible country. We coordinate with your attorney or an IP Accelerator firm on this step.' },
      { q: 'Do you provide legal advice?', a: 'No. Hive does not give legal advice or file trademarks. We coordinate with qualified trademark attorneys, and any legal decisions stay with you and your attorney.' },
      { q: 'Can you remove hijackers from my listing?', a: 'We monitor your listings and file violation reports with evidence. Amazon reviews each report and decides what action to take, so we can’t promise removal.' },
      { q: 'What are Transparency and Project Zero?', a: 'They are Amazon programs that help brands fight counterfeits. Transparency uses unique codes on each unit. Project Zero gives eligible brands more direct tools to remove counterfeit listings. Amazon sets the eligibility rules.' },
      { q: 'Can you protect my brand on Walmart too?', a: 'Yes. We can help you set up Walmart Brand Portal and include Walmart listings in your monitoring.' }
    ],
    related: ['amazon/account-health', 'walmart/account-health', 'creative/brand-store'],
    cta: 'Protect Your Brand',
    seo: {
      title: 'Amazon Brand Registry & Brand Protection | Hive Ecommerce',
      description: 'Amazon Brand Registry setup, trademark coordination and ongoing protection from hijackers and counterfeiters. Talk to the Hive brand protection team.'
    },
    businessInputs: [
      'Confirm trademark attorney partner(s) or referral process; no partnership may be implied publicly until confirmed.',
      'Confirm monitoring cadence (daily/weekly) and tools used.',
      'Confirm pricing model (setup fee plus monthly monitoring?).'
    ]
  },
  {
    slug: 'account-health',
    category: 'amazon',
    approval: 'approved',
    title: 'Account Health & Reinstatement',
    navLabel: 'Account Health',
    icon: 'pulse',
    short: 'Proactive account-health monitoring, plus Plans of Action for suspensions.',
    intro: 'Protect the account your business depends on. We monitor your Account Health dashboard, triage policy warnings and help you fix root causes before they escalate. If a listing or account is suspended, we investigate, draft a clear Plan of Action and manage the appeal with you.',
    h1: 'Amazon account reinstatement support and proactive account health care',
    problem: {
      heading: 'Account problems are costly when they’re found late',
      points: [
        'Policy warnings and performance notices sit unread in Seller Central until they become suspensions.',
        'Rushed appeals with vague explanations are often rejected, and each attempt matters.',
        'Teams fix the symptom in front of them but miss the root cause, so the same issue returns.'
      ]
    },
    solution: {
      heading: 'Monitoring first, careful appeals when needed',
      text: 'We review your account health on a regular schedule and triage new issues by risk. When a suspension happens, we investigate what triggered it, gather evidence and write a Plan of Action that explains the root cause, the corrective steps and how you’ll prevent it from happening again. We then manage communication with Amazon through the appeal.'
    },
    included: [
      { title: 'Account Health monitoring', text: 'Regular review of your Account Health Rating, performance metrics and policy notices.' },
      { title: 'Policy-violation triage', text: 'New warnings assessed by risk, with recommended next steps.' },
      { title: 'Root-cause investigation', text: 'Order, listing, supplier and complaint data reviewed to understand what went wrong.' },
      { title: 'Plan of Action drafting', text: 'Clear, specific Plans of Action written for listing or account suspensions.' },
      { title: 'Appeal management', text: 'Submission and follow-up handled through the right Seller Central channels.' },
      { title: 'Document preparation', text: 'Invoices, authorization letters and other evidence organized for review.' },
      { title: 'Prevention plan', text: 'Process changes recommended so the same issue is less likely to recur.' }
    ],
    process: [
      { title: 'Review', text: 'We review your account health, notices and history to understand the full picture.' },
      { title: 'Investigate', text: 'We trace the root cause using your account data, documents and policy guidance.' },
      { title: 'Respond', text: 'We draft the Plan of Action or corrective plan and agree it with you before anything is submitted.' },
      { title: 'Prevent', text: 'We set up monitoring and process changes to reduce the risk of repeat issues.' }
    ],
    deliverables: [
      'Account Health dashboard review',
      'Policy-violation triage report',
      'Root-cause analysis',
      'Plan of Action drafting',
      'Appeal submission and case management',
      'Prevention checklist'
    ],
    benefits: [
      { title: 'Earlier warnings', text: 'Regular monitoring helps you act before a notice becomes a suspension.' },
      { title: 'Stronger appeals', text: 'Specific, evidence-based Plans of Action address what Amazon actually needs to see.' },
      { title: 'Fewer repeat issues', text: 'Fixing root causes reduces the chance of the same problem returning.' }
    ],
    expertise: ['Account Health Rating', 'Plan of Action writing', 'Seller Performance policies', 'Product authenticity complaints', 'Listing policy violations', 'Intellectual property complaints', 'Seller Central case management'],
    platforms: ['Amazon Seller Central'],
    audience: ['Sellers with suspended listings or accounts', 'Brands with declining account health', 'Established sellers who want proactive monitoring'],
    faqs: [
      { q: 'Can you promise my account will be reinstated?', a: 'No. Amazon makes every reinstatement decision, and no honest provider can promise an outcome or a timeline. We give your appeal the strongest possible foundation with a clear, specific Plan of Action.' },
      { q: 'What is a Plan of Action?', a: 'It is a written response to Amazon that explains the root cause of an issue, the steps you’ve taken to fix it and the measures you’ll use to prevent it in the future.' },
      { q: 'Should I submit an appeal myself first?', a: 'We recommend speaking with a specialist before you submit. A rushed or vague appeal can make the next one harder.' },
      { q: 'Do you handle intellectual property complaints?', a: 'We help you understand the complaint and prepare your response. If the matter needs legal judgment, we recommend involving an attorney. Hive does not provide legal advice.' },
      { q: 'What information will you need from me?', a: 'Usually your Seller Central notices, related order or listing data, and supporting documents such as supplier invoices. We tell you exactly what is needed for your case.' },
      { q: 'Can you monitor my account before anything goes wrong?', a: 'Yes. Ongoing monitoring is the most effective way to avoid suspensions, and it is included in our account management service.' }
    ],
    related: ['amazon/brand-protection', 'amazon/account-management', 'operations/customer-support'],
    cta: 'Get Account Health Help',
    seo: {
      title: 'Amazon Account Health & Reinstatement Help | Hive Ecommerce',
      description: 'Monitor Amazon account health, resolve policy violations and draft clear Plans of Action for suspended listings or accounts. Speak with Hive today.'
    },
    businessInputs: [
      'Confirm response-time SLA for urgent suspension cases.',
      'Confirm pricing (per case vs monitoring retainer).',
      'Confirm whether attorney referrals are available for IP or legal matters.'
    ]
  },
  {
    slug: 'reimbursements',
    category: 'amazon',
    approval: 'approved',
    title: 'FBA Reimbursement Recovery',
    navLabel: 'FBA Reimbursements',
    icon: 'refund',
    short: 'Find and file claims for lost, damaged and overcharged FBA inventory and fees.',
    intro: 'Recover money that belongs to you. Inventory gets lost or damaged in fulfillment centers, returns go missing and fees are sometimes miscalculated. We audit your FBA data, identify eligible claims, file cases with Amazon and track each one until it closes.',
    h1: 'Amazon FBA reimbursement service that finds what you’re owed',
    problem: {
      heading: 'FBA discrepancies add up quietly',
      points: [
        'Lost and damaged units, missing returns and inbound shortfalls are easy to miss in busy accounts.',
        'Amazon sets time limits on most claim types, so unreviewed discrepancies can expire.',
        'Filing cases takes careful reconciliation and evidence, and it is rarely anyone’s top priority.'
      ]
    },
    solution: {
      heading: 'A structured audit, then claims filed and tracked',
      text: 'We reconcile your inventory ledger, inbound shipments, returns and fees against what Amazon has already reimbursed. Eligible discrepancies are filed as cases with the right evidence. We follow up on each case and send you a recovery report so you always know what was claimed, approved and still open.'
    },
    included: [
      { title: 'Historical claim audit', text: 'A review of eligible past data within Amazon’s claim windows.' },
      { title: 'Inbound shipment reconciliation', text: 'Units sent compared with units received to find shortfalls.' },
      { title: 'Lost and damaged inventory', text: 'Warehouse losses and damage identified and claimed where eligible.' },
      { title: 'Customer return checks', text: 'Refunds issued without a matching return identified and claimed.' },
      { title: 'Fee error review', text: 'Size-tier and fulfillment fee charges checked against product dimensions.' },
      { title: 'Case filing and follow-up', text: 'Cases submitted with evidence and tracked until they close.' },
      { title: 'Ongoing monitoring', text: 'Regular reviews so new discrepancies are caught early.' }
    ],
    process: [
      { title: 'Connect', text: 'You grant limited user permissions so we can access the reports we need.' },
      { title: 'Audit', text: 'We reconcile your FBA data and build a list of eligible claims.' },
      { title: 'File', text: 'We submit cases with supporting evidence and respond to Amazon’s follow-up questions.' },
      { title: 'Report', text: 'We track every case and send a recovery report with claimed, approved and open amounts.' }
    ],
    deliverables: [
      'Historical claim audit',
      'Eligible claim list with evidence',
      'Case filing and follow-up',
      'Recovery report by claim type',
      'Recommendations to reduce future discrepancies'
    ],
    benefits: [
      { title: 'Money back in your account', text: 'Eligible reimbursements are claimed instead of left behind.' },
      { title: 'No extra work for your team', text: 'We handle reconciliation, filing and follow-up.' },
      { title: 'Clear visibility', text: 'A recovery report shows exactly what was claimed and what Amazon approved.' }
    ],
    expertise: ['FBA Inventory Ledger', 'Reimbursements report', 'Inventory adjustments', 'FBA customer returns', 'Inbound shipment reconciliation', 'FBA fee preview', 'Seller Central case management'],
    platforms: ['Amazon Seller Central', 'Fulfillment by Amazon'],
    audience: ['FBA sellers with high inventory volume', 'Established sellers outsourcing operations', 'Brands that have never run a reimbursement audit'],
    faqs: [
      { q: 'What kinds of FBA reimbursements can be claimed?', a: 'Common types include inventory lost or damaged in fulfillment centers, inbound shipment shortfalls, customer refunds without a matching return, and fulfillment fees charged at the wrong size tier.' },
      { q: 'How far back can you look?', a: 'Amazon sets time limits for each claim type, and those windows have changed over time. We review all data that is still within the eligible window.' },
      { q: 'Does Amazon approve every claim?', a: 'No. Amazon reviews each case and decides the outcome. We file only claims we believe are eligible and support them with evidence.' },
      { q: 'What access do you need?', a: 'We need user permissions for the inventory, reports and case log areas of Seller Central. You control these permissions and can remove them at any time.' },
      { q: 'How is this service priced?', a: 'Pricing is confirmed in your proposal before any work begins, so you know the terms in advance.' }
    ],
    related: ['operations/inventory-management', 'amazon/account-audit', 'amazon/account-health'],
    cta: 'Check What You’re Owed',
    seo: {
      title: 'Amazon FBA Reimbursement Services | Hive Ecommerce',
      description: 'Recover money Amazon owes you for lost, damaged or mis-measured FBA inventory and fee errors. Hive audits, files and tracks every eligible claim.'
    },
    businessInputs: [
      'Confirm pricing model: flat fee or % of recovered amount (FAQ deliberately neutral until confirmed).',
      'Confirm whether a reimbursement tool/software is used and whether to name it.',
      'Confirm audit cadence for ongoing monitoring.'
    ]
  },
  {
    slug: 'account-audit',
    category: 'amazon',
    approval: 'approved',
    title: 'Amazon Account Audit',
    navLabel: 'Account Audit',
    icon: 'audit',
    short: 'An independent review of ads, listings, catalog, fees and health, with a ranked plan.',
    intro: 'See exactly where your Amazon account is leaking profit and what to fix first. Our audit reviews your advertising, listings, catalog, fees, inventory and account health, then ranks every opportunity by effort and impact. Start with a free growth audit, or book a full deep-dive audit.',
    h1: 'Amazon account audit with a prioritized plan you can act on',
    problem: {
      heading: 'You know something is off, but not where',
      points: [
        'Sales have stalled or margins have thinned, and the cause isn’t obvious from your dashboards.',
        'Different reports point in different directions, and nobody has looked at the whole account at once.',
        'You want an outside view before hiring an agency, changing agencies or building an in-house team.'
      ]
    },
    solution: {
      heading: 'A full review that ends in clear priorities',
      text: 'We review every major area of your account with the same checklist and look at how they affect each other. Findings are ranked by effort and expected impact, then explained on a walkthrough call. You keep the report and can act on it with your own team, with us or with anyone else.'
    },
    included: [
      { title: 'Advertising review', text: 'Campaign structure, search terms, wasted spend, targets and TACoS trends.' },
      { title: 'Listing review', text: 'Keywords, copy, images, A+ Content and conversion signals for priority ASINs.' },
      { title: 'Catalog review', text: 'Variations, attributes, categories, suppressions and duplicate listings.' },
      { title: 'Fee and margin review', text: 'Fulfillment fees, storage costs and size-tier accuracy checked against margins.' },
      { title: 'Inventory review', text: 'Restock health, stranded inventory, capacity limits and aged stock.' },
      { title: 'Account health review', text: 'Account Health Rating, policy notices and performance metrics.' },
      { title: 'Competitor snapshot', text: 'Pricing, content and positioning of your main competitors.' }
    ],
    process: [
      { title: 'Access', text: 'You share read-only or limited user permissions and a few details about your goals.' },
      { title: 'Review', text: 'Our specialists audit each area against a structured checklist.' },
      { title: 'Prioritize', text: 'We score every finding by effort and impact and build a ranked action list.' },
      { title: 'Walk through', text: 'We present the findings on a call and answer your questions.' }
    ],
    deliverables: [
      'Written audit report covering every major account area',
      'Prioritized opportunity list with effort and impact scores',
      'Quick-win checklist you can act on right away',
      'Walkthrough call with a strategist',
      'Recommended scope if you want support'
    ],
    benefits: [
      { title: 'Clarity on what matters', text: 'You see the few changes that will make the biggest difference.' },
      { title: 'An independent view', text: 'Fresh eyes on an account that has been managed the same way for a long time.' },
      { title: 'A plan you own', text: 'Use the report with any team. There is no obligation to work with us.' }
    ],
    expertise: ['Seller Central', 'Amazon Ads', 'Brand Analytics', 'Business Reports', 'FBA Inventory Ledger', 'Account Health dashboard', 'Search Query Performance'],
    platforms: ['Amazon Seller Central', 'Amazon Ads'],
    audience: ['Brands considering a new agency', 'Founders who want an outside view', 'Teams with stalled sales or thinning margins'],
    faqs: [
      { q: 'What is the difference between the free growth audit and the full audit?', a: 'The free growth audit is a focused review that highlights your biggest opportunities. The full audit is a deep review of every major account area with a detailed, scored action list.' },
      { q: 'Is there any obligation after the audit?', a: 'No. You keep the findings and can act on them however you choose.' },
      { q: 'What access do you need?', a: 'We ask for limited user permissions in Seller Central and Amazon Ads. You control access and can remove it at any time.' },
      { q: 'Can you audit just my PPC?', a: 'Yes. We can run a focused PPC audit if advertising is your main concern.' },
      { q: 'Will you share our data with anyone?', a: 'No. Your data is used only to prepare your audit. We can sign an NDA on request.' }
    ],
    related: ['amazon/account-management', 'amazon/ppc-management', 'amazon/listing-optimization'],
    cta: 'Get a Free Growth Audit',
    seo: {
      title: 'Amazon Account Audit for Sellers | Hive Ecommerce',
      description: 'A full Amazon account audit across PPC, listings, catalog, fees and account health, with a prioritized action plan. Start with a free growth audit.'
    },
    businessInputs: [
      'Confirm the scope difference between the free growth audit and the paid deep audit, and the paid audit price.',
      'Confirm audit turnaround time before publishing it.',
      'Confirm NDA availability (FAQ states it is available on request).'
    ]
  }
]
