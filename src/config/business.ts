/**
 * Centralized Business Configuration
 * Single source of truth for Hilti Applicator Services
 * Located in Boirdadar, Chhattisgarh, India
 */

// Image assets generated for production presentation
import heroImg from '../assets/images/hero_construction_anchoring_1791521427986.jpg';
import chemAnchorImg from '../assets/images/service_chemical_anchoring_1791521441784.jpg';
import rebarFixImg from '../assets/images/service_rebar_fixing_1791521455214.jpg';
import coreDrillImg from '../assets/images/service_core_drilling_1791521471556.jpg';
import facilityImg from '../assets/images/gallery_industrial_facility_1791521483498.jpg';

export interface ServiceCategory {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  proposedStatus: boolean; // Flag indicating proposed service category
  isActive: boolean; // Owner can easily toggle active services
  potentialUseCases: string[];
  requiredProjectInfo: string[];
  relatedServiceSlugs: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  caption: string;
  isDemonstration: boolean;
}

export const BUSINESS_CONFIG = {
  // Brand & Identity
  displayName: "Hilti Applicator Services",
  legalNotice: "Hilti Applicator Services is an independent construction application service provider. Hilti is a registered trademark of Hilti Corporation. This business is not an official subsidiary or representative of Hilti unless verified.",
  tagline: "Precision Application. Reliable Construction Solutions.",
  category: "Construction application services",

  // Contact Information
  phone: "+91 1234567891",
  phoneFormatted: "+91 12345 67891",
  email: "shrivastavaajay02@yahoo.com",
  
  // Location
  address: {
    line1: "Housing Board Colony",
    locality: "Boirdadar",
    city: "Raigarh",
    state: "Chhattisgarh",
    postalCode: "496001",
    country: "India",
    fullFormatted: "Housing Board Colony, Boirdadar, Chhattisgarh 496001, India",
    googleMapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Housing+Board+Colony,+Boirdadar,+Chhattisgarh+496001,+India"
  },

  // Operating Schedule
  // Timezone: Asia/Kolkata (IST: UTC+5:30)
  schedule: {
    timezone: "Asia/Kolkata",
    workingDays: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
    closedDays: ["Friday"],
    openHour: 9, // 9:00 AM
    closeHour: 18, // 6:00 PM
    formattedHours: "9:00 AM – 6:00 PM IST",
    daysDescription: "Saturday to Thursday: 9:00 AM – 6:00 PM (Friday Closed)"
  },

  // Integrations & Flags
  // WhatsApp is disabled by default until verified as instructed
  whatsAppEnabled: false,
  whatsAppNumber: "911234567891",

  // Value Statements
  valueStatements: [
    {
      title: "Quality-Focused Work",
      description: "Careful attention to manufacturer installation specifications and proper compound mixing."
    },
    {
      title: "Safety-Conscious Approach",
      description: "Strict adherence to site safety guidelines, protective equipment, and dust control."
    },
    {
      title: "Responsive Communication",
      description: "Direct, timely consultation regarding project scope, schedule, and site readiness."
    }
  ],

  // Why Choose Us
  whyChooseUs: [
    {
      title: "Attention to Application Requirements",
      description: "Every hole diameter, embedment depth, and cleaning cycle is managed strictly according to technical datasheets."
    },
    {
      title: "Focus on Safe Working Practices",
      description: "Trained in correct handling of chemical injection mortars, high-torque tools, and heavy core drilling machinery."
    },
    {
      title: "Project-Specific Discussions",
      description: "We review your structural drawings and site parameters to provide realistic, candid feasibility feedback."
    },
    {
      title: "Clear Customer Communication",
      description: "Transparent quotation process with no hidden costs, clear scheduling windows, and verified milestone check-ins."
    }
  ],

  // Target Industries
  industries: [
    {
      name: "Residential Construction",
      description: "Balcony extensions, column strengthening, plumbing penetrations, and post-installed anchor connections."
    },
    {
      name: "Commercial Buildings",
      description: "Curtain wall brackets, HVAC equipment pedestals, escalator anchors, and structural MEP installations."
    },
    {
      name: "Industrial Facilities",
      description: "Heavy machinery foundation bolts, vibrating equipment anchors, chemical plant fastening, and pipeline brackets."
    },
    {
      name: "Infrastructure Projects",
      description: "Bridge parapets, crash barrier post fixing, tunnel fixtures, and concrete rehabilitation applications."
    },
    {
      name: "Civil Engineering",
      description: "Shear dowels, foundation tie-backs, retaining wall ties, and seismic retrofit anchoring."
    },
    {
      name: "Installation Contractors",
      description: "Specialist subcontracting assistance for electrical raceways, fire lines, and structural steel erectors."
    }
  ],

  // How It Works
  processSteps: [
    {
      step: "01",
      title: "Share Your Requirements",
      description: "Submit your project details, location in Chhattisgarh, required anchor type or drilling specifications, and target timelines."
    },
    {
      step: "02",
      title: "Discuss the Application",
      description: "We review site accessibility, concrete grade, load conditions, and technical parameters over phone or email."
    },
    {
      step: "03",
      title: "Request a Quotation",
      description: "Receive a clear, itemized proposal based on the confirmed scope of work, consumables, and on-site labor."
    },
    {
      step: "04",
      title: "Confirm the Schedule",
      description: "Agree upon mobilization dates, site preparation steps, and project milestones to begin execution."
    }
  ],

  // FAQs
  faqs: [
    {
      question: "What application services do you provide?",
      answer: "We propose specialized construction application services including chemical anchoring, mechanical anchoring, rebar fixing, diamond concrete drilling & coring, firestop applications, and industrial fastening. Please check our services page or contact us to confirm availability for your specific site requirements."
    },
    {
      question: "How can I request a quotation?",
      answer: "You can request a quotation through our online enquiry form, by calling +91 1234567891 during working hours, or by sending your project drawings and specifications directly to shrivastavaajay02@yahoo.com."
    },
    {
      question: "Which project locations do you serve?",
      answer: "We are based in Boirdadar, Chhattisgarh (PIN: 496001). We primarily discuss projects in Boirdadar, Raigarh, and surrounding industrial zones within Chhattisgarh. Service availability for distant locations depends on project scale and mobilization terms."
    },
    {
      question: "What information should I provide for an enquiry?",
      answer: "Helpful details include project location, base material (e.g. concrete grade, masonry), required hole size/depth or anchor diameter, total quantity of points, site power/water accessibility, and desired execution schedule."
    },
    {
      question: "What are your business hours?",
      answer: "Our standard operating hours are 9:00 AM to 6:00 PM IST from Saturday through Thursday. Friday is our scheduled weekly closing day."
    },
    {
      question: "Are you open on Fridays?",
      answer: "No, our business is closed on Fridays. All enquiries received on Friday are promptly reviewed and addressed on Saturday morning starting at 9:00 AM IST."
    },
    {
      question: "How can I contact you?",
      answer: "You can call us directly at +91 1234567891, email shrivastavaajay02@yahoo.com, or fill out our online quotation request form. We respond during standard working hours."
    }
  ]
};

