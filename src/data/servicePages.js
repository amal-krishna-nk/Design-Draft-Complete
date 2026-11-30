// Content for the individual service pages at /services/[slug].
// `slug` must match an entry in `services` (src/data/mock.js), which supplies the
// title, image and feature list. `relatedPosts` are blog slugs; the blog uses the
// same mapping in reverse to link each article back to its services.

const SITE_URL = "https://designdraft.co.in";

export const servicePages = {
  "architectural-design": {
    metaTitle: "Architectural Design Services in Thrissur | House Plans & 3D | Design Draft",
    metaDescription:
      "Custom house plans, elevations, permit drawings, structural coordination and 3D views from Design Draft's architects in Thrissur. Kerala-style and contemporary homes.",
    h1: "Architectural Design Services in Thrissur",
    eyebrow: "Architecture",
    intro: [
      "A house is decided on paper long before the first footing. The plan sets how much you will spend, how the rooms catch the breeze, where water goes in the monsoon and how easy the house will be to live in for the next thirty years.",
      "Our architects design homes and commercial buildings across Thrissur, Irinjalakuda, Chalakudy and Kodungallur. Because the same team also builds, every drawing we make is checked against how it will actually be constructed: realistic spans, sensible material choices and details a site team can follow.",
    ],
    whatYouGet: [
      "Site study: plot shape, slope, road level, setbacks and orientation",
      "Concept layouts and revisions until the plan works for your family",
      "Floor plans, elevations and sections",
      "Permit drawings prepared to Kerala building rules",
      "Working drawings, door and window schedules and key details",
      "Coordination of structural, electrical and plumbing drawings",
      "3D exterior views so you can decide before you build",
      "Vastu-aligned planning where you want it",
    ],
    goodFor: [
      "Families planning a new home on their own plot",
      "Owners who want a Kerala-style, contemporary or mixed design",
      "Commercial buildings, shops and offices",
      "Clients who already have a builder but need a complete drawing set",
    ],
    process: [
      "First meeting: requirements, budget and plot details",
      "Site visit and measurement",
      "Concept plan and revisions",
      "Elevation and 3D views",
      "Permit drawing set for the local body",
      "Working and coordinated service drawings for construction",
    ],
    faqs: [
      {
        question: "Can you prepare only the drawings if I build with someone else?",
        answer:
          "Yes. We take on design-only work and hand over a complete drawing set. Many clients later choose us to build as well, but it is not a requirement.",
      },
      {
        question: "Do you prepare the permit drawings for the panchayat or municipality?",
        answer:
          "Yes. We prepare the permit set to Kerala building rules, including the site plan, plans, elevations and sections, and help you through the submission.",
      },
      {
        question: "Do you design traditional Kerala homes?",
        answer:
          "Yes. We design traditional Kerala homes with sloping roofs, verandas and courtyards, fully contemporary homes, and designs that combine the two.",
      },
      {
        question: "How are architect fees worked out?",
        answer:
          "Fees depend on the size of the building and how much of the drawing set you need. Our guide to hiring an architect in Thrissur explains the common fee structures, and we give you a written quote after the first meeting.",
      },
    ],
    localPage: { name: "Architects in Thrissur", path: "/architects-in-thrissur" },
    relatedPosts: [
      "hiring-architect-thrissur-fees-guide",
      "house-plan-drawings-kerala-permit-working-drawings",
      "modern-house-design-ideas-thrissur-2026",
      "kerala-style-home-design-vs-contemporary",
    ],
  },

  "interior-design": {
    metaTitle: "Interior Design Services in Thrissur | Homes & Modular Kitchens | Design Draft",
    metaDescription:
      "Home interior design in Thrissur: space planning, modular kitchens, wardrobes, lighting, materials and execution by one team. Room-by-room design with clear budgets.",
    h1: "Interior Design Services in Thrissur",
    eyebrow: "Interiors",
    intro: [
      "Good interiors are mostly planning: where the furniture goes, how storage works, where every switch and light point sits, and which materials will survive Kerala's humidity. Get those right and the finishes are the easy part.",
      "We design and execute interiors for new homes, renovations and commercial spaces in Thrissur. If we are also building your house, interior planning starts with the architecture, so electrical points, ceiling heights and kitchen plumbing are in the right place before the walls go up.",
    ],
    whatYouGet: [
      "Space planning and furniture layouts for each room",
      "Modular kitchen design, with appliance and plumbing coordination",
      "Wardrobes, storage, TV units and study units",
      "False ceiling and lighting design",
      "Material, colour and finish selection suited to humid weather",
      "3D views of key rooms before production",
      "Execution and supervision on site",
    ],
    goodFor: [
      "New homes, especially when planned with the architecture",
      "Apartments and villas that need furnishing",
      "Renovating one room or the whole house",
      "Shops, clinics and offices",
    ],
    process: [
      "Requirement and budget discussion",
      "Site measurement",
      "Layouts and 3D views for approval",
      "Material and finish selection",
      "Production of furniture and fittings",
      "Installation, finishing and handover",
    ],
    faqs: [
      {
        question: "How much does interior design cost in Thrissur?",
        answer:
          "It depends on the rooms covered, the materials and the hardware. Our room-by-room interior design cost guide for Thrissur explains what drives the price, and we give an itemised estimate after the design stage.",
      },
      {
        question: "Can you do interiors for a house you did not build?",
        answer:
          "Yes. We take on interiors for any home or commercial space. We measure the site and work around existing electrical and plumbing points, or plan changes where they are needed.",
      },
      {
        question: "Which materials work best in Kerala's humidity?",
        answer:
          "Kitchen and bathroom units need moisture-resistant boards and good edge sealing. We recommend materials by location in the house, not one material for everything.",
      },
    ],
    localPage: { name: "Interior Designers in Thrissur", path: "/interior-designers-in-thrissur" },
    relatedPosts: [
      "interior-design-cost-thrissur-price-guide",
      "interior-design-trends-thrissur-homes",
      "old-house-renovation-thrissur-renovate-or-rebuild",
    ],
  },

  "exterior-design": {
    metaTitle: "Exterior & Elevation Design in Thrissur | Kerala House Facades | Design Draft",
    metaDescription:
      "Front elevation and exterior design for Kerala homes in Thrissur: roof forms, facade materials, sunshades, colours and lighting designed for heavy rain and strong sun.",
    h1: "Exterior and Elevation Design in Thrissur",
    eyebrow: "Exterior Design",
    intro: [
      "The front elevation is the part of the house everyone sees, and in Kerala it also has a practical job: shading the walls from strong sun and keeping driving rain off the openings for months every year.",
      "We design elevations for new homes and redesign facades for existing ones. Every design is shown in 3D first, and roof overhangs, sunshades and cladding are chosen to suit the climate as well as the look.",
    ],
    whatYouGet: [
      "Front and side elevation design",
      "Roof form: sloping, flat or combined",
      "Facade materials: cladding, stone, wood finishes and textures",
      "Sunshades, overhangs and window detailing for rain and sun",
      "Exterior colour schemes",
      "Gate, compound wall and porch design",
      "Exterior lighting",
      "3D exterior views",
    ],
    goodFor: [
      "New homes that need an elevation to match the plan",
      "Older houses getting a facade makeover",
      "Commercial frontages and shops",
    ],
    process: [
      "Discuss style preferences and references",
      "Study the plan, roof and site orientation",
      "Elevation options in 3D",
      "Material and colour selection",
      "Detail drawings for the site team",
    ],
    faqs: [
      {
        question: "Can you redesign the elevation of an existing house?",
        answer:
          "Yes. We study the existing structure first and propose changes that work with it, such as new cladding, sunshades, roof extensions or a new porch.",
      },
      {
        question: "Which elevation styles suit Kerala's climate?",
        answer:
          "Designs with good roof overhangs, deep sunshades and durable materials last longest. Our article on Kerala front elevation designs compares eight styles and how each handles the monsoon.",
      },
      {
        question: "Will I see the design before construction?",
        answer: "Yes. We share 3D exterior views and revise them until you are happy before any work starts.",
      },
    ],
    localPage: { name: "Designers in Thrissur", path: "/designers-in-thrissur" },
    relatedPosts: [
      "kerala-house-front-elevation-designs-2026",
      "kerala-style-home-design-vs-contemporary",
      "modern-house-design-ideas-thrissur-2026",
    ],
  },

  "construction-contracting": {
    metaTitle: "House Construction & Building Contractors in Thrissur | Turnkey | Design Draft",
    metaDescription:
      "Turnkey house construction and building contracting in Thrissur by Design Draft. Clear estimates, quality materials, supervised work and milestone payments since 1998.",
    h1: "House Construction and Contracting in Thrissur",
    eyebrow: "Construction",
    intro: [
      "Most building problems come from gaps: between the drawing and the site, between the estimate and the final bill, between what was promised and what was supervised. Our construction work is set up to close those gaps.",
      "We build homes, villas and commercial buildings across Thrissur district on turnkey and contract terms. You get a detailed estimate before work starts, a payment schedule tied to completed stages, and a site supervised by our own team.",
    ],
    whatYouGet: [
      "Detailed estimate with material specifications",
      "Turnkey construction from foundation to handover",
      "Foundation, structure, masonry, roofing and plastering",
      "Electrical, plumbing and waterproofing",
      "Flooring, painting and finishing",
      "Material procurement and quality checks",
      "Site supervision and regular progress updates",
      "Support after handover",
    ],
    goodFor: [
      "Families building a new home on their own plot",
      "Owners who want one contract covering design and construction",
      "Villas and commercial buildings",
      "Large renovations and extensions",
    ],
    process: [
      "Drawings and specification finalised",
      "Detailed estimate and contract",
      "Foundation and structure",
      "Masonry, roofing and services",
      "Finishes and interiors",
      "Final inspection and handover",
    ],
    faqs: [
      {
        question: "How much does house construction cost in Thrissur?",
        answer:
          "Cost per square foot depends on the design, structure and finish level. See our construction cost page for Thrissur and the detailed cost estimation guide, then ask us for an estimate for your plan.",
      },
      {
        question: "What is the difference between turnkey and labour contracts?",
        answer:
          "In a turnkey contract the builder supplies materials and labour for an agreed price. In a labour contract you buy the materials and the builder provides labour. Our article comparing the two explains when each makes sense.",
      },
      {
        question: "How are payments structured?",
        answer:
          "Payments are linked to completed construction stages agreed in the contract, so you pay for work that is done and checked.",
      },
      {
        question: "Which areas do you build in?",
        answer:
          "We build across Thrissur district, including Irinjalakuda, Chalakudy, Kodungallur and nearby areas.",
      },
    ],
    localPage: { name: "Builders in Thrissur", path: "/builders-in-thrissur" },
    relatedPosts: [
      "construction-cost-estimation-guide-thrissur",
      "labour-contract-vs-turnkey-construction-kerala",
      "how-to-choose-right-builder-thrissur",
      "low-budget-2bhk-single-floor-house-kerala",
      "monsoon-proof-house-construction-kerala",
    ],
  },

  "project-management": {
    metaTitle: "Construction Project Management in Thrissur | Site Supervision | Design Draft",
    metaDescription:
      "Construction project management and site supervision in Thrissur: schedules, budgets, quality checks, vendor coordination and progress reports from one accountable team.",
    h1: "Construction Project Management in Thrissur",
    eyebrow: "Project Management",
    intro: [
      "A house involves dozens of trades and hundreds of decisions. When nobody owns the schedule, work waits on materials, trades clash and small mistakes get plastered over.",
      "Our project management keeps one team accountable for the timeline, the budget and the quality of work. It suits clients who live away from the site, including many Thrissur families working in the Gulf, as well as anyone who wants a professional watching the work.",
    ],
    whatYouGet: [
      "Construction schedule with clear milestones",
      "Budget tracking against the estimate",
      "Quality checks at each critical stage",
      "Coordination of contractors, suppliers and trades",
      "Regular progress reports with photos",
      "Issue resolution before it becomes rework",
    ],
    goodFor: [
      "Owners living outside Kerala or abroad",
      "Projects with several contractors",
      "Renovations in occupied homes",
      "Commercial and multi-unit buildings",
    ],
    process: [
      "Review of drawings, estimate and contracts",
      "Schedule and milestone plan",
      "Stage-wise inspections on site",
      "Progress reporting to the owner",
      "Snag list and handover",
    ],
    faqs: [
      {
        question: "Can you manage a project if I am abroad?",
        answer:
          "Yes. We send regular updates and photos and involve you in the key decisions, so you can follow the work without being on site.",
      },
      {
        question: "Do you manage projects built by other contractors?",
        answer:
          "Yes. We can act as your representative on site, checking work and coordinating with the contractor you have chosen.",
      },
      {
        question: "What do you check during construction?",
        answer:
          "Stage checks typically cover setting out, foundation, reinforcement before concreting, masonry, services before plastering, waterproofing and finishes.",
      },
    ],
    localPage: { name: "Construction Groups in Thrissur", path: "/construction-groups-in-thrissur" },
    relatedPosts: [
      "how-to-choose-right-builder-thrissur",
      "labour-contract-vs-turnkey-construction-kerala",
      "old-house-renovation-thrissur-renovate-or-rebuild",
    ],
  },

  landscaping: {
    metaTitle: "Landscape Design in Thrissur | Gardens, Courtyards & Drainage | Design Draft",
    metaDescription:
      "Landscape design and installation in Thrissur: gardens, courtyards, paving, drainage, outdoor lighting and plants that thrive in Kerala's climate.",
    h1: "Landscape Design Services in Thrissur",
    eyebrow: "Landscaping",
    intro: [
      "In Kerala, landscaping has to look good in summer and cope with heavy rain in the monsoon. Levels, drainage and plant choice matter as much as the layout.",
      "We design and build gardens, courtyards, driveways and outdoor spaces for homes and commercial buildings in Thrissur. Ideally it is planned together with the house, so rainwater, paving levels and lighting points are built in from the start.",
    ],
    whatYouGet: [
      "Landscape layout and planting plan",
      "Lawn, garden and courtyard design",
      "Driveways, pathways and paving",
      "Stormwater drainage and rainwater harvesting",
      "Water features and irrigation",
      "Outdoor and garden lighting",
      "Plant selection suited to the local climate",
    ],
    goodFor: [
      "New homes and villas",
      "Existing homes with drainage or waterlogging issues",
      "Courtyards and terrace gardens",
      "Commercial frontages",
    ],
    process: [
      "Site study: levels, soil and drainage",
      "Landscape concept and planting plan",
      "Hardscape and drainage works",
      "Planting and lighting installation",
      "Handover with care guidance",
    ],
    faqs: [
      {
        question: "Can you fix waterlogging in my compound during the monsoon?",
        answer:
          "Often, yes. We study the levels and drainage paths and design surface drains, soak pits or regraded paving to carry water away from the house.",
      },
      {
        question: "Which plants do you recommend for Thrissur?",
        answer:
          "We favour plants that handle heavy rain and strong sun with little maintenance, and choose them based on how much shade and care each part of the garden will get.",
      },
      {
        question: "Can landscaping be done after the house is finished?",
        answer:
          "Yes, but planning it with the house is cheaper because drainage, levels and lighting cables can be built in from the start.",
      },
    ],
    localPage: { name: "Villa Developers in Thrissur", path: "/villa-developers-in-thrissur" },
    relatedPosts: [
      "monsoon-proof-house-construction-kerala",
      "kerala-style-home-design-vs-contemporary",
      "kerala-house-front-elevation-designs-2026",
    ],
  },
};

export const serviceSlugs = Object.keys(servicePages);

// Services that list a given blog post as related, for linking from the article.
export function servicesForPost(postSlug) {
  return serviceSlugs.filter((slug) => servicePages[slug].relatedPosts.includes(postSlug));
}

export function buildServiceSchemas(service, page) {
  const url = `${SITE_URL}/services/${service.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 3, name: service.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.h1,
      serviceType: service.title,
      description: page.metaDescription,
      url,
      image: service.image,
      provider: { "@type": "HomeAndConstructionBusiness", name: "Design Draft", url: SITE_URL, telephone: "+917736885666" },
      areaServed: [
        { "@type": "City", name: "Thrissur" },
        { "@type": "City", name: "Irinjalakuda" },
        { "@type": "City", name: "Chalakudy" },
        { "@type": "City", name: "Kodungallur" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${service.title} services`,
        itemListElement: page.whatYouGet.map((item) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: item },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ];
}
