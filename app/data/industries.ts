import type { Industry } from '../types/content'

/**
 * Industry landing pages (`/industries/{slug}/`).
 * Compliance notes describe operational considerations only. Hive does not give
 * legal or regulatory advice and coordinates with qualified specialists.
 */
export const industries: Industry[] = [
  {
    slug: 'health-beauty',
    approval: 'approved',
    title: 'Health & Beauty',
    icon: 'spark',
    short: 'Marketplace growth for skincare, cosmetics and personal care brands.',
    h1: 'Amazon and marketplace growth for health and beauty brands',
    intro: 'Grow your beauty brand in one of the most crowded categories on Amazon and Walmart. We connect listing content, creative, advertising and operations so your products stand out, stay compliant with marketplace rules and stay in stock. You get a team that understands category approvals, ingredient claims, hazmat reviews and the creative standards beauty shoppers expect.',
    challenges: [
      { title: 'Crowded, creative-led search results', text: 'Beauty shoppers compare texture, results and ingredients at a glance. Generic images and copy get lost among hundreds of similar products.' },
      { title: 'Claims that must stay within the rules', text: 'Marketplaces restrict drug-like and medical claims on cosmetics. Copy that overreaches can lead to suppressed listings or account health issues.' },
      { title: 'Shade, size and variation complexity', text: 'Many variations, bundles and refills make catalog structure, reviews and inventory harder to manage well.' }
    ],
    nuances: [
      'Some beauty and topical subcategories require marketplace approval before you can list, and approval requirements can change. We prepare the documents marketplaces typically request and manage the submission.',
      'Aerosols, nail polish, fragrances and other flammable products are often classified as hazmat or dangerous goods. Safety Data Sheets and accurate product details are needed before FBA or WFS will accept them.',
      'Cosmetic labeling and claims are regulated. We keep copy within marketplace content policies and coordinate with your qualified regulatory advisers on label and claims questions.',
      'Products with expiration dates have FBA requirements for date labeling and remaining shelf life, which affects how you plan production and inbound shipments.',
      'Gift sets and holiday bundles create strong seasonal demand, so creative, inventory and advertising plans need to start well before Q4.',
      'Variation families for shades and sizes need careful parent-child structure so reviews and rank are shared correctly.'
    ],
    services: [
      'creative/listing-images',
      'creative/a-plus-content',
      'amazon/listing-optimization',
      'amazon/ppc-management',
      'amazon/account-health',
      'marketplace-expansion/tiktok-shop'
    ],
    faqs: [
      { q: 'Can you help us get approved in a gated beauty category?', a: 'Yes. We review the current requirements for your category, help you gather the documents marketplaces typically request, such as invoices or safety documentation, and manage the submission. Approval decisions rest with the marketplace.' },
      { q: 'Can you check our product claims?', a: 'We write copy that follows marketplace content policies and flag claims that commonly cause problems. Legal and regulatory review of your labels and claims should come from qualified specialists, and we coordinate with yours.' },
      { q: 'How do you handle hazmat products like aerosols?', a: 'We help you prepare accurate product details and Safety Data Sheets for dangerous goods review, track the classification and plan inventory around any storage or shipping restrictions.' },
      { q: 'Is TikTok Shop a good fit for beauty brands?', a: 'It can be, because beauty products are well suited to demonstration content. We assess fit for your products, margins and team capacity before recommending a launch.' }
    ],
    seo: {
      title: 'Amazon Agency for Health & Beauty Brands | Hive Ecommerce',
      description: 'Marketplace growth for health and beauty brands: compliant listings, creative, PPC and hazmat-aware operations on Amazon and Walmart. Get a free audit.'
    }
  },
  {
    slug: 'supplements-wellness',
    approval: 'approved',
    title: 'Supplements & Wellness',
    icon: 'pulse',
    short: 'Careful, policy-aware growth for supplement and wellness brands.',
    h1: 'Amazon growth for supplement and wellness brands',
    intro: 'Build a supplement brand shoppers trust and marketplaces accept. We plan listings, creative and advertising around strict content policies, documentation requirements and the subscription-driven economics of the category. You get careful claims language, clear unit economics and a team that coordinates with your regulatory and quality advisers instead of guessing.',
    challenges: [
      { title: 'Strict rules on claims', text: 'Disease claims and unsupported health promises are not allowed. One overreaching bullet can trigger a listing removal or account health issue.' },
      { title: 'Documentation and testing requirements', text: 'Marketplaces can require proof of testing, labeling and manufacturing standards, and listings without it may be blocked or removed.' },
      { title: 'Repeat purchase economics', text: 'Profit depends on reorders and Subscribe & Save, so advertising decisions need to account for lifetime value, not just the first order.' }
    ],
    nuances: [
      'In the US, supplement copy should stay within structure-function language and avoid disease claims. We write carefully within marketplace policies and coordinate with your qualified regulatory advisers on label and claims review.',
      'Amazon may require dietary supplements to be verified through an approved third-party testing and certification process. We help you prepare and track the required documentation.',
      'Supplements and some wellness products are restricted or gated categories, and requirements vary by product type and marketplace.',
      'Expiration dating, lot tracking and shelf-life rules affect FBA inbound planning and production runs.',
      'Ingestible products face added scrutiny on reviews and customer complaints, so support and account health monitoring need to be consistent.',
      'Demand often rises around the new year and wellness seasons, which affects restock timing and ad budgets.'
    ],
    services: [
      'amazon/listing-optimization',
      'amazon/account-health',
      'amazon/ppc-management',
      'operations/inventory-management',
      'creative/a-plus-content',
      'operations/customer-support'
    ],
    faqs: [
      { q: 'Can you make sure our supplement claims are compliant?', a: 'We write within marketplace content policies and flag language that commonly causes problems. We do not give legal or regulatory advice, so final claims and label review should come from qualified specialists. We coordinate with yours.' },
      { q: 'Can you help with Amazon’s supplement testing requirements?', a: 'Yes. We help you understand the current documentation Amazon asks for, organize the submission with your testing partner and track the status of each ASIN.' },
      { q: 'How do you approach PPC for supplements?', a: 'We set targets based on contribution margin and repeat purchase value, not just first-order ACoS, and we monitor search terms closely to avoid irrelevant or policy-sensitive traffic.' },
      { q: 'Our listing was removed for a claims issue. Can you help?', a: 'Yes. We review the notice, revise the listing content within policy and prepare the response or appeal. We cannot promise an outcome or timeline, as the decision rests with the marketplace.' }
    ],
    seo: {
      title: 'Amazon Agency for Supplement Brands | Hive Ecommerce',
      description: 'Policy-aware Amazon growth for supplement and wellness brands: careful listing claims, testing documentation support, profit-led PPC and stock planning.'
    }
  },
  {
    slug: 'home-kitchen',
    approval: 'approved',
    title: 'Home & Kitchen',
    icon: 'package',
    short: 'Listing, creative and operations support for home and kitchen brands.',
    h1: 'Marketplace growth for home and kitchen brands',
    intro: 'Help shoppers picture your product in their home, then make sure it arrives in one piece. We combine lifestyle creative, keyword-led listings and profit-focused advertising with the operational detail this category needs: dimensional fees, packaging that protects, safety documentation and seasonal stock planning. You get one connected plan from listing to delivery.',
    challenges: [
      { title: 'Shoppers need to see scale and use', text: 'Size, materials and how a product fits into a real kitchen or room are hard to show. Weak visuals lead to returns and low conversion.' },
      { title: 'Size and weight drive fees', text: 'Large, heavy or fragile products carry higher fulfillment and storage fees that can quietly erase margin.' },
      { title: 'Damage and return risk', text: 'Breakable items and products with assembly steps create returns and negative reviews when packaging or instructions fall short.' }
    ],
    nuances: [
      'Oversize and bulky products carry higher FBA fees and storage costs, so packaging dimensions and unit economics should be reviewed before production.',
      'Food-contact items, such as cookware and storage containers, may need material and safety documentation. We coordinate with your compliance specialists and help keep listings consistent with your test reports.',
      'Electrical appliances may require safety certification documentation for marketplace review. We help gather and organize what is requested.',
      'Some products may need California Proposition 65 warnings. We coordinate with your qualified advisers to decide whether a warning applies and keep listings consistent.',
      'Gift-led demand around holidays and seasonal decor shifts mean creative, stock and advertising plans need to start months ahead.',
      'Fragile items benefit from packaging tested for marketplace fulfillment networks to reduce damage and returns.'
    ],
    services: [
      'creative/listing-images',
      'creative/product-photography',
      'amazon/listing-optimization',
      'amazon/ppc-management',
      'operations/inventory-management',
      'creative/packaging-design'
    ],
    faqs: [
      { q: 'How do you reduce returns for home products?', a: 'We review return reasons and reviews, then improve images, dimensions, size comparisons, instructions and packaging so shoppers know exactly what they are buying.' },
      { q: 'Can you help lower our FBA fees?', a: 'We review your product dimensions, packaging and storage patterns to find fee drivers you can change, and we check fee charges for errors that may be eligible for reimbursement.' },
      { q: 'Do you offer lifestyle photography?', a: 'Yes. Our creative team plans and produces lifestyle and studio imagery that shows scale, materials and use in a real setting.' },
      { q: 'When should we start planning for Q4?', a: 'Earlier than most brands do. Inbound lead times, capacity limits and creative production all take time, so we build the Q4 plan well in advance of peak season.' }
    ],
    seo: {
      title: 'Amazon Agency for Home & Kitchen Brands | Hive Ecommerce',
      description: 'Marketplace growth for home and kitchen brands: lifestyle creative, keyword-led listings, PPC and fee-aware inventory planning. Get a free audit.'
    }
  },
  {
    slug: 'pet-supplies',
    approval: 'approved',
    title: 'Pet Supplies',
    icon: 'tag',
    short: 'Growth for pet brands across food, treats, toys and care products.',
    h1: 'Amazon and marketplace growth for pet supply brands',
    intro: 'Win the trust of pet owners who read every review and come back again and again. We help pet brands build listings and creative that answer real owner questions, run advertising around repeat purchase value and keep consumables in stock. Where products touch food, pesticides or health, we flag the requirements early and coordinate with qualified specialists.',
    challenges: [
      { title: 'Owners research carefully', text: 'Pet owners read ingredients, sizing and reviews closely. Listings that leave questions unanswered lose the sale.' },
      { title: 'Consumables depend on repeat orders', text: 'Food, treats and supplies are bought on a cycle. Stockouts break the habit and send loyal customers to a competitor.' },
      { title: 'Regulated product types', text: 'Pet food, flea and tick products and pet supplements can fall under specific rules that affect listing approval and copy.' }
    ],
    nuances: [
      'Flea and tick treatments and other pest control products can be regulated as pesticides, and marketplaces may require registration details before listing. We coordinate with your regulatory specialists on what applies.',
      'Pet food and treats may face labeling and state registration requirements. We keep listing content consistent with your approved labels and coordinate with your advisers.',
      'Pet supplement copy needs the same caution as human supplements, avoiding claims to treat or prevent disease.',
      'Size and breed fit drive returns for collars, harnesses, beds and crates, so sizing charts and comparison images matter.',
      'Subscribe & Save and repeat purchase behavior make consistent stock and pricing especially important.',
      'Seasonal demand appears around holidays, summer travel and outdoor seasons for some product types.'
    ],
    services: [
      'amazon/listing-optimization',
      'creative/listing-images',
      'amazon/ppc-management',
      'operations/inventory-management',
      'operations/customer-support',
      'walmart/account-management'
    ],
    faqs: [
      { q: 'Can you sell flea and tick products for us?', a: 'We can support listings for these products once the regulatory requirements are confirmed. We coordinate with your regulatory specialists on registrations and help supply the details marketplaces request.' },
      { q: 'How do you approach advertising for pet consumables?', a: 'We look at repeat purchase rates and contribution margin by product, so targets reflect the value of a returning customer rather than just the first order.' },
      { q: 'Can you reduce returns on sized products?', a: 'Yes. Clear sizing charts, fit guidance in images and answers to common questions in bullets and A+ content help owners choose correctly the first time.' },
      { q: 'Is Walmart worth it for pet brands?', a: 'It can be, especially for consumables. We assess demand, competition and your operational readiness before recommending an expansion plan.' }
    ],
    seo: {
      title: 'Amazon Agency for Pet Supply Brands | Hive Ecommerce',
      description: 'Marketplace growth for pet brands: owner-focused listings and creative, repeat-purchase PPC, stock planning and compliant support. Get a free growth audit.'
    }
  },
  {
    slug: 'baby-kids',
    approval: 'approved',
    title: 'Baby & Kids',
    icon: 'shield',
    short: 'Safety-first marketplace growth for baby, toy and children’s product brands.',
    h1: 'Marketplace growth for baby and kids product brands',
    intro: 'Sell children’s products with the documentation, care and clarity parents and marketplaces expect. We help baby and kids brands prepare compliance documents for marketplace review, build listings that answer safety and age questions clearly, and plan around gift seasons. Testing and certification decisions stay with accredited labs and qualified specialists, and we coordinate with them closely.',
    challenges: [
      { title: 'Documentation before you can sell', text: 'Many children’s products need safety testing and certificates before marketplaces will allow them, and missing paperwork can block a launch.' },
      { title: 'Parents need confidence', text: 'Age ranges, materials, safety features and warnings must be clear. Vague listings lose trust and invite complaints.' },
      { title: 'Gift-driven seasonality', text: 'Holiday and birthday gifting create sharp demand peaks that need early stock, creative and advertising plans.' }
    ],
    nuances: [
      'In the US, children’s products generally need third-party testing by an accepted lab and a Children’s Product Certificate under CPSIA. We help you organize and submit these documents and coordinate with your testing lab and compliance specialists.',
      'Amazon may require safety documentation, such as test reports and certificates, for toys and baby products before listing or during review.',
      'Children’s products often need permanent tracking labels and age-appropriate warnings, such as small-parts choking hazard warnings, on packaging and listings.',
      'Some product types, such as cribs, car seats and infant sleep products, face specific safety standards and closer marketplace review.',
      'Age grading and warnings should be consistent across packaging, listing copy and images.',
      'Q4 gifting drives much of the year’s demand for toys, so inventory and creative should be ready well before peak season.'
    ],
    services: [
      'product-research-sourcing/quality-inspection',
      'product-research-sourcing/private-label',
      'amazon/listing-optimization',
      'amazon/account-health',
      'creative/packaging-design',
      'amazon/product-launch'
    ],
    faqs: [
      { q: 'Can you get our toys certified?', a: 'Testing and certification are done by accredited labs, and compliance decisions should involve qualified specialists. We help you organize the documents, coordinate with your lab and submit what marketplaces request.' },
      { q: 'Amazon is asking for a Children’s Product Certificate. Can you help?', a: 'Yes. We review the request, help you gather the certificate and supporting test reports, and manage the submission and follow-up in Seller Central.' },
      { q: 'How do you write listings for children’s products?', a: 'We state age ranges, materials, safety features and warnings clearly and consistently with your packaging, and avoid claims your documentation does not support.' },
      { q: 'When should we start preparing for the holiday season?', a: 'Early. Testing, production and inbound lead times are long in this category, so we build the plan months before peak demand.' }
    ],
    seo: {
      title: 'Amazon Agency for Baby & Kids Brands | Hive Ecommerce',
      description: 'Marketplace growth for baby and kids brands: CPSIA document support, clear safety-focused listings, packaging and launch plans. Get a free growth audit.'
    }
  },
  {
    slug: 'sports-outdoors',
    approval: 'approved',
    title: 'Sports & Outdoors',
    icon: 'compass',
    short: 'Season-aware growth for fitness, camping, cycling and outdoor brands.',
    h1: 'Amazon and marketplace growth for sports and outdoors brands',
    intro: 'Be ready when the season starts, and stay profitable when it ends. We help sports and outdoor brands plan inventory and advertising around seasonal demand, show performance and durability in creative, and handle the operational details of bulky items, restricted products and hazmat classifications. You get one plan across listings, ads and stock.',
    challenges: [
      { title: 'Short, sharp seasons', text: 'Demand for many products peaks in a narrow window. Arriving late or ordering too much both hurt the year.' },
      { title: 'Performance must be proven', text: 'Shoppers compare specs, materials and durability. Listings and creative need to show how a product performs in real conditions.' },
      { title: 'Bulky and restricted products', text: 'Large equipment, fuel canisters, batteries and blades can bring higher fees, hazmat reviews or listing restrictions.' }
    ],
    nuances: [
      'Seasonal demand means restock and inbound dates need to be planned around peak windows, with a clear plan for end-of-season stock.',
      'Camping fuel, CO2 cartridges, lithium batteries and some lubricants can be classified as hazmat, and they need Safety Data Sheets and correct product details for FBA review.',
      'Oversize items such as bikes, kayaks and fitness equipment carry higher fees, so dimensions and packaging affect unit economics.',
      'Some products, such as bicycle helmets, face specific safety standards and marketplace documentation requests. We coordinate with your compliance specialists on what applies.',
      'Knives, certain outdoor tools and weapon-adjacent products may be restricted or require approval on some marketplaces.',
      'Sizing and fit for apparel, footwear and protective gear drive returns, so size guidance needs to be clear.'
    ],
    services: [
      'operations/inventory-management',
      'amazon/ppc-management',
      'creative/product-video',
      'amazon/listing-optimization',
      'marketplace-expansion/multichannel-strategy',
      'walmart/advertising'
    ],
    faqs: [
      { q: 'How do you plan for seasonal peaks?', a: 'We work backward from your peak window, setting production, inbound and advertising milestones, and we agree on an end-of-season plan for remaining stock before the season starts.' },
      { q: 'Can you help list hazmat outdoor products?', a: 'Yes. We help you prepare Safety Data Sheets and accurate product details for dangerous goods review, and we plan inventory around any storage or shipping limits.' },
      { q: 'How do you show product performance in listings?', a: 'Through specs that answer real buyer questions, comparison charts, in-use photography and short product videos that show the product in real conditions.' },
      { q: 'Should we sell on Walmart as well as Amazon?', a: 'Many sports and outdoor brands can, but it depends on your products, pricing and operations. We assess fit and plan an expansion that protects your Amazon business.' }
    ],
    seo: {
      title: 'Amazon Agency for Sports & Outdoors Brands | Hive Ecommerce',
      description: 'Marketplace growth for sports and outdoor brands: seasonal inventory, hazmat-aware operations, performance-led creative and profit-led PPC. Get an audit.'
    }
  }
]