// Proposed Service Categories (Configurable: owner can toggle isActive)
export const SERVICES_CONFIG: ServiceCategory[] = [
  {
    id: "chemical-anchoring",
    slug: "chemical-anchoring",
    title: "Chemical Anchoring",
    shortDescription: "High-strength resin and epoxy mortar injection for heavy structural steel and machinery fixing into concrete.",
    fullDescription: "Chemical anchoring utilizes high-performance injection mortars (such as hybrid resins and pure epoxies) to achieve stress-free bonding between steel rods or rebar and existing concrete substrates. This method is ideal for close edge distances, seismic zones, and heavy dynamic loadings where mechanical expansion anchors could cause concrete cracking.",
    image: chemAnchorImg,
    imageAlt: "Chemical mortar injection anchor rod installation into solid concrete wall",
    proposedStatus: true,
    isActive: true,
    potentialUseCases: [
      "Heavy industrial machinery base plate anchoring",
      "Structural steel beam and column foundation connections",
      "Bridge bearing and parapet railing installations",
      "Retrofitting brackets with close edge distances",
      "Overhead and damp concrete anchoring applications"
    ],
    requiredProjectInfo: [
      "Concrete compressive strength or grade (e.g., M25, M30)",
      "Rod / stud diameter and required embedment depth",
      "Substrate condition (dry, damp, or cracked concrete)",
      "Tensile and shear load requirements from structural engineer",
      "Quantity of anchoring points and timeline"
    ],
    relatedServiceSlugs: ["mechanical-anchoring", "rebar-fixing", "concrete-drilling-coring"]
  },
  {
    id: "mechanical-anchoring",
    slug: "mechanical-anchoring",
    title: "Mechanical Anchoring",
    shortDescription: "Precision expansion anchors, undercut anchors, and heavy-duty concrete screws for reliable fast fastening.",
    fullDescription: "Mechanical anchors provide immediate load-bearing capacity upon torquing. From torque-controlled expansion anchors to drop-in flush anchors and self-tapping concrete screws, our proposed application service focuses on accurate hole drilling, thorough dust evacuation, and calibrated torque application to prevent slippage or concrete spalling.",
    image: chemAnchorImg,
    imageAlt: "Mechanical concrete anchor installation and torque calibration",
    proposedStatus: true,
    isActive: true,
    potentialUseCases: [
      "Pallet racking and warehouse storage systems",
      "Curtain wall mullions and facade support brackets",
      "MEP service supports, cable tray and pipe racks",
      "Safety barrier and handrail post fixing",
      "Temporary fixture fastening for site works"
    ],
    requiredProjectInfo: [
      "Type of anchor specified (wedge anchor, sleeve, screw, or undercut)",
      "Base material thickness and edge distances",
      "Specified tightening torque per manufacturer datasheet",
      "Environmental exposure (interior dry or outdoor corrosive)"
    ],
    relatedServiceSlugs: ["chemical-anchoring", "construction-fastening"]
  },
  {
    id: "rebar-fixing",
    slug: "rebar-fixing",
    title: "Rebar Fixing Applications",
    shortDescription: "Post-installed structural reinforcement rebar and shear dowel fixing for building extensions and slab connections.",
    fullDescription: "Post-installed rebar connections enable seamless structural extensions, column enlargements, slab-to-wall ties, and foundation retrofits. By using certified injection adhesive systems, post-installed rebar behaves identically to cast-in reinforcement bars when installed strictly in compliance with specified embedment depths and cleaning protocols.",
    image: rebarFixImg,
    imageAlt: "Post-installed steel rebar dowels anchored into reinforced concrete slab",
    proposedStatus: true,
    isActive: true,
    potentialUseCases: [
      "Structural beam and column additions without cast-in starters",
      "Slab extension connections and balcony additions",
      "Shear dowels for industrial floor joint retrofitting",
      "Retaining wall and basement reinforcement upgrades",
      "Seismic strengthening of concrete frames"
    ],
    requiredProjectInfo: [
      "Rebar diameter (T8, T10, T12, T16, T20, T25, etc.)",
      "Structural design embedment length according to engineering drawings",
      "Concrete condition and existing reinforcement spacing",
      "Hole cleaning procedure requirements (compressed air/brush cycles)"
    ],
    relatedServiceSlugs: ["chemical-anchoring", "concrete-drilling-coring"]
  },
  {
    id: "concrete-drilling-coring",
    slug: "concrete-drilling-coring",
    title: "Concrete Drilling and Coring",
    shortDescription: "Clean diamond core extraction and heavy rotary hammer drilling for MEP penetrations and anchor points.",
    fullDescription: "Diamond core drilling provides smooth, cylindrical openings through reinforced concrete, masonry, and stone without causing micro-cracks or structural vibration. Ideal for plumbing conduits, electrical ducting, HVAC penetrations, and test cylinder extraction.",
    image: coreDrillImg,
    imageAlt: "Heavy duty diamond core drilling machine extracting concrete core from foundation wall",
    proposedStatus: true,
    isActive: true,
    potentialUseCases: [
      "HVAC duct and ventilation pipe penetrations",
      "Sanitary plumbing and drainage core openings",
      "Electrical cable trays and conduit pass-throughs",
      "Core sampling for compressive strength lab testing",
      "Deep anchor hole drilling in heavily reinforced concrete"
    ],
    requiredProjectInfo: [
      "Core diameter required (e.g., 25mm up to 300mm+)",
      "Depth and wall/slab thickness",
      "Availability of continuous water supply and electric power on site",
      "Accessibility and scaffolding requirements for elevated points"
    ],
    relatedServiceSlugs: ["chemical-anchoring", "rebar-fixing", "firestop-applications"]
  },
  {
    id: "firestop-applications",
    slug: "firestop-applications",
    title: "Firestop Applications",
    shortDescription: "Passive fire protection sealing for mechanical, electrical, and plumbing penetrations in fire-rated partitions.",
    fullDescription: "Passive firestopping seals openings and joints in fire-resistance-rated walls or floors, preventing the spread of flames, smoke, and toxic gases. Applications include intumescent sealants, firestop collars for plastic pipes, firestop pillows, and coated mineral wool boards according to specified project fire ratings.",
    image: chemAnchorImg,
    imageAlt: "Industrial firestop mortar and sealant application for pipe penetrations",
    proposedStatus: true,
    isActive: true,
    potentialUseCases: [
      "Cable bundles and electrical busway penetrations",
      "Combustible and non-combustible pipe wall penetrations",
      "Construction linear joints between slabs and curtain walls",
      "HVAC damper perimeter seals",
      "Data center cable transit sealing"
    ],
    requiredProjectInfo: [
      "Required fire rating in hours (1-hour, 2-hour, 4-hour)",
      "Wall or floor assembly type (drywall, masonry, concrete slab)",
      "Penetrating item material (PVC, copper, steel, fiber cable)",
      "Annular space dimensions around the penetration"
    ],
    relatedServiceSlugs: ["concrete-drilling-coring", "construction-fastening"]
  },
  {
    id: "construction-fastening",
    slug: "construction-fastening",
    title: "Construction Fastening",
    shortDescription: "Direct fastening, powder-actuated systems, and heavy screw fastening for drywall tracks, decking, and fixtures.",
    fullDescription: "Direct fastening technologies allow fast, reliable attachment to steel and concrete substrates without pre-drilling. Applications cover metal track installation, composite decking pin fixing, suspended ceiling wire hangers, and electrical cable conduit clips.",
    image: facilityImg,
    imageAlt: "Structural steel and concrete fastening on industrial facility site",
    proposedStatus: true,
    isActive: true,
    potentialUseCases: [
      "Drywall track attachment to concrete and structural steel",
      "Profiled metal roof decking pin fastening",
      "Suspended ceiling grid wire hangers and drop rods",
      "Formwork spacer and kicker fastening",
      "Cable tie mounts and conduit clips on concrete structures"
    ],
    requiredProjectInfo: [
      "Substrate material (steel thickness or concrete hardness)",
      "Component being fastened and thickness",
      "Corrosion protection class needed",
      "Total estimated point counts"
    ],
    relatedServiceSlugs: ["mechanical-anchoring", "industrial-installation-support"]
  },
  {
    id: "industrial-installation-support",
    slug: "industrial-installation-support",
    title: "Industrial Installation Support",
    shortDescription: "On-site application assistance for heavy industrial plants, steel fabrication, and manufacturing facilities.",
    fullDescription: "Dedicated application assistance for complex industrial sites such as power plants, cement mills, steel works, and processing facilities. We work alongside your erection engineers to ensure correct anchor setting, bolt tensioning, and base plate grouting preparation.",
    image: facilityImg,
    imageAlt: "Heavy industrial manufacturing plant framework and foundation anchors",
    proposedStatus: true,
    isActive: true,
    potentialUseCases: [
      "Conveyor system anchor bolt setting",
      "Transformer and generator pad anchoring",
      "Crane rail and gantry support anchoring",
      "Piping rack and structural frame fixing",
      "Plant shutdown and retrofit installation works"
    ],
    requiredProjectInfo: [
      "Plant location and site access protocol",
      "Equipment vendor anchor specifications and tolerances",
      "Safety permits and site induction procedures",
      "Work shift requirements (day/night/shutdown windows)"
    ],
    relatedServiceSlugs: ["chemical-anchoring", "rebar-fixing", "on-site-application-assistance"]
  },
  {
    id: "on-site-application-assistance",
    slug: "on-site-application-assistance",
    title: "On-Site Application Assistance",
    shortDescription: "Technician support, application guidance, hole preparation, and pull-out test preparation on site.",
    fullDescription: "Having an experienced applicator on site ensures tools, consumables, and application techniques comply with technical engineering requirements. We assist site supervisors with hole cleaning verification, resin dispensing setup, curing time monitoring, and preparation for on-site anchor pull testing.",
    image: heroImg,
    imageAlt: "On-site construction technician reviewing application specifications with site team",
    proposedStatus: true,
    isActive: true,
    potentialUseCases: [
      "Site trial and prototype anchor installation",
      "Assistance during third-party anchor pull-out test demonstrations",
      "Operator guidance on hole cleaning and resin dispensing protocols",
      "Reviewing site constraints with structural consultants",
      "Troubleshooting difficult or cracked substrate conditions"
    ],
    requiredProjectInfo: [
      "Project site address and site engineer contact",
      "Specific technical issue or support required",
      "Scheduled date and time of site visit",
      "Available site utilities and safety gear requirements"
    ],
    relatedServiceSlugs: ["chemical-anchoring", "industrial-installation-support"]
  }
];

