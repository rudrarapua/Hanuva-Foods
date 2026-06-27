import { Commodity, Testimonial, BlogArticle, SourcingStep } from './types';

export const COMMODITIES: Commodity[] = [
  {
    id: "butter-cookies",
    name: "Premium Butter Cookies",
    description: "Rich, melt-in-the-mouth classic butter cookies baked with pure dairy butter and natural vanilla.",
    detailedDescription: "Baked in our state-of-the-art facility using the finest refined wheat flour, rich golden cream butter, and slow-churned sugar. Each batch undergoes rigorous consistency and texture testing to guarantee that perfect golden crumbly structure. Highly demanded by gourmet global grocery chains.",
    image: "https://images.unsplash.com/photo-1558961309-dbdf71791f54?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    quoteUnit: "Metric Tons",
    defaultWeightPerBagKg: 10,
    specs: [
      {
        name: "HANUVA Rich Butter Delights",
        subType: "Classic Golden Danish Swirls",
        moisture: "Max 4.5%",
        sizeOrLength: "Avg 5.5 cm",
        brokenRatio: "Under 0.5%",
        purityOrPolarization: "100% pure butter fat",
        packagingOptions: ["Premium Tin Boxes (400g, 800g)", "Retail Cardboard Trays (150g)", "Bulk Cartons (5kg)"]
      },
      {
        name: "HANUVA Premium Butter Rings",
        subType: "Flaky Sugar-Dusted Butter Rings",
        moisture: "Max 4.0%",
        sizeOrLength: "Avg 6.0 cm",
        brokenRatio: "Under 1.0%",
        purityOrPolarization: "Min 18% pure butter content",
        packagingOptions: ["PP Wrapped Trays (200g)", "Individual Pillow Packs"]
      },
      {
        name: "HANUVA Danish-style Swirls",
        subType: "Double-baked Shortbread Swirls",
        moisture: "Max 4.2%",
        sizeOrLength: "Avg 5.0 cm",
        brokenRatio: "Under 0.8%",
        purityOrPolarization: "Pure butter & vanilla extract",
        packagingOptions: ["Tin Boxes (500g)", "Custom Brand Retail Trays"]
      }
    ]
  },
  {
    id: "chocolate-chip-cookies",
    name: "Choco Chip Cookies",
    description: "Crispy outer crust with soft chewy center packed with rich Belgian dark chocolate chunks.",
    detailedDescription: "Crafted with 28% rich chocolate chunks distributed evenly in every cookie. We maintain strict moisture controls and double-wrapped hermetic packaging to preserve freshness across extended maritime shipping routes. Ideal for retail shelves and vending machine lines.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    quoteUnit: "Metric Tons",
    defaultWeightPerBagKg: 10,
    specs: [
      {
        name: "HANUVA Double Chocolate Chunks",
        subType: "Fudge Dough with Dark Choco Chunks",
        moisture: "Max 5.0%",
        sizeOrLength: "Avg 6.5 cm",
        brokenRatio: "Under 1.0%",
        purityOrPolarization: "28% Belgian Chocolate Chunks",
        packagingOptions: ["Hermetic Foil Packs (150g)", "Bulk Master Cases (10kg)"]
      },
      {
        name: "HANUVA Classic Chocolate Chip",
        subType: "Golden Vanilla Cookie with Sweet Chips",
        moisture: "Max 4.8%",
        sizeOrLength: "Avg 6.2 cm",
        brokenRatio: "Under 0.5%",
        purityOrPolarization: "22% Real Chocolate Chips",
        packagingOptions: ["Retail Cartons (120g)", "Individual Flow-wraps"]
      },
      {
        name: "HANUVA Hazelnut Choco Fusion",
        subType: "Choco Chip with Roasted Hazelnut Crumb",
        moisture: "Max 4.5%",
        sizeOrLength: "Avg 6.0 cm",
        brokenRatio: "Under 1.2%",
        purityOrPolarization: "15% Choco Chips, 10% Hazelnuts",
        packagingOptions: ["Premium Display Trays (250g)", "Export Foil Bags"]
      }
    ]
  },
  {
    id: "digestive-biscuits",
    name: "Healthy Digestive Biscuits",
    description: "High-fiber whole wheat digestive biscuits providing perfect crunch and wholesome energy.",
    detailedDescription: "A healthy, mineral-rich snack crafted with coarse wholewheat flour, bran fiber, and a touch of organic malt. Perfect with afternoon tea or as a light energy snack. Fully tested for standard moisture limits and density, ensuring extended shelf stability with zero trans fat.",
    image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    quoteUnit: "Metric Tons",
    defaultWeightPerBagKg: 12,
    specs: [
      {
        name: "HANUVA Classic Fiber Digestives",
        subType: "Whole Wheat High Fiber Biscuit",
        moisture: "Max 3.5%",
        sizeOrLength: "Avg 7.0 cm",
        purityOrPolarization: "12.5% Dietary Fiber",
        packagingOptions: ["Hermetic Cylindrical Packs (250g)", "Bulk Export Cartons (12kg)"]
      },
      {
        name: "HANUVA Oats & Honey Crisp Biscuits",
        subType: "Oat Bran Biscuit sweetened with Honey",
        moisture: "Max 3.8%",
        sizeOrLength: "Avg 6.8 cm",
        purityOrPolarization: "100% Natural Honey sweetened",
        packagingOptions: ["Carton Sleeves (200g)", "Custom B2B Multipacks"]
      }
    ]
  },
  {
    id: "traditional-biscuits",
    name: "Traditional Premium Biscuits",
    description: "Artisanal sweet and savory biscuits baked using legacy heritage recipes with modern hygiene controls.",
    detailedDescription: "Our traditional collection combines golden cumin (Jeera) biscuits, sweet-savory bakery cookies, and flaky tea-time bites. We process using computer-controlled convection ovens to ensure uniform baking color, perfect thickness, and delightful crispiness without any chemical preservatives.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    quoteUnit: "Metric Tons",
    defaultWeightPerBagKg: 8,
    specs: [
      {
        name: "HANUVA Premium Jeera Biscuits",
        subType: "Roasted Cumin Savory Biscuit",
        moisture: "Max 4.0%",
        sizeOrLength: "Avg 5.0 cm",
        brokenRatio: "Under 1.5%",
        purityOrPolarization: "100% natural roasted cumin seeds",
        packagingOptions: ["Family Packs (300g)", "Bulk Foodservice Boxes (8kg)"]
      },
      {
        name: "HANUVA Coconut Crunch Cookies",
        subType: "Toasted Coconut Flaky Biscuits",
        moisture: "Max 3.5%",
        sizeOrLength: "Avg 5.8 cm",
        brokenRatio: "Under 1.0%",
        purityOrPolarization: "15% Real desiccated coconut",
        packagingOptions: ["Retail Foil Pouches (150g)", "Individual Snack Packs"]
      }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    quote: "HANUVA Cookies and Buscuits has completely elevated our confectionery imports. Their Premium Butter Cookies line is unmatched in consistency, and their export documentation is flawless. A truly reliable B2B partner.",
    author: "David Reynolds",
    role: "Procurement Director",
    company: "EuroFoods Ltd.",
    avatar: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg",
    stars: 5
  },
  {
    id: "test-2",
    quote: "The Container Load Calculator on their site saved us days of back-and-forth emails. We requested custom-mixed pallets of chocolate chip and healthy digestive biscuits, and the shipment arrived exactly as detailed with compliant freshness logs.",
    author: "Aisha Al-Mansoor",
    role: "Supply Chain Lead",
    company: "Gulf Oasis Distribution",
    avatar: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg",
    stars: 5
  },
  {
    id: "test-3",
    quote: "Oats & Honey Crisp Biscuits from HANUVA is the bestselling sweet treat across our 14 health supermarkets in Tokyo. The freshness and premium tin box presentation is loved by our customers.",
    author: "Kenji Takahashi",
    role: "Chief Merchant",
    company: "Zen-Life Organics JP",
    avatar: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg",
    stars: 5
  }
];

export const BLOGS: BlogArticle[] = [
  {
    id: "blog-1",
    category: "Procurement",
    title: "How to evaluate a bakery supplier (without surprises)",
    excerpt: "Key checks for physical specs, double-baked moisture standards, and ensuring batch uniformity across multiple shipping cycles.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    date: "June 14, 2026",
    readTime: "5 min read",
    content: "When sourcing premium biscuits globally, moisture level is the single most critical parameter to ensure long shelf life and crunchiness. Learn how to verify baking coefficients, check the color uniformity of shortbread swirls, and require moisture-tight foil packing to ensure that the cookies arriving in your destination port match the exact crispy, buttery pre-shipment sample. Standard testing protocols like SGS or Intertek are crucial guards for bulk confectionery buyers."
  },
  {
    id: "blog-2",
    category: "Exports",
    title: "Confectionery export documentation checklist for B2B buyers",
    excerpt: "What to request early during B2B agreements to prevent costly shipment delays at clearance, food safety custom audits, and maritime hub holds.",
    image: "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/30104e3c-5eea-4b93-93e9-5313698a7156_1600w.webp",
    date: "May 22, 2026",
    readTime: "4 min read",
    content: "Navigating international maritime food regulations requires immaculate paperwork. Ensure that your exporter provides high-standard phytosanitary certificates, food safety declarations, certified bills of lading, temperature-monitored container records, certificates of origin, and comprehensive product laboratory certificates. Missing even a simple seal listing on a packing list can invoke multi-week delays and demurrage fees."
  },
  {
    id: "blog-3",
    category: "Packaging",
    title: "Moisture-barrier packaging that reduces damage and moisture claims",
    excerpt: "Discover the best combinations of metallic hermetic film, sturdy tin containers, double-walled boxes, and premium container desiccants.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    date: "April 18, 2026",
    readTime: "6 min read",
    content: "Baked goods are highly sensitive to humidity. Changes in ocean temperature trigger 'container sweat', which can ruin fine shortbread cookies or crispy digestives. We discuss why high-barrier aluminum-laminated foil wraps with minimum 90-micron density are standard for premium cookies, while luxury butter cookies require hermetically sealed tin boxes packed inside double-walled corrugated shipping cartons, wrapped tightly on fully shrink-wrapped heavy-duty wooden pallets."
  }
];

export const SOURCING_STEPS: SourcingStep[] = [
  {
    id: "step-1",
    number: "01",
    title: "Premium Sourcing",
    description: "We partner directly with certified dairy cooperatives and grain mills, guaranteeing pure golden butter and premium unbleached wheat flour. Our focus on quality ingredients ensures the absolute premium taste of every biscuit.",
    bgClass: "bg-brand-charcoal border border-white/10 text-white"
  },
  {
    id: "step-2",
    number: "02",
    title: "Modern Baking Refinement",
    description: "Heritage baking values meet cutting-edge convection ovens. Our cookies undergo meticulous uniform baking, automatic weight sorting, and computer-guided quality inspection, without ever introducing artificial preservatives.",
    bgClass: "bg-brand-green border border-[#3e7868] text-white"
  },
  {
    id: "step-3",
    number: "03",
    title: "Global Export Support",
    description: "Engineered to deliver at scale. We provide rigorous multi-stage quality grading, comprehensive food safety certifications, customs clearance documentation, and dynamic logistics routing to meet demanding international markets.",
    bgClass: "bg-brand-gold border border-[#d4c194] text-brand-charcoal"
  }
];
