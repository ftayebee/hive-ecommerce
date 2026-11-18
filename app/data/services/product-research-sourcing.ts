import type { Service } from '../../types/content'

/**
 * C. Product Research & Sourcing
 * Hub: /services/product-research-sourcing/
 */
export const sourcingServices: Service[] = [
  {
    slug: 'product-research',
    category: 'product-research-sourcing',
    approval: 'approved',
    title: 'Product Research & Validation',
    navLabel: 'Product Research',
    icon: 'search',
    short: 'Find products worth launching, validated on demand, competition and unit economics.',
    intro: 'Pick your next product on evidence, not instinct. We research demand, competition and margin for every idea, stress-test the risks, and hand you a shortlist you can defend to a co-founder or investor. You see the data behind each recommendation, so you know why a product made the cut.',
    h1: 'Amazon product research service built on demand, margin and risk',
    problem: {
      heading: 'Most product ideas fail on the spreadsheet, not on launch day',
      points: [
        'Search volume looks healthy, but the top listings hold years of reviews and the click share is locked up.',
        'Margins that work at a supplier quote disappear once you add freight, duties, FBA fees, returns and launch ad spend.',
        'Hidden risks such as patents, restricted categories, seasonality or hazmat rules surface after the purchase order is placed.'
      ]
    },
    solution: {
      heading: 'A validation process that tests every idea against the same criteria',
      text: 'We combine marketplace data tools with manual review of the listings you would compete against. Each opportunity is scored on demand, competitive intensity, differentiation room, landed-cost margin and risk. You get a short list of products with full working, plus the reasons we rejected the rest.'
    },
    included: [
      { title: 'Opportunity discovery', text: 'Category and niche scanning against your criteria for price point, size tier, seasonality and investment level.' },
      { title: 'Demand analysis', text: 'Search volume, sales estimates and trend history across the core keywords for each niche.' },
      { title: 'Competitive review', text: 'A close read of the top listings: review depth, rating gaps, listing quality and ad saturation.' },
      { title: 'Review mining', text: 'Customer complaints and requests grouped into themes, so you can see where a better product would win.' },
      { title: 'Unit economics model', text: 'Landed cost, FBA fees, referral fees, return allowance and launch ad spend modeled per unit.' },
      { title: 'Risk screening', text: 'Checks for restricted categories, hazmat flags, obvious IP conflicts and seasonality, with items to verify with specialists.' },
      { title: 'Differentiation ideas', text: 'Concrete product, bundle and packaging improvements drawn from the review and competitor analysis.' },
      { title: 'Shortlist walkthrough', text: 'A working session where we take you through each finalist and the trade-offs between them.' }
    ],
    process: [
      { title: 'Brief', text: 'We agree your budget, target price range, categories to include or avoid, and how you define a good opportunity.' },
      { title: 'Discover', text: 'We scan niches against your criteria and build a long list of candidate products with first-pass data.' },
      { title: 'Validate', text: 'Each candidate is scored on demand, competition, margin and risk. Weak ideas are cut with a written reason.' },
      { title: 'Recommend', text: 'You receive the shortlist, the full model for each product, and a walkthrough call to decide next steps.' }
    ],
    deliverables: [
      'Opportunity report covering demand, competition, unit economics and risks',
      'Shortlist of validated products with a score for each criterion',
      'Unit economics model per product, editable in a spreadsheet',
      'Review-mining summary with differentiation ideas',
      'Risk checklist with items to confirm with legal or compliance specialists',
      'Walkthrough call and recorded summary of decisions'
    ],
    benefits: [
      { title: 'Fewer expensive mistakes', text: 'You commit inventory budget only after the numbers and risks have been tested.' },
      { title: 'A clear reason to exist', text: 'Every shortlisted product comes with a differentiation angle drawn from real customer feedback.' },
      { title: 'Decisions you can explain', text: 'Transparent scoring means you, your partners and your investors see the same evidence.' }
    ],
    expertise: ['Amazon marketplace data', 'Keyword and demand analysis', 'Review mining', 'Unit economics', 'FBA fee structures', 'Category restrictions', 'Competitive analysis'],
    platforms: ['Amazon', 'Walmart', 'Shopify'],
    audience: ['New brands choosing a first product', 'Private-label brands extending a catalog', 'Investors and founders validating a niche'],
    faqs: [
      { q: 'Which marketplaces do you research?', a: 'Our research is Amazon-first because that is where most demand data lives. We can add Walmart and DTC checks when a product is meant for more than one channel.' },
      { q: 'Do you tell us which product to sell?', a: 'We recommend a shortlist and explain the trade-offs. The final decision stays with you, made on the same data we used.' },
      { q: 'Can you check for patents and trademarks?', a: 'We flag obvious IP conflicts we find during research. We are not lawyers, so we recommend a formal search by a qualified IP attorney before you commit.' },
      { q: 'What do you need from us to start?', a: 'Your budget range, target margin, any categories to avoid, and whether you already sell on a marketplace. A short brief call covers the rest.' },
      { q: 'Can you also source the product?', a: 'Yes. Research hands off directly to our supplier sourcing service, so quotes and samples are based on the spec we validated together.' },
      { q: 'Which tools do you use?', a: 'We use established marketplace research tools alongside manual listing and review analysis. Tool data is treated as an estimate and cross-checked before it shapes a recommendation.' }
    ],
    related: ['product-research-sourcing/supplier-sourcing', 'product-research-sourcing/private-label', 'amazon/product-launch'],
    cta: 'Request Product Research',
    seo: {
      title: 'Amazon Product Research Service | Hive Ecommerce',
      description: 'Amazon product research that validates demand, competition, margins and risk before you buy inventory. Get a scored shortlist. Request product research.'
    },
    businessInputs: [
      'Confirm which research tools the team uses (e.g., Helium 10, Jungle Scout, SmartScout) before naming any publicly.',
      'Confirm whether Walmart and DTC demand checks are offered at launch.',
      'Confirm turnaround time and whether research is sold as a fixed-price project.'
    ]
  },
  {
    slug: 'supplier-sourcing',
    category: 'product-research-sourcing',
    approval: 'approved',
    title: 'Supplier Sourcing & Negotiation',
    navLabel: 'Supplier Sourcing',
    icon: 'factory',
    short: 'Vetted manufacturers, comparable quotes and negotiated terms, with samples managed.',
    intro: 'Find a manufacturer you can rely on before you place the first order. We identify and vet suppliers, collect comparable quotes, manage samples and negotiate terms on your behalf. You get a clear side-by-side view of each option, so you choose a supplier on quality, cost and reliability together.',
    h1: 'Product sourcing services that find and vet the right manufacturer',
    problem: {
      heading: 'Sourcing goes wrong in the details',
      points: [
        'Quotes arrive in different formats, with different MOQs, materials and Incoterms, so they cannot be compared fairly.',
        'Trading companies present themselves as factories, and you only find out when lead times slip or quality changes.',
        'Samples take weeks to chase, and the order that arrives does not match the sample you approved.'
      ]
    },
    solution: {
      heading: 'A structured sourcing process from spec to signed terms',
      text: 'We start from a clear product specification, approach a wide pool of suppliers, and normalize every quote to the same basis. Shortlisted suppliers are vetted on documents, capability and communication. We coordinate samples, compare them against the spec, and negotiate price, MOQ, payment terms and lead time with the supplier you choose.'
    },
    included: [
      { title: 'Specification review', text: 'We turn your product idea into a sourcing spec covering materials, dimensions, finishes, packaging and target cost.' },
      { title: 'Supplier identification', text: 'Outreach to a broad pool of manufacturers through sourcing platforms and direct contacts.' },
      { title: 'Supplier vetting', text: 'Checks on business registration, factory versus trader status, product experience and responsiveness.' },
      { title: 'Quote normalization', text: 'Every quote rebuilt on the same basis: unit price, MOQ, tooling, packaging, Incoterms and lead time.' },
      { title: 'Sample management', text: 'Sample requests, tracking and side-by-side evaluation against your spec, with photos and notes.' },
      { title: 'Negotiation', text: 'We negotiate unit price, MOQ, payment terms and lead time within the limits you set.' },
      { title: 'Order documentation', text: 'A purchase order summary that records agreed specs, quality standards and terms in writing.' }
    ],
    process: [
      { title: 'Specify', text: 'We agree the product spec, target cost, order volume and timeline, and confirm what a good supplier looks like for you.' },
      { title: 'Shortlist', text: 'We contact suppliers, normalize quotes and vet the strongest candidates into a comparison matrix.' },
      { title: 'Sample', text: 'We coordinate samples from the finalists and evaluate each one against the spec with you.' },
      { title: 'Negotiate', text: 'We negotiate final terms with your chosen supplier and document everything before you place the order.' }
    ],
    deliverables: [
      'Sourcing specification document',
      'Supplier comparison matrix with normalized quotes',
      'Vetting notes for each shortlisted supplier',
      'Sample evaluation report with photos',
      'Negotiated terms summary',
      'Purchase order checklist ready for your approval'
    ],
    benefits: [
      { title: 'Comparable options', text: 'You see every supplier on the same basis, so price differences mean something.' },
      { title: 'Lower sourcing risk', text: 'Vetting and sample checks catch weak suppliers before money changes hands.' },
      { title: 'Time back', text: 'We handle the outreach, follow-ups and time-zone gaps while you focus on the brand.' }
    ],
    expertise: ['Supplier vetting', 'Quote analysis', 'Incoterms', 'MOQ negotiation', 'Sample evaluation', 'Purchase order terms', 'Alibaba and direct sourcing'],
    platforms: ['Amazon FBA', 'Walmart Fulfillment Services', 'Shopify', 'Wholesale and retail'],
    audience: ['First-time private-label brands', 'Brands adding new SKUs', 'Sellers looking to replace or add a backup supplier'],
    faqs: [
      { q: 'Which countries do you source from?', a: 'We source from the regions that suit your product and cost targets. We confirm coverage for your category during the brief call.' },
      { q: 'Do you pay suppliers on our behalf?', a: 'No. You pay suppliers directly under the terms we negotiate, so funds and ownership stay with you.' },
      { q: 'Can you work with a supplier we already use?', a: 'Yes. We can benchmark your current supplier against alternatives or renegotiate terms with them.' },
      { q: 'How do you tell a factory from a trading company?', a: 'We review business documents, ask for production evidence and check product history. Where it matters, we recommend an on-site audit before the first order.' },
      { q: 'Who owns the supplier relationship?', a: 'You do. Supplier contacts, quotes and negotiated terms are shared with you in full.' },
      { q: 'What happens after the order is placed?', a: 'We can book a quality inspection and coordinate freight through our inspection and supply chain services.' }
    ],
    related: ['product-research-sourcing/quality-inspection', 'product-research-sourcing/supply-chain', 'product-research-sourcing/product-research'],
    cta: 'Find a Supplier',
    seo: {
      title: 'Product Sourcing Services | Hive Ecommerce',
      description: 'Product sourcing services that find, vet and compare manufacturers, manage samples and negotiate your terms. Source with confidence. Find a supplier today.'
    },
    businessInputs: [
      'Confirm sourcing regions served (e.g., China, India, Vietnam, Bangladesh) and whether any in-country staff or agents are used.',
      'Confirm whether on-site factory audits are offered, and through which partner.',
      'Confirm the fee model (fixed project fee, retainer or commission) and that Hive never handles supplier payments.'
    ]
  },
  {
    slug: 'quality-inspection',
    category: 'product-research-sourcing',
    approval: 'approved',
    title: 'Quality Inspection',
    icon: 'check',
    short: 'Pre-shipment and in-production inspections that catch defects before stock ships.',
    intro: 'Catch defects at the factory, not in your customer reviews. We arrange pre-shipment and during-production inspections against your product spec and agreed quality level. You receive a clear report with photos, measurements and a pass or fail recommendation before you release the final payment.',
    h1: 'Quality inspection services for marketplace products before they ship',
    problem: {
      heading: 'Defects found in a fulfillment center cost far more to fix',
      points: [
        'Once stock is at FBA, a defect means removals, returns, negative reviews and possible listing action.',
        'Factories approve their own output, and a good sample does not mean a good production run.',
        'Without a written quality standard, there is little to hold a supplier to when problems appear.'
      ]
    },
    solution: {
      heading: 'Independent checks against a standard you agreed in advance',
      text: 'We build an inspection checklist from your spec and the approved sample, then arrange inspectors to check the goods at the factory using AQL sampling. You get a structured report with photos and measurements, and we help you decide whether to ship, rework or hold the order.'
    },
    included: [
      { title: 'Inspection checklist', text: 'A product-specific checklist covering appearance, function, dimensions, packaging and labeling.' },
      { title: 'AQL sampling plan', text: 'An agreed sampling level and defect thresholds, so pass and fail are defined before inspection day.' },
      { title: 'Pre-shipment inspection', text: 'Checks on finished, packed goods before the balance payment and dispatch.' },
      { title: 'During-production inspection', text: 'Early checks once production starts, so issues are fixed before the full run is complete.' },
      { title: 'Packaging and label checks', text: 'Verification of carton marks, FNSKU labels, barcodes, warnings and poly bag requirements.' },
      { title: 'Report review', text: 'We read the report with you, explain each finding and recommend next steps.' },
      { title: 'Supplier follow-up', text: 'Communication with the supplier on rework, re-inspection and corrective actions.' }
    ],
    process: [
      { title: 'Define', text: 'We agree the quality standard, AQL level and checklist using your spec and approved sample.' },
      { title: 'Schedule', text: 'We book the inspection with the factory around production and shipping dates.' },
      { title: 'Inspect', text: 'Inspectors check the sampled goods on site and record defects, measurements and photos.' },
      { title: 'Decide', text: 'You receive the report and our recommendation to ship, rework or hold, and we follow up with the supplier.' }
    ],
    deliverables: [
      'Product-specific inspection checklist',
      'AQL sampling plan and defect classification',
      'Inspection report with photos, measurements and AQL results',
      'Pass, fail or hold recommendation',
      'Corrective action summary for the supplier',
      'Re-inspection coordination when needed'
    ],
    benefits: [
      { title: 'Fewer surprises at FBA', text: 'Problems are found while the goods are still at the factory and fixable.' },
      { title: 'A fair basis with suppliers', text: 'A documented standard gives you clear grounds for rework or price discussions.' },
      { title: 'Protected reviews', text: 'Catching defects early helps protect your ratings and account health.' }
    ],
    expertise: ['AQL sampling (ISO 2859-1)', 'Pre-shipment inspection', 'During-production inspection', 'FBA labeling requirements', 'Packaging checks', 'Supplier corrective actions'],
    platforms: ['Amazon FBA', 'Walmart Fulfillment Services', '3PL and DTC fulfillment'],
    audience: ['Private-label brands placing production orders', 'Brands switching suppliers', 'Sellers with recurring quality complaints'],
    faqs: [
      { q: 'Who carries out the inspections?', a: 'Inspections are carried out by independent inspectors at the factory. We set the checklist, coordinate the visit and review the results with you.' },
      { q: 'What is AQL?', a: 'AQL stands for Acceptance Quality Limit. It is a standard sampling method that sets how many units are checked and how many defects are acceptable.' },
      { q: 'When should we book an inspection?', a: 'For a pre-shipment inspection, book once production is close to complete and goods are packed. Early production checks suit new products or new suppliers.' },
      { q: 'Can you inspect goods from a supplier you did not source?', a: 'Yes. We can inspect any order as long as the factory agrees to the visit.' },
      { q: 'What happens if the order fails?', a: 'We share the findings with the supplier, agree a rework plan and arrange a re-inspection before the goods ship.' },
      { q: 'Do you offer lab testing?', a: 'Lab testing for safety or compliance is handled by accredited testing labs. We can help you identify what may be needed and coordinate with the lab you choose.' }
    ],
    related: ['product-research-sourcing/supplier-sourcing', 'product-research-sourcing/supply-chain', 'amazon/account-health'],
    cta: 'Book an Inspection',
    seo: {
      title: 'Quality Inspection Services for Sellers | Hive Ecommerce',
      description: 'Pre-shipment and during-production quality inspections with AQL sampling, photo reports and clear pass or fail calls before your stock ships. Book one now.'
    },
    businessInputs: [
      'Confirm inspection partners and the countries they cover; do not name them publicly until agreements are in place.',
      'Confirm whether factory audits and lab testing coordination are offered.',
      'Confirm per-inspection pricing and typical booking lead time.'
    ]
  },
  {
    slug: 'private-label',
    category: 'product-research-sourcing',
    approval: 'approved',
    title: 'Private Label Development',
    navLabel: 'Private Label',
    icon: 'tag',
    short: 'Turn a validated idea into a differentiated, launch-ready private-label product.',
    intro: 'Build a private-label product customers can tell apart from the rest. We turn your validated idea into a clear product spec, a packaging brief and a compliance checklist, then hand off cleanly to sourcing and creative. You launch with a product that has a reason to exist and paperwork that holds up.',
    h1: 'Private label product development from idea to launch-ready spec',
    problem: {
      heading: 'Most private-label products are copies with a new logo',
      points: [
        'Without a clear differentiation plan, you compete on price from day one.',
        'Specs live in chat threads, so suppliers, designers and freight partners all work from different versions.',
        'Compliance and labeling needs are discovered late, which delays launch or forces relabeling.'
      ]
    },
    solution: {
      heading: 'One development plan that connects product, packaging and compliance',
      text: 'We define what makes your product different, document it in a single spec, and plan packaging and labeling around marketplace rules. Compliance items are listed early and coordinated with qualified testing and regulatory providers. The result is a launch-ready package your supplier and creative team can work from.'
    },
    included: [
      { title: 'Differentiation plan', text: 'Feature, material, bundle and design improvements based on customer feedback and competitor gaps.' },
      { title: 'Product specification', text: 'One controlled spec covering materials, dimensions, tolerances, colors and accessories.' },
      { title: 'Packaging brief', text: 'Packaging goals, size targets for FBA fee tiers, unboxing experience and required label content.' },
      { title: 'Compliance checklist', text: 'Likely testing, certification and labeling items to confirm with qualified compliance providers.' },
      { title: 'Brand handoff', text: 'Positioning, naming direction and key messages handed to the creative team for packaging and listings.' },
      { title: 'Barcode and identifier planning', text: 'GTIN, variation structure and SKU naming planned before listings are built.' },
      { title: 'Launch readiness review', text: 'A final check that product, packaging, content and compliance are aligned before the first order.' }
    ],
    process: [
      { title: 'Position', text: 'We agree your target customer, price point and the specific reasons a buyer should choose your product.' },
      { title: 'Specify', text: 'We document the product, packaging and labeling requirements in one controlled spec.' },
      { title: 'Prepare', text: 'We coordinate compliance checks, barcode planning and the creative handoff for packaging and listings.' },
      { title: 'Hand off', text: 'You approve the final package, and sourcing, creative and launch teams start from the same version.' }
    ],
    deliverables: [
      'Differentiation plan',
      'Product specification sheet',
      'Packaging brief with FBA size-tier targets',
      'Compliance checklist for confirmation with specialists',
      'Brand and messaging handoff document',
      'Launch readiness checklist'
    ],
    benefits: [
      { title: 'A product worth choosing', text: 'Your product is built around what customers say is missing, not just a lower price.' },
      { title: 'One source of truth', text: 'Suppliers, designers and logistics partners work from the same spec.' },
      { title: 'Fewer late surprises', text: 'Compliance and labeling are planned early, so launch dates hold.' }
    ],
    expertise: ['Product differentiation', 'Product specifications', 'Packaging for FBA size tiers', 'Labeling requirements', 'GTIN and variation planning', 'Brand positioning'],
    platforms: ['Amazon', 'Walmart', 'Shopify'],
    audience: ['Founders launching a first brand', 'Brands extending a product line', 'Retail or wholesale brands moving into marketplaces'],
    faqs: [
      { q: 'Do you handle product compliance testing?', a: 'We build the checklist and coordinate with qualified testing labs and compliance providers. We do not give legal or regulatory advice ourselves.' },
      { q: 'Can you design the packaging too?', a: 'Yes. Our packaging design service takes the brief from this stage and produces print-ready files.' },
      { q: 'Do we need Brand Registry before launch?', a: 'Brand Registry requires a trademark application or registration. We plan for it early and coordinate with your trademark attorney.' },
      { q: 'How is this different from product research?', a: 'Research decides which product to make. Private label development decides exactly how to make it different and launch-ready.' },
      { q: 'Can you work with our existing supplier?', a: 'Yes. We can build the spec and packaging brief around your current manufacturer.' }
    ],
    related: ['product-research-sourcing/supplier-sourcing', 'creative/packaging-design', 'amazon/brand-protection'],
    cta: 'Build Your Brand',
    seo: {
      title: 'Private Label Product Development | Hive Ecommerce',
      description: 'Private label product development covering differentiation, specs, packaging briefs and compliance checklists, so you launch ready. Build your brand.'
    },
    businessInputs: [
      'Confirm which compliance and testing providers Hive coordinates with (no partnership claims until confirmed).',
      'Confirm whether naming and trademark coordination is in scope.'
    ]
  },
  {
    slug: 'supply-chain',
    category: 'product-research-sourcing',
    approval: 'approved',
    title: 'Supply Chain & Freight Coordination',
    navLabel: 'Supply Chain',
    icon: 'truck',
    short: 'Freight, prep and FBA inbound planned together, with a landed-cost model you can trust.',
    intro: 'Get stock from the factory to the fulfillment center on time and on budget. We coordinate freight forwarders, prep centers and FBA inbound shipments around one logistics plan. You know your true landed cost per unit, and every shipment has an owner and a schedule.',
    h1: 'Supply chain and freight coordination for Amazon FBA sellers',
    problem: {
      heading: 'Logistics problems show up as stockouts and margin loss',
      points: [
        'Freight quotes leave out duties, fees and surcharges, so landed cost is wrong from the start.',
        'Shipments arrive at prep centers or FBA without the right labels, cartons or appointments.',
        'Late shipments mean stockouts, lost rank and expensive air freight to recover.'
      ]
    },
    solution: {
      heading: 'One plan from factory gate to fulfillment center',
      text: 'We map your supply chain end to end and build a landed-cost model for each SKU. We then coordinate forwarders, customs brokers and prep centers around a shipping schedule tied to your sales forecast and FBA capacity. You get weekly status on every shipment in transit.'
    },
    included: [
      { title: 'Landed-cost model', text: 'Unit cost including freight, duties, brokerage, prep and inbound fees, per SKU.' },
      { title: 'Freight quote comparison', text: 'Sea, air and express options compared on cost, transit time and risk.' },
      { title: 'Forwarder coordination', text: 'Booking support and day-to-day communication with your freight forwarder.' },
      { title: 'Prep center coordination', text: 'Labeling, bundling and inspection instructions for third-party prep centers.' },
      { title: 'FBA inbound planning', text: 'Shipment creation, carton labels and placement decisions aligned to capacity limits.' },
      { title: 'Shipping schedule', text: 'A rolling calendar tied to restock needs, production lead times and seasonal peaks.' },
      { title: 'Documentation checks', text: 'Commercial invoices, packing lists and HS code information reviewed for consistency with your broker.' }
    ],
    process: [
      { title: 'Map', text: 'We document your current suppliers, routes, partners and costs to see where time and money are lost.' },
      { title: 'Model', text: 'We build a landed-cost model and compare shipping options for each product.' },
      { title: 'Schedule', text: 'We create a shipping calendar linked to your forecast, lead times and FBA capacity.' },
      { title: 'Coordinate', text: 'We manage each shipment with forwarders and prep centers and send you weekly status updates.' }
    ],
    deliverables: [
      'Logistics plan covering routes, partners and responsibilities',
      'Landed-cost model per SKU',
      'Freight option comparison',
      'Inbound shipping schedule',
      'Prep center instruction sheets',
      'Weekly shipment status updates'
    ],
    benefits: [
      { title: 'True margin visibility', text: 'Your pricing and ad targets are built on real landed cost.' },
      { title: 'Fewer stockouts', text: 'Shipments are planned from the forecast backward, not booked at the last minute.' },
      { title: 'Clear ownership', text: 'Every shipment has a named owner, a schedule and a status.' }
    ],
    expertise: ['Landed-cost modeling', 'Sea and air freight', 'Incoterms', 'FBA inbound and capacity limits', 'Prep center operations', 'Customs documentation', 'Restock planning'],
    platforms: ['Amazon FBA', 'Walmart Fulfillment Services', '3PL warehouses'],
    audience: ['Growing FBA brands with regular production orders', 'Brands adding new fulfillment channels', 'Founders managing freight alone today'],
    faqs: [
      { q: 'Are you a freight forwarder?', a: 'No. We coordinate your forwarder, broker and prep center so they work to one plan. Bookings and contracts remain between you and those providers.' },
      { q: 'Can you recommend forwarders and prep centers?', a: 'We can suggest options that suit your routes and volumes. You choose the providers and contract with them directly.' },
      { q: 'Do you calculate import duties?', a: 'We include duty estimates in the landed-cost model using information from your customs broker. Final classification and duty rates are confirmed by the broker.' },
      { q: 'How does this connect to inventory planning?', a: 'The shipping schedule is built from your restock forecast. Our inventory management service can own that forecast if you need it.' },
      { q: 'Can you help with Walmart Fulfillment Services?', a: 'Yes. We plan inbound shipments for WFS alongside FBA when you sell on both.' }
    ],
    related: ['operations/inventory-management', 'product-research-sourcing/quality-inspection', 'marketplace-expansion/multichannel-strategy'],
    cta: 'Plan Your Supply Chain',
    seo: {
      title: 'Supply Chain & Freight Coordination | Hive Ecommerce',
      description: 'Freight, prep center and FBA inbound coordination with a per-SKU landed-cost model and a shipping schedule tied to demand. Plan your supply chain.'
    },
    businessInputs: [
      'Confirm whether Hive or partners handle any physical warehousing or prep.',
      'Confirm preferred forwarder and prep center relationships before mentioning any by name.',
      'Confirm the regions and trade lanes covered.'
    ]
  }
]
