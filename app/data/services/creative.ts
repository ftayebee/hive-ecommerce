import type { Service } from '../../types/content'

/**
 * D. Creative & Branding
 * Hub: /services/creative/
 */
export const creativeServices: Service[] = [
  {
    slug: 'listing-images',
    category: 'creative',
    approval: 'approved',
    title: 'Listing Images & Infographics',
    navLabel: 'Listing Images',
    icon: 'layers',
    short: 'Image stacks designed to answer buyer questions and win the click and the sale.',
    intro: 'Turn your image gallery into your strongest salesperson. We design listing images that answer the questions shoppers ask before they buy: what it is, why it is better, how big it is and what comes in the box. Every image has a job, and the full stack follows marketplace image rules.',
    h1: 'Amazon listing images and infographics designed to convert',
    problem: {
      heading: 'Shoppers decide from your images before they read a word',
      points: [
        'Main images that blend into search results lose the click to competitors with clearer visuals.',
        'Secondary images repeat the same angle, so key benefits, sizing and contents go unexplained.',
        'Text-heavy infographics are unreadable on a phone, where most shoppers browse.'
      ]
    },
    solution: {
      heading: 'An image stack planned like a sales conversation',
      text: 'We start with keyword and review research to learn what buyers care about and what makes them hesitate. Each image is then assigned a single message, from the main image through infographics, lifestyle, comparison and in-the-box shots. Designs are built mobile-first and checked against marketplace image requirements before delivery.'
    },
    included: [
      { title: 'Buyer research', text: 'Review and competitor analysis to identify the benefits, objections and questions your images must answer.' },
      { title: 'Image stack plan', text: 'A slot-by-slot plan that gives every image one clear message.' },
      { title: 'Main image', text: 'A compliant white-background hero image built to stand out in search results.' },
      { title: 'Infographics', text: 'Feature, benefit and dimension graphics with short, readable copy.' },
      { title: 'Lifestyle compositions', text: 'Images that show your product in use, in context and at the right scale.' },
      { title: 'Comparison and contents', text: 'Clear visuals that show what sets you apart and exactly what is in the box.' },
      { title: 'Mobile-first review', text: 'Every image checked at phone size for legibility and impact.' },
      { title: 'Source files', text: 'Layered design files so your team can update images later.' }
    ],
    process: [
      { title: 'Research', text: 'We study your reviews, competitors and keywords to find what shoppers need to see.' },
      { title: 'Plan', text: 'We map each image slot to one message and agree the plan and copy with you.' },
      { title: 'Design', text: 'We design the full stack, then share it for one consolidated round of feedback.' },
      { title: 'Deliver', text: 'We finalize, check compliance and deliver upload-ready files and source files.' }
    ],
    deliverables: [
      'Image stack plan with copy for each slot',
      'Full listing image set per ASIN, including main, infographic, lifestyle and comparison images',
      'Upload-ready files sized to marketplace specifications',
      'Layered source files',
      'Revision rounds as agreed in scope'
    ],
    benefits: [
      { title: 'More clicks from search', text: 'A clear, compliant main image helps your listing stand out on the results page.' },
      { title: 'Fewer unanswered questions', text: 'Shoppers see sizing, benefits and contents without scrolling to the description.' },
      { title: 'Built for phones', text: 'Designs are tested at mobile size, where most browsing happens.' }
    ],
    expertise: ['Amazon image requirements', 'Infographic design', 'Conversion copywriting', 'Review mining', 'Mobile-first design', 'Adobe Photoshop and Illustrator', '3D product rendering'],
    platforms: ['Amazon', 'Walmart', 'Shopify', 'TikTok Shop', 'eBay', 'Etsy'],
    audience: ['Brands launching new products', 'Sellers with listings that get traffic but do not convert', 'Brands refreshing a dated catalog'],
    faqs: [
      { q: 'Do you need product photos to start?', a: 'Good photography gives the best result. If you do not have it, we can plan a shoot or use 3D renders built from your product files.' },
      { q: 'How many images are in a set?', a: 'We plan a full stack for each ASIN covering the main image and every secondary slot. The exact count is confirmed in your scope.' },
      { q: 'Will the images meet Amazon’s rules?', a: 'Yes. Main images are built to current Amazon image requirements, and we review secondary images against marketplace policy before delivery.' },
      { q: 'Can you adapt the images for Walmart or Shopify?', a: 'Yes. We can resize and adjust the set for other marketplaces and your own store.' },
      { q: 'Do we own the final files?', a: 'Yes. You receive upload-ready files and layered source files for your use.' },
      { q: 'How many revision rounds are included?', a: 'Revision rounds are set out in your project scope before work starts, so there are no surprises.' }
    ],
    related: ['creative/a-plus-content', 'amazon/listing-optimization', 'creative/product-photography'],
    cta: 'See Our Creative Work',
    seo: {
      title: 'Amazon Listing Images & Infographics | Hive Ecommerce',
      description: 'Amazon listing images and infographics planned from buyer research, built mobile-first and to marketplace rules. See our creative work and request a quote.'
    },
    businessInputs: [
      'Confirm the standard image count per set (service architecture suggests 7–9 per ASIN).',
      'Confirm the number of revision rounds included and typical turnaround time.',
      'Confirm whether 3D rendering is in-house.'
    ]
  },
  {
    slug: 'a-plus-content',
    category: 'creative',
    approval: 'approved',
    title: 'A+ Content & Premium A+',
    navLabel: 'A+ Content',
    icon: 'palette',
    short: 'Brand-story modules that answer objections, build trust and cross-sell your range.',
    intro: 'Give shoppers the reasons to choose your brand, right below the fold. We plan, write and design A+ and Premium A+ Content that tells your brand story, answers objections and moves buyers to other products in your range. Every module is designed for mobile first and built within Amazon’s content rules.',
    h1: 'Amazon A+ content design and Premium A+ that sells the brand',
    problem: {
      heading: 'Most A+ Content repeats the listing images',
      points: [
        'Modules are filled with the same visuals as the image stack, so shoppers learn nothing new.',
        'Copy is either missing or too long to read on a phone.',
        'Cross-sell modules are skipped, so shoppers leave instead of exploring your range.'
      ]
    },
    solution: {
      heading: 'A+ Content planned as the second half of your sales story',
      text: 'We plan A+ Content alongside your listing images, so each part does a different job. The modules cover brand story, key differentiators, usage and comparisons, with short copy written for scanning. We prepare upload-ready assets, submit them in Seller Central on your behalf when you give access, and track any rejections through to approval.'
    },
    included: [
      { title: 'Content strategy', text: 'A module plan that complements your listing images rather than repeating them.' },
      { title: 'Copywriting', text: 'Short, scannable copy that answers objections and supports your keywords.' },
      { title: 'Module design', text: 'Custom designs for standard A+ modules and Premium A+ where your account is eligible.' },
      { title: 'Brand Story', text: 'A Brand Story carousel that introduces your brand and links to your wider range.' },
      { title: 'Comparison charts', text: 'Cross-sell charts that guide shoppers to the right product in your catalog.' },
      { title: 'Mobile optimization', text: 'Layouts and text sizes checked on mobile, where A+ is most often seen.' },
      { title: 'Upload and approval', text: 'Submission in Seller Central and follow-up on any content rejections.' }
    ],
    process: [
      { title: 'Audit', text: 'We review your current listing, A+ and competitors to find gaps in the story.' },
      { title: 'Plan', text: 'We agree the module layout, key messages and copy with you.' },
      { title: 'Design', text: 'We design the modules and share them for one consolidated round of feedback.' },
      { title: 'Publish', text: 'We upload the content, manage the approval process and confirm it is live.' }
    ],
    deliverables: [
      'A+ module plan and copy',
      'Designed A+ or Premium A+ modules',
      'Brand Story carousel',
      'Comparison chart for cross-selling',
      'Upload-ready image files and layered source files',
      'Seller Central submission and approval tracking'
    ],
    benefits: [
      { title: 'A clearer brand story', text: 'Shoppers see who you are and why your product is different.' },
      { title: 'More range discovery', text: 'Comparison and Brand Story modules guide buyers to other products you sell.' },
      { title: 'Consistent across ASINs', text: 'A shared design system keeps your catalog looking like one brand.' }
    ],
    expertise: ['Amazon A+ Content', 'Premium A+ Content', 'Brand Story', 'Conversion copywriting', 'Brand Registry', 'Mobile-first layout'],
    platforms: ['Amazon', 'Walmart (Rich Media)'],
    audience: ['Brand Registry sellers', 'Brands with several related products', 'Brands relaunching or repositioning a product'],
    faqs: [
      { q: 'Who can publish A+ Content?', a: 'A+ Content is available to brand owners enrolled in Amazon Brand Registry. We can help with enrollment through our brand protection service.' },
      { q: 'What is the difference between A+ and Premium A+?', a: 'Premium A+ offers larger, more interactive modules, including video and hotspot options. Amazon sets the eligibility rules, and we check your account before planning.' },
      { q: 'Do you write the copy too?', a: 'Yes. Copy is planned with the design, so the words and visuals carry the same message.' },
      { q: 'What if Amazon rejects the content?', a: 'We review the rejection reason, make the required changes and resubmit until the content is approved.' },
      { q: 'Can you create A+ for a whole catalog?', a: 'Yes. For larger catalogs we build a shared template system so content stays consistent and faster to produce.' }
    ],
    related: ['creative/listing-images', 'creative/brand-store', 'amazon/listing-optimization'],
    cta: 'Get A+ Content',
    seo: {
      title: 'Amazon A+ Content Design | Hive Ecommerce',
      description: 'Amazon A+ content design and Premium A+ modules with strategy, copy and mobile-first layouts that tell your brand story and cross-sell. Get A+ Content now.'
    },
    businessInputs: [
      'Confirm whether Hive uploads content directly in Seller Central for all clients, or only for managed accounts.',
      'Confirm whether Walmart Rich Media is offered at launch.'
    ]
  },
  {
    slug: 'brand-store',
    category: 'creative',
    approval: 'approved',
    title: 'Brand Store Design',
    navLabel: 'Brand Store',
    icon: 'store',
    short: 'Multi-page Amazon Brand Stores with clear navigation and shoppable layouts.',
    intro: 'Give shoppers a branded place to explore your full range on Amazon. We plan, design and build multi-page Brand Stores with clear navigation, shoppable layouts and a consistent visual identity. Your Store becomes a useful destination for ads, social traffic and returning customers, not a page nobody visits.',
    h1: 'Amazon storefront design for brands that want shoppers to browse',
    problem: {
      heading: 'Many Brand Stores are a single page of product tiles',
      points: [
        'Shoppers cannot find the right product because navigation does not match how they shop.',
        'Store design looks different from your listings and website, which weakens trust.',
        'Ads and external traffic land on a Store with no clear path to purchase.'
      ]
    },
    solution: {
      heading: 'A Store built around how your customers shop',
      text: 'We plan your Store architecture around categories, use cases or customer needs, then design each page with your brand system. Pages combine shoppable images, product grids, video and short copy. We build the Store in Amazon’s Store builder, submit it for review and set up page structures that work as ad landing pages.'
    },
    included: [
      { title: 'Store architecture', text: 'A page and navigation plan based on how your customers browse and search.' },
      { title: 'Homepage design', text: 'A branded homepage that introduces your range and routes shoppers quickly.' },
      { title: 'Category pages', text: 'Subpages for each product line, use case or collection.' },
      { title: 'Shoppable imagery', text: 'Lifestyle images with product tags that let shoppers buy directly.' },
      { title: 'Video and motion', text: 'Placement for brand and product video where it supports the story.' },
      { title: 'Store build', text: 'Full build in Amazon’s Store builder, with mobile and desktop previews checked.' },
      { title: 'Ad landing pages', text: 'Page structures ready to receive Sponsored Brands and external traffic.' }
    ],
    process: [
      { title: 'Plan', text: 'We review your catalog, customers and competitors and propose a Store map.' },
      { title: 'Design', text: 'We design key page templates and share them for consolidated feedback.' },
      { title: 'Build', text: 'We build every page in the Store builder and check mobile and desktop layouts.' },
      { title: 'Publish', text: 'We submit the Store for review, manage any changes and confirm it is live.' }
    ],
    deliverables: [
      'Store architecture and navigation map',
      'Homepage and subpage designs',
      'Shoppable lifestyle images',
      'Complete Store build in Seller Central',
      'Ad landing page recommendations',
      'Layered source files'
    ],
    benefits: [
      { title: 'Easier browsing', text: 'Shoppers find the right product through navigation that mirrors how they shop.' },
      { title: 'A home for your traffic', text: 'Ads and social traffic land on pages designed to convert.' },
      { title: 'One consistent brand', text: 'Your Store, listings and A+ Content look and sound like the same company.' }
    ],
    expertise: ['Amazon Stores builder', 'Information architecture', 'Shoppable images', 'Sponsored Brands landing pages', 'Store insights', 'Brand identity systems'],
    platforms: ['Amazon'],
    audience: ['Brand Registry sellers with several product lines', 'Brands running Sponsored Brands campaigns', 'Brands sending social or influencer traffic to Amazon'],
    faqs: [
      { q: 'Do we need Brand Registry for a Store?', a: 'Yes. Amazon Stores are available to brands enrolled in Brand Registry.' },
      { q: 'How many pages will our Store have?', a: 'It depends on your catalog. We propose a page map in the planning stage and confirm the count in your scope.' },
      { q: 'Can you redesign an existing Store?', a: 'Yes. We can review your Store insights, keep what works and rebuild the rest.' },
      { q: 'Will the Store work with our ads?', a: 'Yes. We plan pages that can serve as landing pages for Sponsored Brands and external campaigns.' },
      { q: 'Do you need new photography?', a: 'Not always. We start with your existing assets and recommend new photography only where it would make a clear difference.' }
    ],
    related: ['creative/a-plus-content', 'amazon/ppc-management', 'creative/product-photography'],
    cta: 'Design Your Store',
    seo: {
      title: 'Amazon Storefront Design | Hive Ecommerce',
      description: 'Amazon storefront design with clear navigation, shoppable layouts and a full build in the Store builder, ready for ad traffic. Design your Brand Store.'
    },
    businessInputs: [
      'Confirm whether Store builds include ongoing seasonal updates or are project-only.'
    ]
  },
  {
    slug: 'product-photography',
    category: 'creative',
    approval: 'approved',
    title: 'Product Photography',
    icon: 'camera',
    short: 'Studio and lifestyle photography planned around how your listings and ads will use it.',
    intro: 'Get product photos that are ready for listings, ads and your store from day one. We plan every shoot around the images your marketplace listings need, then deliver edited white-background and lifestyle photography. Each shot list is tied to a purpose, so you do not pay for photos you will never use.',
    h1: 'Product photography for Amazon and ecommerce listings',
    problem: {
      heading: 'Photos taken without a plan rarely fit the listing',
      points: [
        'Shoots produce dozens of similar angles but miss the scale, detail and in-use shots buyers need.',
        'Lighting and backgrounds do not meet marketplace main-image requirements.',
        'Images are not cropped or composed with space for infographic text.'
      ]
    },
    solution: {
      heading: 'A shot list built from your listing plan',
      text: 'We start with how the images will be used: main image, infographics, lifestyle, A+ Content and ads. The shot list, props and set direction follow from that plan. After the shoot, images are color-corrected, retouched and exported to the specifications each channel needs.'
    },
    included: [
      { title: 'Shot list planning', text: 'A list of required shots tied to each listing slot, A+ module and ad format.' },
      { title: 'White-background photography', text: 'Clean studio images suitable for marketplace main images.' },
      { title: 'Detail and scale shots', text: 'Close-ups of materials and features, and shots that make size clear.' },
      { title: 'Lifestyle photography', text: 'Styled sets that show your product in use and in context.' },
      { title: 'Art direction', text: 'Props, styling and composition guided by your brand and the planned layouts.' },
      { title: 'Retouching', text: 'Color correction, cleanup and background work for every selected image.' },
      { title: 'Channel exports', text: 'Files sized and formatted for each marketplace, your store and ads.' }
    ],
    process: [
      { title: 'Brief', text: 'We agree the shot list, styling and usage for each image with you.' },
      { title: 'Prepare', text: 'You ship samples, and we prepare props, sets and lighting for each shot.' },
      { title: 'Shoot', text: 'We photograph every item on the shot list and select the strongest frames.' },
      { title: 'Deliver', text: 'We retouch, export and deliver final images organized by channel and use.' }
    ],
    deliverables: [
      'Shot list and creative brief',
      'Edited white-background image set',
      'Edited lifestyle image set',
      'Detail and scale images',
      'Files exported for each channel',
      'RAW files on request'
    ],
    benefits: [
      { title: 'No wasted shots', text: 'Every photo is planned for a specific listing slot, module or ad.' },
      { title: 'Compliant main images', text: 'White-background shots are prepared for marketplace main-image rules.' },
      { title: 'Ready for design', text: 'Compositions leave room for infographic text and A+ layouts.' }
    ],
    expertise: ['Studio product photography', 'Lifestyle photography', 'Art direction', 'Retouching', 'Amazon main image requirements', 'Color management'],
    platforms: ['Amazon', 'Walmart', 'Shopify', 'TikTok Shop', 'Etsy', 'Social and paid ads'],
    audience: ['Brands launching new products', 'Brands with outdated or inconsistent photography', 'Brands building a full listing and A+ refresh'],
    faqs: [
      { q: 'Where are shoots carried out?', a: 'Shoots are carried out in a professional studio. We confirm the location and sample shipping details when we agree your brief.' },
      { q: 'Do we need to send products?', a: 'Yes. We need finished samples in final packaging. We confirm how many units per SKU in the brief.' },
      { q: 'Can you provide models?', a: 'Lifestyle shoots with models can be arranged. Model fees and usage rights are confirmed in your quote.' },
      { q: 'Do we get the RAW files?', a: 'Edited images are included as standard. RAW files are available on request.' },
      { q: 'Will you return our samples?', a: 'Sample return or disposal is agreed in your brief, and return shipping is quoted separately.' }
    ],
    related: ['creative/listing-images', 'creative/product-video', 'creative/a-plus-content'],
    cta: 'Book a Shoot',
    seo: {
      title: 'Amazon Product Photography | Hive Ecommerce',
      description: 'Product photography for Amazon and ecommerce: white-background, detail and lifestyle shots planned around your listings and ready to use. Book a shoot.'
    },
    businessInputs: [
      'Confirm whether photography is in-house or through a partner studio, and the studio location.',
      'Confirm whether model shoots, on-location shoots and sample returns are offered, and how they are priced.',
      'Confirm turnaround time from sample receipt to delivery.'
    ]
  },
  {
    slug: 'product-video',
    category: 'creative',
    approval: 'approved',
    title: 'Product Video & 3D Renders',
    navLabel: 'Product Video & 3D',
    icon: 'video',
    short: 'Listing videos, 3D renders and animated explainers that show what photos cannot.',
    intro: 'Show shoppers how your product works, not just how it looks. We produce listing videos, 3D renders and animated infographics that explain features, scale and use in seconds. Every video is planned for where it will play, whether that is a listing, a Sponsored Brands ad, your Store or TikTok Shop.',
    h1: 'Product video and 3D renders for Amazon listings and ads',
    problem: {
      heading: 'Some products are hard to understand from still images',
      points: [
        'Shoppers cannot see how the product moves, folds, assembles or performs.',
        'Videos made for one channel are reused in formats and lengths that do not fit others.',
        'Products still in development have no photos, which delays listings and launch creative.'
      ]
    },
    solution: {
      heading: 'Video and 3D planned around each placement',
      text: 'We script videos around the questions shoppers ask, then produce them in the aspect ratios and lengths each placement needs. For products in development or hard to photograph, we build 3D models from your files or samples and render clean, consistent visuals. Animated infographics explain features with motion and short text.'
    },
    included: [
      { title: 'Concept and script', text: 'A short script and storyboard built from your key benefits and buyer questions.' },
      { title: 'Listing videos', text: 'Product videos sized and paced for marketplace listing galleries.' },
      { title: 'Ad cuts', text: 'Short versions formatted for Sponsored Brands video and social placements.' },
      { title: '3D modeling', text: 'Accurate 3D models built from CAD files, drawings or physical samples.' },
      { title: '3D renders', text: 'Photoreal studio and lifestyle renders for listings, A+ and pre-launch use.' },
      { title: 'Animated infographics', text: 'Motion graphics that explain features, materials and dimensions.' },
      { title: 'Captions and music', text: 'On-screen text for sound-off viewing and licensed music where needed.' }
    ],
    process: [
      { title: 'Concept', text: 'We agree the goal, placements and key messages, then share a script and storyboard.' },
      { title: 'Produce', text: 'We film, model or animate the content according to the agreed plan.' },
      { title: 'Edit', text: 'We edit, add captions and motion graphics, and share a draft for feedback.' },
      { title: 'Deliver', text: 'We export final versions for each placement, with the correct specs and lengths.' }
    ],
    deliverables: [
      'Script and storyboard',
      'Listing video edit',
      'Short ad and social cuts',
      '3D model and rendered stills',
      'Animated infographic clips',
      'Final exports for each placement'
    ],
    benefits: [
      { title: 'Clearer understanding', text: 'Shoppers see how the product works before they buy, which helps reduce mismatched expectations.' },
      { title: 'Creative before samples', text: '3D renders let you build listings and launch assets while production is still underway.' },
      { title: 'One shoot, many placements', text: 'Each project delivers versions for listings, ads and social.' }
    ],
    expertise: ['Product videography', 'Video editing', '3D modeling', 'Photoreal rendering', 'Motion graphics', 'Sponsored Brands video specs', 'Vertical video for TikTok'],
    platforms: ['Amazon', 'Walmart', 'TikTok Shop', 'Shopify', 'Social and paid ads'],
    audience: ['Brands with products that need demonstration', 'Brands launching before photography is possible', 'Brands running Sponsored Brands video or TikTok Shop'],
    faqs: [
      { q: 'Can you make a video without filming?', a: 'Yes. 3D renders and animated infographics can produce a full video from your product files or a sample.' },
      { q: 'What do you need for 3D modeling?', a: 'CAD files are ideal. We can also work from technical drawings, detailed photos or a physical sample.' },
      { q: 'Which video lengths and formats do you deliver?', a: 'We deliver the aspect ratios and lengths each placement needs, confirmed in the brief.' },
      { q: 'Can you add voiceover?', a: 'Voiceover can be added if it suits the placement. Most marketplace video is watched with sound off, so captions come first.' },
      { q: 'Will the videos meet Amazon’s video policies?', a: 'We produce listing and ad video to current Amazon specifications and content policies and resolve any review feedback.' }
    ],
    related: ['creative/listing-images', 'marketplace-expansion/tiktok-shop', 'amazon/ppc-management'],
    cta: 'Request a Video Quote',
    seo: {
      title: 'Product Video & 3D Renders | Hive Ecommerce',
      description: 'Product video and 3D renders for Amazon listings, Sponsored Brands and TikTok Shop, scripted around buyer questions, cut for each placement. Get a quote.'
    },
    businessInputs: [
      'Confirm whether live-action video is filmed in-house or through a partner, and where.',
      'Confirm 3D modeling and rendering capability and the tools used.',
      'Confirm whether voiceover and licensed music are included or quoted separately.'
    ]
  },
  {
    slug: 'packaging-design',
    category: 'creative',
    approval: 'approved',
    title: 'Brand Identity & Packaging Design',
    navLabel: 'Identity & Packaging',
    icon: 'package',
    short: 'Identity refinement and retail-ready packaging that holds up online and on the shelf.',
    intro: 'Give your brand a look customers remember and packaging that ships well. We refine your identity, build simple brand guidelines and design packaging that works in a thumbnail, in an unboxing video and in a fulfillment center. You receive print-ready files built to your supplier’s dielines.',
    h1: 'Brand identity and packaging design for marketplace brands',
    problem: {
      heading: 'Packaging is often designed last and in a hurry',
      points: [
        'Brand elements differ across packaging, listings and ads, so the brand never feels established.',
        'Packaging looks good in a mockup but fails at print because dielines, bleeds or color specs were wrong.',
        'Required label content and barcodes are missing or placed where they will be covered.'
      ]
    },
    solution: {
      heading: 'One identity system, carried through to print-ready packaging',
      text: 'We start by tightening your identity: logo usage, color, type and tone. That system is then applied to packaging built on your supplier’s dielines, with space planned for barcodes, warnings and required label content. Final files are prepared to your printer’s specifications and checked before release.'
    },
    included: [
      { title: 'Brand discovery', text: 'A short workshop on your customer, positioning and competitors.' },
      { title: 'Identity refinement', text: 'Logo refinement, color palette, typography and visual elements.' },
      { title: 'Brand guidelines', text: 'A concise guide that keeps listings, ads and packaging consistent.' },
      { title: 'Packaging concepts', text: 'Design directions shown on realistic mockups and at thumbnail size.' },
      { title: 'Dieline artwork', text: 'Final artwork built on your supplier’s dielines with correct bleed and safe zones.' },
      { title: 'Label content layout', text: 'Space and hierarchy for barcodes, warnings, origin marks and other required content.' },
      { title: 'Print-ready files', text: 'Files prepared to printer specifications, with a pre-press check.' }
    ],
    process: [
      { title: 'Discover', text: 'We learn your brand, customers and constraints, including supplier and print requirements.' },
      { title: 'Define', text: 'We refine the identity and agree the brand guidelines with you.' },
      { title: 'Design', text: 'We develop packaging concepts, then refine your chosen direction on the real dielines.' },
      { title: 'Finalize', text: 'We prepare print-ready files, run pre-press checks and support your supplier with proofs.' }
    ],
    deliverables: [
      'Refined logo files and identity elements',
      'Brand guidelines document',
      'Packaging concepts with mockups',
      'Final artwork on supplier dielines',
      'Print-ready files',
      'Mockups for listings and marketing use'
    ],
    benefits: [
      { title: 'A brand people recognize', text: 'One identity system across packaging, listings and ads.' },
      { title: 'Fewer print problems', text: 'Artwork built on real dielines and checked before it goes to the printer.' },
      { title: 'Ready for every channel', text: 'Packaging that reads well in a thumbnail and on a shelf.' }
    ],
    expertise: ['Brand identity', 'Packaging design', 'Dielines and pre-press', 'Label content layout', 'Adobe Illustrator', 'Packaging mockups', 'Unboxing experience'],
    platforms: ['Amazon', 'Walmart', 'Shopify', 'Retail'],
    audience: ['New private-label brands', 'Brands rebranding or extending a range', 'Brands preparing for retail or international markets'],
    faqs: [
      { q: 'Can you create a brand from scratch?', a: 'Yes. We can develop an identity from the ground up or refine one you already have.' },
      { q: 'Do you need dielines from our supplier?', a: 'Yes. Final artwork is built on your supplier’s dielines. If they do not have them, we can help request or specify them.' },
      { q: 'Do you check regulatory label content?', a: 'We lay out the required content you provide and flag common items to confirm. Regulatory wording should be confirmed by a qualified compliance provider.' },
      { q: 'Do you handle printing?', a: 'We prepare print-ready files and support your supplier or printer with proofs. Printing is arranged through your supplier.' },
      { q: 'Can you design packaging for international markets?', a: 'Yes. We plan space for multi-language text and market-specific marks, which you confirm with your compliance provider.' }
    ],
    related: ['product-research-sourcing/private-label', 'creative/listing-images', 'creative/a-plus-content'],
    cta: 'Start a Brand Project',
    seo: {
      title: 'Brand Identity & Packaging Design | Hive Ecommerce',
      description: 'Brand identity and packaging design for marketplace brands, with guidelines, dieline artwork and pre-press-checked print files. Start a brand project.'
    },
    businessInputs: [
      'Confirm whether full brand creation (naming, logo from scratch) is offered or only refinement.',
      'Confirm whether physical proof review or print management is in scope.'
    ]
  }
]
