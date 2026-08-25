import interiorImage from '../assets/generated/item-living-room.webp';
import furnitureImage from '../assets/generated/service-furniture.webp';
import ceilingImage from '../assets/generated/service-ceiling.webp';
import securityImage from '../assets/generated/service-security.webp';
import housekeepingImage from '../assets/generated/item-housekeeping-residential.webp';
import pestControlImage from '../assets/generated/service-pest-control.webp';
import fruitsImage from '../assets/generated/service-fruits.webp';
import staffingImage from '../assets/generated/service-staffing.webp';

export interface Service {
  id: string;
  title: string;
  slug: string;
  icon: string;
  shortDesc: string;
  description: string;
  longDesc: string;
  items: string[];
  highlight?: string;
  image: string;
  gallery?: { src: string; caption: string }[];
  benefits: { title: string; desc: string }[];
  stats: { value: string; label: string }[];
  process: { step: string; title: string; desc: string }[];
  whyChoose: string[];
}

export const services: Service[] = [
  {
    id: 'interior',
    title: 'Interior Design',
    slug: 'interior-design',
    icon: 'Sofa',
    shortDesc: 'Custom interior solutions for residential and commercial spaces.',
    description: 'We create thoughtfully designed interiors that balance aesthetics, functionality, and your unique requirements — from concept to completion.',
    longDesc: 'At Infinity Unified Services, our interior design team works closely with you to understand your vision, lifestyle, and budget. We handle everything from initial space planning and concept development to material selection, execution, and final handover. Whether it is a cozy home renovation or a large-scale commercial fit-out, we deliver spaces that are both beautiful and functional.',
    items: ['Residential Interiors', 'Commercial Interiors', 'Office Interior Design', 'Modular Kitchens', 'Wardrobes', 'TV Units', 'Living Room Design', 'Bedroom Design', 'Curtains & Blinds', 'Headboard Design', 'Space Planning', 'Interior Renovation'],
    image: interiorImage,
    benefits: [
      { title: 'Personalized Design', desc: 'Every design is tailored to your specific taste, space, and budget.' },
      { title: 'End-to-End Execution', desc: 'From concept to handover — we manage the entire project.' },
      { title: 'Quality Materials', desc: 'We source premium materials that balance aesthetics and durability.' },
      { title: 'On-Time Delivery', desc: 'Strict project timelines with regular progress updates.' },
    ],
    stats: [
      { value: '8+', label: 'Service Categories' },
      { value: '100%', label: 'Client-Focused' },
      { value: '10AM–7PM', label: 'Mon – Fri' },
    ],
    process: [
      { step: '01', title: 'Consultation', desc: 'We understand your requirements, preferences, and budget.' },
      { step: '02', title: 'Design Concept', desc: 'Our team prepares mood boards, layouts, and material samples.' },
      { step: '03', title: 'Quotation', desc: 'A transparent, itemized quotation is shared for your approval.' },
      { step: '04', title: 'Execution', desc: 'Skilled professionals carry out the work with precision.' },
      { step: '05', title: 'Handover', desc: 'Final inspection and handover with complete satisfaction.' },
    ],
    whyChoose: [
      'Experienced interior design professionals',
      'Residential and commercial expertise',
      'Transparent pricing with no hidden costs',
      'Premium material sourcing',
      'Timely project completion',
      'Post-handover support',
    ],
    gallery: [
      { src: '/curtains/WhatsApp Image 2026-08-21 at 6.07.10 PM.jpeg', caption: 'Luxury Living Room Curtains & Drapes' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.38 AM.jpeg', caption: 'Master Bedroom Full-Height Chevron Accent Wall' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.36 AM (1).jpeg', caption: 'Diamond-Tufted Luxury Bedroom Headboard' },
      { src: '/Binding design and wall frame decor/WhatsApp Image 2026-08-21 at 6.06.27 PM (1).jpeg', caption: 'Decorative Wall Frame & Moulding Design' },
      { src: '/Pop celing and gypsum ceiling/WhatsApp Image 2026-08-21 at 6.06.21 PM (1).jpeg', caption: 'Living Area Gypsum Ceiling with Chandelier' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.33 AM.jpeg', caption: 'Custom Velvet Living Room Seating Design' },
    ],
  },
  {
    id: 'furniture',
    title: 'Furniture Solutions',
    slug: 'furniture',
    icon: 'Armchair',
    shortDesc: 'Customized furniture designed around style, functionality, and space.',
    description: 'From modular home furniture to corporate workstations, we deliver quality craftsmanship tailored to your space and requirements.',
    longDesc: 'Our furniture solutions combine skilled craftsmanship with thoughtful design. We manufacture and supply custom furniture for homes, offices, and commercial spaces — ensuring every piece fits perfectly in terms of dimensions, aesthetics, and functionality. From modular kitchens to executive conference tables, we handle it all.',
    items: ['Modular Furniture', 'Office Furniture', 'Home Furniture', 'Wooden Furniture', 'Storage Cabinets', 'Workstations', 'Reception Tables', 'Conference Tables', 'Curtains & Blinds', 'Headboards', 'Customized Furniture'],
    image: furnitureImage,
    benefits: [
      { title: 'Custom Dimensions', desc: 'Furniture built to fit your exact space requirements.' },
      { title: 'Durable Materials', desc: 'High-quality wood, laminates, and hardware for long-lasting use.' },
      { title: 'Modern Designs', desc: 'Contemporary styles suited for both homes and offices.' },
      { title: 'Factory-Direct Pricing', desc: 'Competitive pricing without compromising on quality.' },
    ],
    stats: [
      { value: '8+', label: 'Service Categories' },
      { value: '100%', label: 'Custom-Built' },
      { value: '10AM–7PM', label: 'Mon – Fri' },
    ],
    process: [
      { step: '01', title: 'Site Measurement', desc: 'Accurate measurements of your space are taken.' },
      { step: '02', title: 'Design & Material', desc: 'Design options and material finishes are presented.' },
      { step: '03', title: 'Quotation', desc: 'Detailed quotation with itemized costs.' },
      { step: '04', title: 'Manufacturing', desc: 'Furniture is crafted by skilled carpenters.' },
      { step: '05', title: 'Installation', desc: 'Professional installation and finishing at your site.' },
    ],
    whyChoose: [
      'Fully customized to your space',
      'Skilled carpentry and manufacturing',
      'Wide range of materials and finishes',
      'Residential and commercial projects',
      'Competitive and transparent pricing',
      'Installation included',
    ],
    gallery: [
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.35 AM (1).jpeg', caption: 'Modern Modular Office & Lounge Seating' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.33 AM.jpeg', caption: 'Teal Velvet Luxury Sectional Sofa' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.35 AM.jpeg', caption: 'Recliner Sofa Set (3-Seater + Dual Recliners)' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.36 AM.jpeg', caption: 'Custom Curved Banquet Cushion Seating' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.35 AM (2).jpeg', caption: 'Classic Wooden Living Room Sofa Set' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.34 AM.jpeg', caption: 'Handcrafted Wooden Accent Sofa' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.34 AM (1).jpeg', caption: 'Peacock Blue Sectional Couch' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.34 AM (2).jpeg', caption: 'Contemporary Sectional Living Set' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.33 AM (3).jpeg', caption: 'Dusty Rose Modern Corner Sofa' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.36 AM (1).jpeg', caption: 'Luxury Diamond-Tufted Headboard' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.37 AM (1).jpeg', caption: 'Geometric Panelled Bed Headboard' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.38 AM.jpeg', caption: 'Full-Height Blue Chevron Headboard Wall' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.37 AM.jpeg', caption: 'Diamond Quilted Upholstered Headboard' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.36 AM (2).jpeg', caption: 'Fluted Channel Pink Bed Headboard' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.33 AM (2).jpeg', caption: 'Modular Patterned Double Lounge Seater' },
      { src: '/works/WhatsApp Image 2026-08-25 at 9.55.33 AM (1).jpeg', caption: 'Wooden Framed Classic Fabric Sofa' },
    ],
  },
  {
    id: 'false-ceiling',
    title: 'False Ceiling Works',
    slug: 'false-ceiling',
    icon: 'Layers',
    shortDesc: 'Professional false ceiling solutions for residential and commercial environments.',
    description: 'Enhance your space with precision-installed false ceilings that combine aesthetics, acoustics, and lighting integration.',
    longDesc: 'False ceilings transform the look and feel of any space while providing practical benefits like improved acoustics, thermal insulation, and concealed wiring. Our team specializes in gypsum, POP, grid, and PVC ceiling systems for homes, offices, and commercial establishments. We ensure clean finishes, proper lighting integration, and durable installations.',
    items: ['Gypsum Ceiling', 'POP Ceiling', 'Grid Ceiling', 'PVC Ceiling', 'Decorative Ceiling Designs', 'Lighting Integration', 'Commercial Ceiling Solutions', 'Residential Ceiling Solutions'],
    image: ceilingImage,
    benefits: [
      { title: 'Aesthetic Enhancement', desc: 'Transform plain ceilings into design statements.' },
      { title: 'Lighting Integration', desc: 'Seamless integration of LED and ambient lighting.' },
      { title: 'Thermal & Acoustic Benefits', desc: 'Improved insulation and sound management.' },
      { title: 'Clean & Durable Finish', desc: 'Professional installation with long-lasting results.' },
    ],
    stats: [
      { value: '8+', label: 'Ceiling Types' },
      { value: '100%', label: 'Professional Install' },
      { value: '10AM–7PM', label: 'Mon – Fri' },
    ],
    process: [
      { step: '01', title: 'Site Assessment', desc: 'Evaluate ceiling height, structure, and requirements.' },
      { step: '02', title: 'Design Selection', desc: 'Choose ceiling type, design, and lighting layout.' },
      { step: '03', title: 'Quotation', desc: 'Transparent quotation with material and labor breakdown.' },
      { step: '04', title: 'Installation', desc: 'Expert installation by trained ceiling professionals.' },
      { step: '05', title: 'Finishing', desc: 'Painting, lighting fitting, and final quality check.' },
    ],
    whyChoose: [
      'Experienced false ceiling specialists',
      'Multiple ceiling types available',
      'Lighting design and integration',
      'Residential and commercial projects',
      'Clean workmanship and finishing',
      'Timely completion',
    ],
    gallery: [
      { src: '/Pop celing and gypsum ceiling/WhatsApp Image 2026-08-21 at 6.06.21 PM (1).jpeg', caption: 'Gypsum False Ceiling with Chandelier & Cove Lights' },
      { src: '/Pop celing and gypsum ceiling/WhatsApp Image 2026-08-21 at 6.06.21 PM.jpeg', caption: 'Kitchen & Dining False Ceiling Design' },
      { src: '/Pop celing and gypsum ceiling/WhatsApp Image 2026-08-21 at 6.06.22 PM (1).jpeg', caption: 'Decorative Classic Ceiling with Chandelier' },
      { src: '/Pop celing and gypsum ceiling/WhatsApp Image 2026-08-21 at 6.06.22 PM.jpeg', caption: 'Bedroom POP Ceiling with Warm Ambience' },
      { src: '/Pvc celing/WhatsApp Image 2026-08-21 at 6.06.28 PM (1).jpeg', caption: 'Geometric PVC False Ceiling' },
      { src: '/Pvc celing/WhatsApp Image 2026-08-21 at 6.06.28 PM.jpeg', caption: 'PVC Ceiling with Perimeter Lighting' },
      { src: '/Lighting integration (profile light)/WhatsApp Image 2026-08-21 at 6.06.24 PM.jpeg', caption: 'Curved Wave Profile Light Ceiling' },
      { src: '/Lighting integration (profile light)/WhatsApp Image 2026-08-21 at 6.06.25 PM.jpeg', caption: 'Minimal S-Curve Profile Light Integration' },
    ],
  },
  {
    id: 'security',
    title: 'Security Services',
    slug: 'security',
    icon: 'Shield',
    shortDesc: 'Reliable, professionally managed security personnel for every environment.',
    description: 'Trained security professionals deployed across corporate, residential, and industrial environments with strict adherence to protocols.',
    longDesc: 'Security is not just about presence — it is about professionalism, vigilance, and reliability. Infinity Unified Services provides trained, verified security personnel for corporate offices, residential communities, factories, events, and commercial establishments. Our guards are trained in access control, visitor management, emergency response, and professional conduct.',
    items: ['Security Guards', 'Corporate Security', 'Apartment Security', 'Factory Security', 'Event Security', 'Office Security', 'Visitor Management', 'Access Control Support'],
    image: securityImage,
    benefits: [
      { title: 'Verified Personnel', desc: 'All security staff undergo background verification.' },
      { title: 'Trained Professionals', desc: 'Guards trained in protocols, emergency response, and conduct.' },
      { title: 'Flexible Deployment', desc: 'Day, night, and round-the-clock security options.' },
      { title: 'Reliable Coverage', desc: 'Consistent staffing with no gaps in security coverage.' },
    ],
    stats: [
      { value: '24/7', label: 'Coverage Available' },
      { value: '100%', label: 'Background Verified' },
      { value: '10AM–7PM', label: 'Office Hours' },
    ],
    process: [
      { step: '01', title: 'Requirement Assessment', desc: 'Understand your security needs and site specifics.' },
      { step: '02', title: 'Personnel Selection', desc: 'Match suitable trained guards to your requirements.' },
      { step: '03', title: 'Deployment', desc: 'Guards are deployed with clear briefing and protocols.' },
      { step: '04', title: 'Supervision', desc: 'Regular supervision and performance monitoring.' },
      { step: '05', title: 'Review', desc: 'Periodic review and feedback to maintain standards.' },
    ],
    whyChoose: [
      'Background-verified security personnel',
      'Trained in professional conduct and protocols',
      'Flexible shift options — day, night, 24/7',
      'Suitable for corporate, residential, and industrial sites',
      'Responsive management team',
      'Monthly and annual contract options',
    ],
  },
  {
    id: 'housekeeping',
    title: 'Housekeeping & Maid Services',
    slug: 'housekeeping',
    icon: 'Sparkles',
    shortDesc: 'Professional housekeeping and facility support services.',
    description: 'Dependable housekeeping staff and cleaning professionals for offices, residences, and commercial facilities.',
    longDesc: 'A clean, well-maintained environment reflects professionalism and care. Our housekeeping and maid services provide trained, reliable staff for offices, homes, hospitals, hotels, and commercial spaces. From daily cleaning routines to deep cleaning assignments, our team ensures your space remains spotless and hygienic at all times.',
    items: ['Housekeeping Staff', 'Office Cleaning', 'Residential Maid Services', 'Deep Cleaning Support', 'Pantry Staff', 'Office Boy Services', 'Cleaning Staff', 'Facility Support Staff'],
    image: housekeepingImage,
    benefits: [
      { title: 'Trained Staff', desc: 'Housekeeping professionals trained in cleaning standards and hygiene.' },
      { title: 'Reliable Attendance', desc: 'Consistent staffing with backup arrangements.' },
      { title: 'Customized Schedules', desc: 'Daily, weekly, or monthly cleaning schedules as required.' },
      { title: 'Hygienic Standards', desc: 'Adherence to hygiene and safety protocols.' },
    ],
    stats: [
      { value: 'Daily', label: 'Service Available' },
      { value: '100%', label: 'Trained Staff' },
      { value: '10AM–7PM', label: 'Mon – Fri' },
    ],
    process: [
      { step: '01', title: 'Requirement Discussion', desc: 'Understand your space, schedule, and specific needs.' },
      { step: '02', title: 'Staff Allocation', desc: 'Assign suitable trained housekeeping staff.' },
      { step: '03', title: 'Briefing', desc: 'Staff briefed on your specific requirements and standards.' },
      { step: '04', title: 'Service Commencement', desc: 'Regular housekeeping begins as per agreed schedule.' },
      { step: '05', title: 'Quality Check', desc: 'Periodic supervision and feedback collection.' },
    ],
    whyChoose: [
      'Trained and reliable housekeeping staff',
      'Flexible scheduling options',
      'Residential and commercial coverage',
      'Deep cleaning and regular maintenance',
      'Pantry and office support staff available',
      'Monthly contract options',
    ],
  },
  {
    id: 'pest-control',
    title: 'Pest Control Services',
    slug: 'pest-control',
    icon: 'Bug',
    shortDesc: 'Safe, professional, and effective pest management solutions.',
    description: 'Comprehensive pest management using modern techniques and safe treatments for residential, commercial, and industrial properties.',
    longDesc: 'Pest infestations can disrupt homes, damage property, and create health hazards. Infinity Unified Services provides professional pest control using safe, approved treatments and modern techniques. Our trained technicians handle everything from general pest control to specialized termite treatments, pre-construction treatments, and commercial pest management programs.',
    items: ['General Pest Control', 'Cockroach Control', 'Ant Control', 'Spider Control', 'Termite Control', 'Pre-Construction Treatment', 'Post-Construction Treatment', 'Rodent Control', 'Mosquito Control', 'Bed Bug Treatment', 'Commercial Pest Management', 'Residential Pest Control', 'Industrial Pest Control', 'Sanitization & Disinfection'],
    highlight: 'Safe treatments • Modern techniques • Trained professionals',
    image: pestControlImage,
    benefits: [
      { title: 'Safe Treatments', desc: 'Approved chemicals safe for families, pets, and the environment.' },
      { title: 'Modern Techniques', desc: 'Latest pest control methods for effective and lasting results.' },
      { title: 'Trained Technicians', desc: 'Certified professionals with hands-on experience.' },
      { title: 'Comprehensive Coverage', desc: 'Solutions for residential, commercial, and industrial properties.' },
    ],
    stats: [
      { value: '14+', label: 'Pest Types Covered' },
      { value: '100%', label: 'Safe Treatments' },
      { value: '10AM–7PM', label: 'Mon – Fri' },
    ],
    process: [
      { step: '01', title: 'Inspection', desc: 'Thorough inspection to identify pest type and infestation level.' },
      { step: '02', title: 'Treatment Plan', desc: 'Customized treatment plan based on inspection findings.' },
      { step: '03', title: 'Treatment', desc: 'Safe and effective treatment carried out by trained technicians.' },
      { step: '04', title: 'Post-Treatment', desc: 'Guidance on precautions and follow-up care.' },
      { step: '05', title: 'Follow-Up', desc: 'Follow-up visit to ensure complete pest elimination.' },
    ],
    whyChoose: [
      'Safe, approved pest control chemicals',
      'Trained and certified technicians',
      'Residential, commercial, and industrial coverage',
      'Pre and post-construction treatments',
      'Sanitization and disinfection services',
      'Follow-up support included',
    ],
  },
  {
    id: 'fresh-fruits',
    title: 'Fresh Fruits Supply',
    slug: 'fresh-fruits',
    icon: 'Apple',
    shortDesc: 'Fresh and hygienically handled fruit supply for businesses and institutions.',
    description: 'Reliable supply of fresh, quality fruits for corporate offices, hotels, hospitals, restaurants, and events across Hyderabad.',
    longDesc: 'Fresh fruits are an essential part of healthy workplace and hospitality environments. Infinity Unified Services provides reliable, hygienic, and timely fresh fruit supply to corporate offices, hotels, hospitals, restaurants, cafeterias, and events across Hyderabad. We ensure consistent quality, proper handling, and on-time delivery every time.',
    items: ['Corporate Offices', 'Hotels', 'Restaurants', 'Cafeterias', 'Hospitals', 'Educational Institutions', 'Events & Functions'],
    highlight: 'Freshness • Quality • Hygiene • Timely Delivery',
    image: fruitsImage,
    benefits: [
      { title: 'Farm-Fresh Quality', desc: 'Carefully sourced fresh fruits delivered at peak freshness.' },
      { title: 'Hygienic Handling', desc: 'Strict hygiene standards throughout sourcing and delivery.' },
      { title: 'Timely Delivery', desc: 'Reliable delivery schedules to match your operational needs.' },
      { title: 'Flexible Quantities', desc: 'Supply tailored to your daily, weekly, or event requirements.' },
    ],
    stats: [
      { value: 'Daily', label: 'Delivery Available' },
      { value: '100%', label: 'Fresh & Hygienic' },
      { value: '10AM–7PM', label: 'Order Support' },
    ],
    process: [
      { step: '01', title: 'Requirement Discussion', desc: 'Understand your fruit preferences, quantities, and schedule.' },
      { step: '02', title: 'Sourcing', desc: 'Fresh fruits sourced from quality suppliers.' },
      { step: '03', title: 'Quality Check', desc: 'Each batch inspected for freshness and quality.' },
      { step: '04', title: 'Packaging', desc: 'Hygienic packaging to maintain freshness during transit.' },
      { step: '05', title: 'Delivery', desc: 'On-time delivery to your location as per schedule.' },
    ],
    whyChoose: [
      'Consistent freshness and quality',
      'Hygienic sourcing and handling',
      'Flexible delivery schedules',
      'Suitable for offices, hotels, hospitals, and events',
      'Reliable and punctual delivery',
      'Customizable quantities',
    ],
  },
  {
    id: 'staffing',
    title: 'Staffing Solutions',
    slug: 'staffing',
    icon: 'Users',
    shortDesc: 'Professional workforce solutions tailored to business requirements.',
    description: 'We connect businesses with skilled, semi-skilled, and support staff across multiple domains — from corporate offices to warehouses.',
    longDesc: 'Finding the right people for the right roles is critical to business success. Infinity Unified Services provides comprehensive staffing solutions — from permanent placements to temporary and contract staffing across multiple industries. We handle candidate sourcing, screening, and deployment so you can focus on your core business.',
    items: ['Permanent Staffing', 'Temporary Staffing', 'Contract Staffing', 'Office Support Staff', 'Housekeeping Staff', 'Security Personnel', 'Front Office Executives', 'Customer Support Executives', 'Data Entry Operators', 'Warehouse Staff', 'Skilled Workforce', 'Semi-skilled Workforce'],
    image: staffingImage,
    benefits: [
      { title: 'Verified Candidates', desc: 'All candidates undergo background and reference checks.' },
      { title: 'Quick Deployment', desc: 'Fast turnaround to meet urgent staffing requirements.' },
      { title: 'Multiple Roles', desc: 'Staffing across corporate, facility, warehouse, and support roles.' },
      { title: 'Flexible Contracts', desc: 'Permanent, temporary, and contract staffing options.' },
    ],
    stats: [
      { value: '12+', label: 'Staff Categories' },
      { value: '100%', label: 'Verified Candidates' },
      { value: '10AM–7PM', label: 'Mon – Fri' },
    ],
    process: [
      { step: '01', title: 'Requirement Brief', desc: 'Understand the role, skills, and number of staff required.' },
      { step: '02', title: 'Candidate Sourcing', desc: 'Source suitable candidates from our talent network.' },
      { step: '03', title: 'Screening', desc: 'Shortlist and screen candidates based on your criteria.' },
      { step: '04', title: 'Deployment', desc: 'Deploy selected candidates to your location.' },
      { step: '05', title: 'Follow-Up', desc: 'Regular follow-up to ensure performance and satisfaction.' },
    ],
    whyChoose: [
      'Background-verified candidates',
      'Wide range of roles and skill levels',
      'Permanent, temporary, and contract options',
      'Fast deployment for urgent requirements',
      'Dedicated account management',
      'Replacement guarantee for unsuitable placements',
    ],
  },
];
