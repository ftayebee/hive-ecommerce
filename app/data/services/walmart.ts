import type { Service } from '../../types/content'

export const walmartServices: Service[] = [
  {
    slug: 'account-management',
    category: 'walmart',
    approval: 'approved',
    title: 'Walmart Account Management',
    navLabel: 'Account Management',
    icon: 'store',
    short: 'Full management of your Walmart Seller Center, from catalog to performance standards.',
    intro: 'Grow on Walmart without adding another job to your week. Our team runs your Seller Center account: catalog, pricing, content, advertising coordination, performance standards and reporting. You get an onboarding plan, a weekly action log and a monthly review that shows how Walmart fits your wider business.',
    h1: 'Walmart Marketplace management from a team that owns the whole account',
    problem: {
      heading: 'Walmart gets treated as a side channel',
      points: [
        'Your team is focused on Amazon, so Walmart listings, pricing and performance get checked only when something breaks.',
        'Walmart’s rules for content, pricing and fulfillment differ from Amazon’s, and small gaps limit your visibility.',
        'Without regular reporting, it’s hard to tell whether Walmart is worth more investment.'
      ]
    },
    solution: {
      heading: 'A dedicated Walmart plan, managed every week',
      text: 'We review your Seller Center account, then agree a plan covering catalog quality, pricing, advertising and performance standards. Your strategist coordinates the specialists who execute it and keeps Walmart aligned with your Amazon and DTC plans. You see every change in a weekly log and review results each month.'
    },
    included: [
      { title: 'Account strategy', text: 'A Walmart growth plan with priorities and targets, reviewed each quarter.' },
      { title: 'Catalog management', text: 'Item setup, attributes, variants and content kept accurate and complete.' },
      { title: 'Pricing oversight', text: 'Competitive pricing reviewed against margin and Walmart’s pricing rules.' },
      { title: 'Performance standards', text: 'On-time shipment, cancellation and response metrics tracked against Walmart’s standards.' },
      { title: 'Advertising coordination', text: 'Walmart Connect campaigns aligned with catalog and inventory priorities.' },
      { title: 'Fulfillment planning', text: 'WFS and seller-fulfilled options reviewed for each part of your catalog.' },
      { title: 'Reporting and reviews', text: 'Weekly action logs and monthly reviews in plain language.' }
    ],
    process: [
      { title: 'Audit', text: 'We review your Seller Center account, catalog, pricing and performance metrics.' },
      { title: 'Architect', text: 'We agree a plan with clear priorities, targets and owners.' },
      { title: 'Activate', text: 'We execute the plan week by week and record every change in an action log.' },
      { title: 'Amplify', text: 'We review results monthly and invest more where Walmart is proving profitable.' }
    ],
    deliverables: [
      'Onboarding audit and plan',
      'Weekly action log',
      'Monthly business review',
      'Catalog and content maintenance',
      'Performance standards monitoring',
      'Pricing and fulfillment recommendations'
    ],
    benefits: [
      { title: 'One owner for Walmart', text: 'A named strategist makes sure Walmart gets regular attention.' },
      { title: 'Fewer surprises', text: 'Performance metrics are watched closely, so issues are fixed early.' },
      { title: 'Clear investment decisions', text: 'Monthly reviews show whether and where to put more into Walmart.' }
    ],
    expertise: ['Walmart Seller Center', 'Listing Quality dashboard', 'Walmart Fulfillment Services', 'Seller Performance Standards', 'Walmart Connect', 'Pro Seller program', 'Repricer'],
    platforms: ['Walmart Marketplace', 'Walmart Seller Center'],
    audience: ['Amazon brands expanding to Walmart', 'Multi-channel DTC brands', 'Walmart sellers who need a dedicated team'],
    faqs: [
      { q: 'What does Walmart Marketplace management include?', a: 'It covers the ongoing work of running your Seller Center account: catalog, content, pricing, performance standards, fulfillment planning, advertising coordination and reporting.' },
      { q: 'Do I need to be on Walmart already?', a: 'No. If you haven’t been approved yet, start with our Walmart onboarding service, then move into ongoing management.' },
      { q: 'Can you manage Walmart and Amazon together?', a: 'Yes. Many brands work with us on both. Planning them together keeps pricing, content and inventory consistent across channels.' },
      { q: 'How often will I get updates?', a: 'You get a weekly action log and a monthly business review, plus alerts if anything urgent comes up.' },
      { q: 'How is pricing structured?', a: 'Pricing is tailored to your catalog size and scope. You’ll receive a written proposal after your audit.' }
    ],
    related: ['walmart/advertising', 'walmart/listing-optimization', 'operations/reporting-bi'],
    cta: 'Get a Walmart Audit',
    seo: {
      title: 'Walmart Account Management Services | Hive Ecommerce',
      description: 'Walmart Marketplace management for catalog, pricing, performance standards and reporting, run by one accountable team. Get a free Walmart audit.'
    },
    businessInputs: [
      'Confirm in-house Walmart Seller Center experience and team structure.',
      'Confirm pricing model and minimum term.',
      'Confirm whether repricing tools are used and which ones.'
    ]
  },
  {
    slug: 'advertising',
    category: 'walmart',
    approval: 'approved',
    title: 'Walmart Advertising (Walmart Connect)',
    navLabel: 'Walmart Advertising',
    icon: 'chart',
    short: 'Walmart Connect campaigns structured around profit, with clear weekly optimization.',
    intro: 'Make every Walmart ad dollar accountable. We build and manage Walmart Connect campaigns with a clear structure, sensible bids and targets tied to your margins. You see what changed each week and how advertising is contributing to your total Walmart sales.',
    h1: 'A Walmart advertising agency for profitable Walmart Connect campaigns',
    problem: {
      heading: 'Walmart ad spend without a clear return',
      points: [
        'Campaigns were set up quickly with broad targeting and default bids, and nobody has refined them since.',
        'Amazon tactics don’t always carry over, because Walmart’s auction, placements and data work differently.',
        'Reporting shows ROAS, but not how ads affect total sales or margin.'
      ]
    },
    solution: {
      heading: 'Structured campaigns, managed weekly',
      text: 'We set targets from your margins and organize campaigns by product and goal. Automatic campaigns are used to discover search terms, and manual campaigns are used to scale the ones that convert. Bids, keywords and budgets are reviewed every week, and every change is logged so you can follow the reasoning.'
    },
    included: [
      { title: 'Campaign architecture', text: 'Campaigns organized by product line, goal and match type.' },
      { title: 'Sponsored Products', text: 'Automatic and manual Sponsored Products campaigns managed against your targets.' },
      { title: 'Sponsored Brands', text: 'Brand campaigns built where your catalog and brand assets support them.' },
      { title: 'Keyword research', text: 'Search-term discovery from campaign data and Walmart search behavior.' },
      { title: 'Bid and budget management', text: 'Bids and budgets adjusted weekly to protect efficiency and stay live.' },
      { title: 'Negative keyword management', text: 'Irrelevant and unprofitable terms blocked on a regular schedule.' },
      { title: 'Performance reporting', text: 'ROAS, ad sales, total sales and margin tracked together.' }
    ],
    process: [
      { title: 'Audit', text: 'We review your current campaigns, search terms and spend.' },
      { title: 'Build', text: 'We set targets and build or restructure campaigns around them.' },
      { title: 'Optimize', text: 'We refine bids, keywords and budgets every week.' },
      { title: 'Scale', text: 'We grow budgets into profitable campaigns and test new formats.' }
    ],
    deliverables: [
      'Walmart advertising audit',
      'Campaign build or restructure',
      'Weekly optimization log',
      'Monthly performance report',
      'Keyword and negative keyword lists'
    ],
    benefits: [
      { title: 'Less wasted spend', text: 'Regular reviews keep budget on terms that convert.' },
      { title: 'Clear reasoning', text: 'Every change is logged, so you know why it happened.' },
      { title: 'Ads tied to profit', text: 'Targets come from your margins, not generic benchmarks.' }
    ],
    expertise: ['Walmart Connect', 'Sponsored Products (Walmart)', 'Sponsored Brands (Walmart)', 'Sponsored Videos', 'Automatic and manual campaigns', 'Search term reports', 'Walmart Connect Ad Center'],
    platforms: ['Walmart Connect', 'Walmart Marketplace'],
    audience: ['Walmart sellers with active ad spend', 'Amazon brands launching on Walmart', 'Multi-channel brands'],
    faqs: [
      { q: 'What is Walmart Connect?', a: 'Walmart Connect is Walmart’s advertising platform. Marketplace sellers mainly use it for Sponsored Products and Sponsored Brands campaigns that appear in Walmart search results and product pages.' },
      { q: 'Is Walmart advertising different from Amazon PPC?', a: 'The ideas are similar, but the auction, placements, reporting and shopper behavior differ. We adapt what works on Amazon rather than copying it.' },
      { q: 'Do you need my listings to be optimized first?', a: 'Strong listings make advertising more efficient. If your Listing Quality is low, we’ll recommend fixing priority items alongside your campaigns.' },
      { q: 'Do you manage Walmart display or DSP campaigns?', a: 'Our core service focuses on Sponsored Products and Sponsored Brands. If display advertising fits your goals, we’ll discuss it during your audit.' },
      { q: 'Is ad spend included in your fee?', a: 'No. Ad spend is paid directly to Walmart. Our management fee is separate and set out in your proposal.' }
    ],
    related: ['walmart/listing-optimization', 'amazon/ppc-management', 'walmart/account-management'],
    cta: 'Get a Free Ads Audit',
    seo: {
      title: 'Walmart Advertising Services | Hive Ecommerce',
      description: 'Walmart Connect advertising managed around profit: campaign structure, keyword research, bid optimization and clear reporting. Get a free ads audit.'
    },
    businessInputs: [
      'Confirm Walmart DSP / display capability.',
      'Confirm Walmart Connect ad formats actually managed (Sponsored Videos, Sponsored Brands).',
      'Confirm pricing model and any minimum ad spend.'
    ]
  },
  {
    slug: 'listing-optimization',
    category: 'walmart',
    approval: 'approved',
    title: 'Walmart Listing Optimization & SEO',
    navLabel: 'Listing Optimization',
    icon: 'list',
    short: 'Higher Listing Quality through better content, complete attributes and rich media.',
    intro: 'Help your products get found and chosen on Walmart. We rewrite titles, descriptions and key features, complete attributes and add rich media to improve your Listing Quality. Every change is based on Walmart search data and content rules, not copied from Amazon.',
    h1: 'Walmart listing optimization that improves Listing Quality and search visibility',
    problem: {
      heading: 'Listings that don’t meet Walmart’s standards',
      points: [
        'Content copied from Amazon often misses Walmart’s attribute and formatting requirements.',
        'Low Listing Quality limits how often your products appear in search and how well they convert.',
        'Incomplete attributes keep your items out of filters that shoppers use to narrow results.'
      ]
    },
    solution: {
      heading: 'Walmart-specific content, built from search data',
      text: 'We start with your Listing Quality dashboard and Walmart search data to find the items with the most to gain. Then we write content for Walmart’s rules, complete required and recommended attributes, and add images and rich media where your items need them. We report on Listing Quality and search visibility after updates go live.'
    },
    included: [
      { title: 'Listing Quality review', text: 'Item-level review of your Listing Quality dashboard to find the biggest gaps.' },
      { title: 'Keyword research', text: 'Search terms gathered from Walmart data and adapted from your other channels.' },
      { title: 'Title and description writing', text: 'Content written for Walmart’s length and formatting guidelines.' },
      { title: 'Key features', text: 'Clear, scannable feature bullets that answer buyer questions.' },
      { title: 'Attribute completion', text: 'Required and recommended attributes filled accurately.' },
      { title: 'Images and rich media', text: 'Image sets and rich media reviewed and updated where needed.' },
      { title: 'Item error fixes', text: 'Unpublished items and content errors diagnosed and resolved.' }
    ],
    process: [
      { title: 'Review', text: 'We analyze Listing Quality and prioritize the items with the most opportunity.' },
      { title: 'Research', text: 'We build a keyword map for each priority item.' },
      { title: 'Rewrite', text: 'We write and complete content and attributes, then share them for your approval.' },
      { title: 'Report', text: 'We publish updates and track Listing Quality and visibility over time.' }
    ],
    deliverables: [
      'Listing Quality report with priorities',
      'Keyword map for each priority item',
      'Optimized titles, descriptions and key features',
      'Attribute completion file',
      'Item error and fix log'
    ],
    benefits: [
      { title: 'Better Listing Quality', text: 'Complete, compliant content addresses the factors Walmart measures.' },
      { title: 'More visibility in search', text: 'Relevant keywords and attributes help your items appear for the right searches.' },
      { title: 'Consistent brand content', text: 'Your Walmart listings match the quality of your other channels.' }
    ],
    expertise: ['Listing Quality dashboard', 'Walmart item setup', 'Walmart content guidelines', 'Rich media', 'Item spec templates', 'Walmart search data', 'Variant groups'],
    platforms: ['Walmart Marketplace', 'Walmart Seller Center'],
    audience: ['Brands with low Listing Quality', 'Amazon brands bringing their catalog to Walmart', 'Walmart sellers preparing to scale ads'],
    faqs: [
      { q: 'What is Walmart Listing Quality?', a: 'It is Walmart’s measure of how complete and competitive your listings are. It considers factors such as content, attributes, images, reviews, price and shipping.' },
      { q: 'Can I reuse my Amazon listings on Walmart?', a: 'You can use them as a starting point, but they need adapting. Walmart has its own attributes, content length rules and shopper search patterns.' },
      { q: 'Can you promise better rankings on Walmart?', a: 'No. Walmart’s search results depend on many factors. We improve the factors you control and report on Listing Quality and visibility so you can see the effect.' },
      { q: 'Will I approve content before it goes live?', a: 'Yes. You review every draft before we publish it.' },
      { q: 'Do you create Walmart images and rich media?', a: 'We review and plan your image needs, and our creative team can produce new images and rich media as part of the project.' }
    ],
    related: ['walmart/advertising', 'creative/listing-images', 'amazon/listing-optimization'],
    cta: 'Request a Listing Review',
    seo: {
      title: 'Walmart Listing Optimization Services | Hive Ecommerce',
      description: 'Walmart listing optimization to raise Listing Quality: keyword research, Walmart-ready content, complete attributes and rich media. Request a review.'
    },
    businessInputs: [
      'Confirm pricing model (per item vs batch vs retainer).',
      'Confirm whether rich media is produced in-house or via partner.'
    ]
  },
  {
    slug: 'onboarding',
    category: 'walmart',
    approval: 'approved',
    title: 'Walmart Marketplace Onboarding',
    navLabel: 'Walmart Onboarding',
    icon: 'flag',
    short: 'Application readiness, account setup, catalog migration and WFS planning.',
    intro: 'Start selling on Walmart with a clean setup. We help you prepare a complete application, configure Seller Center, migrate your catalog from Amazon and decide whether Walmart Fulfillment Services fits your products. You launch with listings and settings that are ready for growth.',
    h1: 'Walmart Marketplace onboarding, from application to first sale',
    problem: {
      heading: 'Getting set up on Walmart takes more than an application',
      points: [
        'Applications that are incomplete or unclear can be delayed or declined.',
        'Setting up shipping, returns, tax and payment settings correctly is easy to get wrong the first time.',
        'Moving an Amazon catalog to Walmart means mapping categories, attributes and identifiers that don’t line up one to one.'
      ]
    },
    solution: {
      heading: 'A guided setup in the right order',
      text: 'We review your business against Walmart’s seller requirements and help you prepare a complete application. Once you are approved, we configure Seller Center, map and migrate your catalog, and plan fulfillment, including whether WFS suits your products. You get a setup checklist so nothing is missed.'
    },
    included: [
      { title: 'Readiness review', text: 'Your business, catalog and fulfillment checked against Walmart’s seller requirements.' },
      { title: 'Application support', text: 'Guidance to prepare a complete, accurate seller application.' },
      { title: 'Seller Center setup', text: 'Shipping templates, returns, tax and account settings configured.' },
      { title: 'Catalog migration', text: 'Amazon listings mapped to Walmart categories and attributes.' },
      { title: 'Product identifiers', text: 'GTIN and UPC requirements checked for each item.' },
      { title: 'WFS planning', text: 'Guidance on whether Walmart Fulfillment Services fits your catalog, and help with first shipments.' },
      { title: 'Launch checklist', text: 'A final check of listings, pricing and settings before you go live.' }
    ],
    process: [
      { title: 'Assess', text: 'We check your readiness and gather what the application needs.' },
      { title: 'Apply', text: 'We help you prepare and submit your seller application.' },
      { title: 'Set up', text: 'After approval, we configure Seller Center and migrate your catalog.' },
      { title: 'Launch', text: 'We complete the launch checklist and hand over to ongoing management or your team.' }
    ],
    deliverables: [
      'Walmart readiness assessment',
      'Application support and checklist',
      'Seller Center setup checklist',
      'Catalog migration file',
      'WFS recommendation',
      'Launch checklist'
    ],
    benefits: [
      { title: 'A complete application', text: 'You submit with everything Walmart asks for, prepared carefully.' },
      { title: 'A clean start', text: 'Settings and catalog data are correct from day one.' },
      { title: 'Less rework', text: 'Your catalog is adapted for Walmart instead of copied and fixed later.' }
    ],
    expertise: ['Walmart Marketplace application', 'Walmart Seller Center', 'Walmart Fulfillment Services', 'Item setup and bulk upload', 'GTIN and UPC requirements', 'Shipping templates', 'Catalog mapping'],
    platforms: ['Walmart Marketplace', 'Walmart Seller Center', 'Walmart Fulfillment Services'],
    audience: ['Amazon brands expanding to Walmart', 'DTC brands adding a marketplace', 'Sellers whose application was declined before'],
    faqs: [
      { q: 'Can you promise Walmart will approve my application?', a: 'No. Walmart reviews every application and makes the final decision. We help you submit a complete, accurate application that clearly shows your business is ready.' },
      { q: 'What does Walmart look for in new sellers?', a: 'Walmart generally looks for an established business, marketplace or ecommerce experience, reliable fulfillment and products that fit its catalog. Requirements can change, so we check the current criteria with you.' },
      { q: 'Can you move my Amazon catalog to Walmart?', a: 'Yes. We map your Amazon listings to Walmart categories and attributes and adapt the content for Walmart’s guidelines.' },
      { q: 'Should I use Walmart Fulfillment Services?', a: 'It depends on your products, sales volume and current logistics. We compare WFS with seller fulfillment for your catalog and recommend an approach.' },
      { q: 'What happens after launch?', a: 'You can move into Walmart account management, advertising or listing optimization with us, or your team can take over with our setup documentation.' }
    ],
    related: ['walmart/listing-optimization', 'walmart/account-management', 'marketplace-expansion/multichannel-strategy'],
    cta: 'Start Selling on Walmart',
    seo: {
      title: 'Walmart Marketplace Onboarding Services | Hive Ecommerce',
      description: 'Get ready to sell on Walmart with application support, Seller Center setup, Amazon catalog migration and WFS planning. Start selling on Walmart today.'
    },
    businessInputs: [
      'Confirm onboarding pricing (fixed project fee?).',
      'Confirm whether Hive supports non-US-based sellers in the Walmart application process.',
      'Confirm typical onboarding timeline before publishing any timeframe.'
    ]
  },
  {
    slug: 'account-health',
    category: 'walmart',
    approval: 'approved',
    title: 'Walmart Account Health & Brand Management',
    navLabel: 'Account Health',
    icon: 'pulse',
    short: 'Seller performance monitoring, Brand Portal setup and protection for your items.',
    intro: 'Keep your Walmart account in good standing and your brand under your control. We monitor your performance against Walmart’s seller standards, help you fix issues before they escalate, and set up Walmart Brand Portal so you can report infringement and protect your item content.',
    h1: 'Walmart account health and brand management that keeps you in good standing',
    problem: {
      heading: 'Small slips can limit your Walmart account',
      points: [
        'Late shipments, cancellations and slow responses can push your metrics below Walmart’s standards.',
        'Performance issues may affect your visibility or your account if they aren’t addressed.',
        'Without Brand Portal, it is harder to act on sellers who misuse your brand or change your content.'
      ]
    },
    solution: {
      heading: 'Monitoring, fixes and brand protection together',
      text: 'We track your seller performance metrics on a regular schedule and investigate any that slip. We help you correct root causes, such as shipping settings or inventory accuracy, and respond to Walmart notices. We also guide your Walmart Brand Portal setup and file infringement reports when needed.'
    },
    included: [
      { title: 'Performance monitoring', text: 'Regular review of on-time delivery, cancellation, valid tracking and response metrics.' },
      { title: 'Issue investigation', text: 'Root causes found for metrics that fall below standard.' },
      { title: 'Notice and appeal support', text: 'Responses prepared for Walmart performance notices and item removals.' },
      { title: 'Brand Portal setup', text: 'Guidance through Walmart Brand Portal registration.' },
      { title: 'Infringement reporting', text: 'Reports filed for counterfeit or unauthorized use of your brand.' },
      { title: 'Item content protection', text: 'Your item pages monitored for unwanted content changes.' }
    ],
    process: [
      { title: 'Review', text: 'We review your current metrics, notices and brand registration status.' },
      { title: 'Fix', text: 'We address the root causes of any issues and prepare responses where needed.' },
      { title: 'Protect', text: 'We set up Brand Portal and start monitoring your items.' },
      { title: 'Monitor', text: 'We track your metrics and items on an ongoing basis and report monthly.' }
    ],
    deliverables: [
      'Seller performance review',
      'Issue and root-cause log',
      'Brand Portal setup support',
      'Infringement report filing',
      'Monthly health and brand report'
    ],
    benefits: [
      { title: 'Earlier warnings', text: 'You hear about slipping metrics before they turn into account problems.' },
      { title: 'More control of your brand', text: 'Brand Portal gives you tools to act on infringement.' },
      { title: 'Clear records', text: 'Every issue and action is logged for future reference.' }
    ],
    expertise: ['Seller Performance Standards', 'Walmart Brand Portal', 'Walmart Seller Center', 'On-time delivery metrics', 'Valid tracking rate', 'Walmart policy notices'],
    platforms: ['Walmart Marketplace', 'Walmart Brand Portal'],
    audience: ['Walmart sellers with slipping metrics', 'Brand owners selling on Walmart', 'Brands facing unauthorized sellers'],
    faqs: [
      { q: 'What are Walmart’s seller performance standards?', a: 'Walmart measures sellers on metrics such as on-time delivery, valid tracking, cancellation rate and response time. Walmart sets and updates the thresholds, so we check current standards in your account.' },
      { q: 'Can you get my suspended Walmart account reinstated?', a: 'We can investigate the cause and help you prepare a clear response. Walmart makes every reinstatement decision, so we can’t promise an outcome or a timeline.' },
      { q: 'What is Walmart Brand Portal?', a: 'It is Walmart’s program for brand owners to register their brand and report suspected intellectual property infringement on Walmart.com.' },
      { q: 'Do you give legal advice on infringement?', a: 'No. Hive does not provide legal advice. We coordinate with your trademark attorney when a matter needs legal judgment.' },
      { q: 'Do I need a trademark for Brand Portal?', a: 'Brand Portal registration generally requires a registered trademark. We confirm current requirements with you and coordinate with your attorney if needed.' }
    ],
    related: ['amazon/brand-protection', 'walmart/account-management', 'operations/customer-support'],
    cta: 'Talk to a Specialist',
    seo: {
      title: 'Walmart Account Health Services | Hive Ecommerce',
      description: 'Monitor Walmart seller performance, fix account issues early and protect your brand with Walmart Brand Portal setup. Talk to a Walmart specialist.'
    },
    businessInputs: [
      'Confirm appeal/reinstatement support is offered for Walmart accounts.',
      'Confirm monitoring cadence and response-time SLA.',
      'Confirm pricing (standalone or bundled with account management).'
    ]
  }
]