// Demonstration Gallery Items (Clearly identified as design demonstration placeholders)
export const GALLERY_CONFIG: GalleryItem[] = [
  {
    id: "demo-1",
    title: "Chemical Anchor Stud Installation",
    category: "Chemical Anchoring",
    image: chemAnchorImg,
    alt: "Demonstration image: Chemical resin anchor rod installed in structural concrete wall",
    caption: "Demonstration visual of precision chemical mortar injection with calibrated threaded rod alignment.",
    isDemonstration: true
  },
  {
    id: "demo-2",
    title: "Post-Installed Structural Rebar Fixing",
    category: "Rebar Fixing",
    image: rebarFixImg,
    alt: "Demonstration image: Rebar dowel installation into concrete slab",
    caption: "Demonstration visual of post-installed reinforcement steel dowels set into structural concrete.",
    isDemonstration: true
  },
  {
    id: "demo-3",
    title: "Diamond Core Extraction Process",
    category: "Core Drilling",
    image: coreDrillImg,
    alt: "Demonstration image: Rig-mounted diamond core drill cutting concrete opening",
    caption: "Demonstration visual showing clean cylindrical diamond core extraction on foundation wall.",
    isDemonstration: true
  },
  {
    id: "demo-4",
    title: "Industrial Structural Anchor Pedestals",
    category: "Structural Installations",
    image: facilityImg,
    alt: "Demonstration image: Heavy industrial steel column anchored into cast concrete foundation",
    caption: "Demonstration visual of heavy structural columns fastened with anchor bolt clusters.",
    isDemonstration: true
  },
  {
    id: "demo-5",
    title: "Comprehensive Construction Site Application",
    category: "Chemical Anchoring",
    image: heroImg,
    alt: "Demonstration image: Construction team performing application work on concrete beam",
    caption: "Demonstration visual illustrating site-level anchor drilling and resin injection setup.",
    isDemonstration: true
  }
];
