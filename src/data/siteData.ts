export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  navLabel: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string;
  h1: string;
  bannerHeadline: string;
  paragraphs: string[];
  commonIssues: string[];
  faqs: FaqItem[];
  image?: string;
}

export interface BrandItem {
  name: string;
  slug: string;
  color: string;
  logo?: string;
  appliances: string[];
}

export interface ReviewItem {
  name: string;
  meta: string;
  time: string;
  text: string;
}

export const SITE_URL = 'https://vijayservices.in';

export const BUSINESS_INFO = {
  name: 'Vijay Services',
  tagline: "Kolkata's Trusted Home Appliance Repair & Service Centre",
  phone: '+91 79805 29967',
  phoneRaw: '7980529967',
  phoneHref: 'tel:+917980529967',
  whatsappNumber: '917980529967',
  email: 'support@vijayservices.in',
  streetAddress: 'Purbachal, GA Block, Sector 1, Bidhannagar',
  locality: 'Kolkata',
  region: 'West Bengal',
  postalCode: '700097',
  address: 'Purbachal, GA Block, Sector 1, Bidhannagar, Kolkata, West Bengal 700097',
  hours: 'Mon - Sun: 8:00 AM - 9:00 PM (All Days Open)',
  googleMapsUrl: 'https://maps.app.goo.gl/An55ue5vxpA83wFB8',
  gmbProfileUrl: 'https://share.google/blxmr7L6tGvtRkA3W',
  experienceYears: '15+',
  queriesSolved: '1,00,000+',
};

export const KOLKATA_SERVICE_AREAS = [
  'Garia',
  'Jadavpur',
  'Santoshpur',
  'Tollygunge',
  'Bansdroni',
  'Naktala',
  'Kasba',
  'Ballygunge',
  'Behala',
  'Salt Lake (Bidhannagar)',
  'New Town (Rajarhat)',
  'Park Street',
  'Dum Dum',
  'Lake Gardens',
  'Golf Green',
  'Ruby / EM Bypass',
  'Sonarpur',
  'New Alipore',
  'Alipore',
  'Howrah',
];

export const SITE_ASSETS = {
  logo: '/images/logo.png',
  heroBg: '/images/hero-bg.jpg',
  ogImage: '/images/hero-bg.jpg',
  trustBadges: {
    transparentPrices: '/images/best-price.png',
    onTimeService: '/images/satisfaction.png',
    certifiedTechs: '/images/technician.png',
  },
  testimonials: [
    {
      name: 'Aditya Singh',
      meta: '2 reviews · Kolkata',
      time: '7 months ago',
      text: 'Very good doorstep appliance repair experience in Kolkata. Prompt technician visit and honest diagnosis.',
    },
    {
      name: 'Prabhu Riya Roy',
      meta: 'Local Guide · 14 reviews · 33 photos',
      time: '2 years ago',
      text: 'Home appliances service center in Kolkata with well-trained technicians and quick turnaround.',
    },
    {
      name: 'Shahroze Reza',
      meta: '6 reviews · 6 photos',
      time: '4 months ago',
      text: 'Highly trained technicians with an impeccable performance. A highly satisfied customer of Mirza Sohail Kibriya, a technician from Vijay Services.',
    },
  ] as ReviewItem[],
};

export const TRUST_FEATURES = [
  {
    title: 'Transparent Prices in Kolkata',
    image: SITE_ASSETS.trustBadges.transparentPrices,
    description:
      'Upfront inspection estimates and transparent pricing for all major home appliance repair in Kolkata with zero hidden charges.',
  },
  {
    title: 'Same-Day Service Guarantee',
    image: SITE_ASSETS.trustBadges.onTimeService,
    description:
      'Fast 60–90 minute doorstep response and same-day home appliance service in Kolkata across South, Central, East, and North Kolkata.',
  },
  {
    title: 'Certified Technicians',
    image: SITE_ASSETS.trustBadges.certifiedTechs,
    description:
      'Background-verified, certified technicians with 15+ years of expertise and 100% genuine spare parts for lasting repairs.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'air-conditioner',
    title: 'Air Conditioner',
    shortTitle: 'Air Conditioner Repair',
    navLabel: 'AC Repair in Kolkata',
    seoTitle: 'AC Repair in Kolkata | Split & Window AC Service Centre – Vijay Services',
    metaDescription:
      'Need fast AC repair in Kolkata? Vijay Services offers same-day doorstep Split & Window AC gas refilling, jet pump servicing, PCB repair & installation across Kolkata. Call +91 79805 29967.',
    keywords:
      'AC repair in Kolkata, air conditioner service in Kolkata, AC gas refilling Kolkata, Split AC repair in Kolkata, AC jet service Garia Kolkata',
    h1: 'Air Conditioner (AC) Repair & Service in Kolkata',
    bannerHeadline: 'Looking for Expert AC Repair in Kolkata?',
    image: '/images/ac.jpg',
    paragraphs: [
      'Looking for reliable Air Conditioner repair in Kolkata during humid summers? With over 15 years of hands-on HVAC experience, Vijay Services delivers fast, same-day doorstep AC repair in Kolkata for Split AC, Window AC, Inverter AC, and Cassette AC units.',
      'Whether your AC is blowing warm air, leaking water indoors, tripping the MCB, showing PCB error codes, or making abnormal compressor noise, our certified technicians diagnose and fix the issue right at your home using genuine spare parts and calibrated pressure gauges.',
    ],
    commonIssues: [
      'AC Gas Charging & Leak Fixing (R32, R410A, R22)',
      'Foam & High-Pressure AC Jet Pump Cleaning in Kolkata',
      'Inverter & Non-Inverter AC PCB Repair / Replacement',
      'AC Compressor, Fan Motor & Capacitor Replacement',
      'Split & Window AC Installation, Uninstallation & Shifting',
      'Water Leakage, Ice Formation & Cooling Coil Servicing',
    ],
    faqs: [
      {
        question: 'How much does AC repair and servicing in Kolkata cost?',
        answer:
          'Standard AC jet pump cleaning and inspection starts at transparent, affordable rates in Kolkata. After checking your Split or Window AC at your doorstep, our technician provides an upfront estimate before starting any repair or gas refilling.',
      },
      {
        question: 'Do you provide same-day AC gas refilling in Kolkata?',
        answer:
          'Yes! We provide same-day AC gas charging and nitrogen leak testing across Garia, Jadavpur, Tollygunge, Salt Lake, New Town, Behala, and all major Kolkata pin codes.',
      },
    ],
  },
  {
    id: 'refrigerator',
    title: 'Refrigerator',
    shortTitle: 'Refrigerator / Fridge Repair',
    navLabel: 'Fridge Repair in Kolkata',
    seoTitle: 'Fridge & Refrigerator Repair in Kolkata | Same-Day Doorstep Service',
    metaDescription:
      'Trusted refrigerator & fridge repair in Kolkata by Vijay Services. Single door, double door, side-by-side & inverter fridge compressor, thermostat & gas refilling in Kolkata.',
    keywords:
      'Fridge repair in Kolkata, refrigerator repair in Kolkata, double door fridge repair Kolkata, fridge gas charging in Kolkata, LG Samsung Whirlpool fridge service Kolkata',
    h1: 'Refrigerator & Fridge Repair Service in Kolkata',
    bannerHeadline: 'Looking for Fast Fridge Repair in Kolkata?',
    image: '/images/refrigerator.png',
    paragraphs: [
      'A broken fridge puts groceries and medicines at risk within hours. That is why Vijay Services offers rapid doorstep refrigerator repair in Kolkata with same-day technician visits across Garia, Jadavpur, Ballygunge, Salt Lake, New Town, and Behala.',
      'Our specialists repair Single Door, Double Door, Frost-Free, Side-by-Side, French Door, and Inverter refrigerators from all leading brands—resolving cooling failures, freezer icing, compressor faults, thermostat issues, and door gasket wear with genuine parts.',
    ],
    commonIssues: [
      'Fridge Not Cooling / Over-Freezing Diagnosis & Repair',
      'Inverter & Conventional Refrigerator Compressor Replacement',
      'Fridge Gas Charging (R600a, R134a) & Choke Clearing',
      'Defrost Heater, Bimetal Thermostat & Timer Replacement',
      'Refrigerator PCB Board & Sensor Repair',
      'Door Gasket (Rubber Seal) & Fan Motor Replacement',
    ],
    faqs: [
      {
        question: 'Why is my double-door fridge freezer working but the lower compartment not cooling?',
        answer:
          'In frost-free refrigerators, this is commonly caused by a faulty defrost heater, evaporator fan motor, damper/diffuser, or ice buildup blocking airflow. Our fridge repair technicians in Kolkata carry genuine spares to fix it in a single visit.',
      },
      {
        question: 'Can you repair inverter refrigerators at home in Kolkata?',
        answer:
          'Yes, our technicians are trained on modern inverter PCB boards, sensors, and R600a compressors for LG, Samsung, Whirlpool, Godrej, Haier, and Hitachi refrigerators in Kolkata.',
      },
    ],
  },
  {
    id: 'washing-machine',
    title: 'Washing Machine',
    shortTitle: 'Washing Machine Repair',
    navLabel: 'Washing Machine Repair in Kolkata',
    seoTitle: 'Washing Machine Repair in Kolkata | Front & Top Load Service Centre',
    metaDescription:
      'Expert washing machine repair in Kolkata for Front Load, Top Load & Semi-Automatic washers. Fix drum, spin, drain pump & PCB errors at your doorstep in Kolkata.',
    keywords:
      'Washing machine repair in Kolkata, IFB LG Samsung Bosch washing machine service in Kolkata, front load washing machine repair Kolkata, top load washer repair Kolkata',
    h1: 'Washing Machine Repair Service in Kolkata',
    bannerHeadline: 'Looking for Washing Machine Repair in Kolkata?',
    image: '/images/washing-machine.jpg',
    paragraphs: [
      'From stubborn error codes (OE, UE, DE, IE, LE) to drum not spinning or water failing to drain, Vijay Services is your go-to washing machine repair service in Kolkata. We service Front-Load, Top-Load, Fully Automatic, and Semi-Automatic washing machines at your doorstep.',
      'Our experienced technicians carry essential replacement parts—drain pumps, inlet solenoid valves, shock absorbers, drum bearings, belts, and timers—so most washing machine repairs in Kolkata are completed the very same day.',
    ],
    commonIssues: [
      'Drum Not Spinning, Excessive Vibration & Bearing Replacement',
      'Water Drain Pump & Inlet Solenoid Valve Replacement',
      'Washing Machine PCB / Control Board & Display Repair',
      'Door Lock / Lid Switch & Error Code Troubleshooting',
      'Motor, Gearbox, Clutch & Belt Replacement',
      'Chemical Descaling & Deep Drum Cleaning Service',
    ],
    faqs: [
      {
        question: 'Do you repair both Front Load and Top Load washing machines in Kolkata?',
        answer:
          'Yes! We repair Front Load, Top Load, and Semi-Automatic washing machines of all major brands including IFB, LG, Samsung, Whirlpool, Bosch, Godrej, and Panasonic across Kolkata.',
      },
      {
        question: 'How quickly can a technician reach my home for washing machine repair in Kolkata?',
        answer:
          'We offer same-day doorstep washing machine repair in Kolkata, typically reaching within 60 to 120 minutes of booking via call or WhatsApp.',
      },
    ],
  },
  {
    id: 'microwave-oven',
    title: 'Microwave Oven',
    shortTitle: 'Microwave Oven Repair',
    navLabel: 'Microwave Repair in Kolkata',
    seoTitle: 'Microwave Oven Repair in Kolkata | Convection, Grill & Solo Service',
    metaDescription:
      'Safe & affordable microwave oven repair in Kolkata. Vijay Services fixes magnetron, touchpad, sparks, heating & turntable faults for Solo, Grill & Convection microwaves in Kolkata.',
    keywords:
      'Microwave oven repair in Kolkata, microwave repair service in Kolkata, convection microwave repair Kolkata, IFB LG Samsung microwave service Kolkata',
    h1: 'Microwave Oven Repair Service in Kolkata',
    bannerHeadline: 'Looking for Microwave Oven Repair in Kolkata?',
    image: '/images/microwave.jpg',
    paragraphs: [
      'If your microwave oven runs without heating food, sparks inside the cavity, or has an unresponsive touch membrane, Vijay Services provides safe, certified microwave oven repair in Kolkata right at your kitchen counter.',
      'High-voltage microwave components require trained hands. Our technicians repair Solo, Grill, and Convection microwave ovens across Kolkata using genuine magnetrons, high-voltage diodes, transformers, mica sheets, and touch keypads.',
    ],
    commonIssues: [
      'Microwave Not Heating (Magnetron, Capacitor & Diode Testing)',
      'Touchpad / Membrane Control Panel & Button Replacement',
      'Sparking Inside Cavity & Mica Waveguide Sheet Replacement',
      'Turntable Motor, Glass Plate & Roller Ring Replacement',
      'Door Latch Switch, Fuse & Convection Heating Element Repair',
    ],
    faqs: [
      {
        question: 'Why does my microwave run and light up but fail to heat food?',
        answer:
          'This usually indicates a failed magnetron, high-voltage diode, HV capacitor, or thermal fuse. Our microwave technicians in Kolkata test these parts safely on-site and replace only what is faulty.',
      },
      {
        question: 'Do you replace microwave touchpads and mica sheets in Kolkata?',
        answer:
          'Yes, we stock genuine touch membranes, mica sheets, and glass turntables for LG, IFB, Samsung, Whirlpool, Bajaj, and Morphy Richards microwaves in Kolkata.',
      },
    ],
  },
  {
    id: 'geyser',
    title: 'Geyser',
    shortTitle: 'Geyser Repair',
    navLabel: 'Geyser Repair in Kolkata',
    seoTitle: 'Geyser Repair in Kolkata | Electric, Instant & Storage Water Heater Service',
    metaDescription:
      'Fast geyser repair in Kolkata for instant, storage & gas water heaters. Heating element, thermostat, leakage & installation service across Kolkata. Call +91 79805 29967.',
    keywords:
      'Geyser repair in Kolkata, water heater repair in Kolkata, geyser service Garia Kolkata, Bajaj Racold Havells Venus AO Smith geyser repair Kolkata',
    h1: 'Geyser & Water Heater Repair Service in Kolkata',
    bannerHeadline: 'Looking for Reliable Geyser Repair in Kolkata?',
    image: '/images/geyser.jpg',
    paragraphs: [
      'No hot water, tripping ELCB/MCB, or water dripping from the tank? Vijay Services offers quick, safety-checked geyser repair in Kolkata for Electric Storage Geysers, Instant Water Heaters, and Bathroom/Kitchen Geysers.',
      'With over a decade of hands-on experience in water heater maintenance across Kolkata, we handle heating coil replacements, thermostat calibration, tank descaling against hard-water scaling, and safe wall mounting.',
    ],
    commonIssues: [
      'Geyser Not Heating (Heating Element & Coil Replacement)',
      'Thermostat & Thermal Cut-Out Reset / Replacement',
      'Geyser Tripping MCB / Electric Shock Safety Check',
      'Water Leakage, Gasket & Pressure Release Valve Repair',
      'Tank Descaling & New Geyser Installation / Uninstallation',
    ],
    faqs: [
      {
        question: 'Why does my geyser trip the MCB as soon as I switch it on?',
        answer:
          'A tripped MCB is typically caused by a burnt or short-circuited heating element or moisture inside the electrical junction. Avoid using it and book a certified geyser repair technician in Kolkata for safe replacement.',
      },
      {
        question: 'Which geyser brands do you repair in Kolkata?',
        answer:
          'We repair Bajaj, Racold, AO Smith, Havells, Crompton, Venus, Usha, V-Guard, Orient, and Haier electric storage and instant geysers across Kolkata.',
      },
    ],
  },
  {
    id: 'tv-repair',
    title: 'LED/LCD/CRT/Plasma TV',
    shortTitle: 'LED / Smart TV Repair',
    navLabel: 'LED & Smart TV Repair in Kolkata',
    seoTitle: 'LED TV Repair in Kolkata | Smart, 4K, LCD & Plasma TV Service Centre',
    metaDescription:
      'Professional LED TV repair in Kolkata at your doorstep. Fixing no display, backlight failure, sound issues, motherboard & HDMI ports for Sony, LG, Samsung & all brands in Kolkata.',
    keywords:
      'LED TV repair in Kolkata, Smart TV repair in Kolkata, Sony LG Samsung TV service in Kolkata, TV backlight repair Kolkata, LCD TV repair in Kolkata',
    h1: 'LED, LCD, Smart & Plasma TV Repair in Kolkata',
    bannerHeadline: 'Looking for Expert LED & Smart TV Repair in Kolkata?',
    image: '/images/tv.jpg',
    paragraphs: [
      'Facing sound without picture, flickering screens, vertical lines, or a TV that refuses to power on? Vijay Services is a trusted LED TV repair service in Kolkata with 10+ years of television electronics expertise.',
      'Our skilled technicians repair LED TVs, Smart Android/Google TVs, 4K UHD TVs, LCD TVs, and Plasma/CRT units from Sony, Samsung, LG, Panasonic, Toshiba, Mi, TCL, and Videocon—offering convenient doorstep diagnostics across Kolkata.',
    ],
    commonIssues: [
      'Sound Present but No Picture (LED Backlight Strip Replacement)',
      'TV Not Turning On / Standby Red Light Blinking Issue',
      'Main Motherboard, Power Supply Board & T-Con Board Repair',
      'HDMI, USB & Wi-Fi Module Troubleshooting on Smart TVs',
      'Wall Mounting & Display Calibration in Kolkata',
    ],
    faqs: [
      {
        question: 'Why does my LED TV have audio but a black screen?',
        answer:
          'Audio without picture is most commonly caused by burnt LED backlight strips or a faulty inverter/T-Con driver board. Our TV repair technicians in Kolkata can inspect and replace backlight strips cleanly.',
      },
      {
        question: 'Do you provide doorstep LED TV repair in Kolkata?',
        answer:
          'Yes, most power supply, motherboard, and backlight repairs are diagnosed at your home in Kolkata so you do not have to risk transporting a large screen.',
      },
    ],
  },
];

export const BRANDS: BrandItem[] = [
  {
    name: 'BAJAJ',
    slug: 'bajaj',
    color: '#E65100',
    logo: '/images/brands/bajaj.png',
    appliances: ['Geyser', 'Microwave Oven', 'Air Cooler'],
  },
  {
    name: 'BLUE STAR',
    slug: 'blue-star',
    color: '#004B8D',
    logo: '/images/brands/blue-star.png',
    appliances: ['Split AC', 'Window AC', 'Deep Freezer'],
  },
  {
    name: 'Carrier',
    slug: 'carrier',
    color: '#003399',
    logo: '/images/brands/carrier.png',
    appliances: ['Split AC', 'Window AC', 'Inverter AC'],
  },
  {
    name: 'DAIKIN',
    slug: 'daikin',
    color: '#00A0E9',
    logo: '/images/brands/daikin.png',
    appliances: ['Split AC', 'Inverter AC', 'Cassette AC'],
  },
  {
    name: 'Electrolux',
    slug: 'electrolux',
    color: '#011E41',
    logo: '/images/brands/electrolux.png',
    appliances: ['Washing Machine', 'Refrigerator', 'Microwave Oven'],
  },
  {
    name: 'Godrej',
    slug: 'godrej',
    color: '#D71920',
    logo: '/images/brands/godrej.png',
    appliances: ['Refrigerator', 'Washing Machine', 'Air Conditioner', 'Microwave Oven'],
  },
  {
    name: 'HITACHI',
    slug: 'hitachi',
    color: '#E60012',
    logo: '/images/brands/hitachi.png',
    appliances: ['Split AC', 'Window AC', 'Refrigerator'],
  },
  {
    name: 'IFB',
    slug: 'ifb',
    color: '#D32F2F',
    logo: '/images/brands/ifb.png',
    appliances: ['Front Load Washing Machine', 'Top Load Washing Machine', 'Microwave Oven', 'AC'],
  },
  {
    name: 'LG',
    slug: 'lg',
    color: '#A50034',
    logo: '/images/brands/lg.png',
    appliances: ['Air Conditioner', 'Washing Machine', 'Refrigerator', 'Microwave Oven', 'LED TV'],
  },
  {
    name: 'LLOYD',
    slug: 'lloyd',
    color: '#3949AB',
    logo: '/images/brands/lloyd.png',
    appliances: ['Air Conditioner', 'Washing Machine', 'LED TV', 'Refrigerator'],
  },
  {
    name: 'Panasonic',
    slug: 'panasonic',
    color: '#003399',
    logo: '/images/brands/panasonic.png',
    appliances: ['Air Conditioner', 'Washing Machine', 'Refrigerator', 'Microwave Oven', 'LED TV'],
  },
  {
    name: 'SAMSUNG',
    slug: 'samsung',
    color: '#1428A0',
    logo: '/images/brands/samsung.jpg',
    appliances: ['Air Conditioner', 'Washing Machine', 'Refrigerator', 'Microwave Oven', 'LED / QLED TV'],
  },
  {
    name: 'SONY',
    slug: 'sony',
    color: '#000000',
    logo: '/images/brands/sony.png',
    appliances: ['LED TV', 'Bravia Smart TV', '4K Android TV'],
  },
  {
    name: 'TOSHIBA',
    slug: 'toshiba',
    color: '#E60012',
    logo: '/images/brands/toshiba.png',
    appliances: ['LED TV', 'Refrigerator', 'Washing Machine'],
  },
  {
    name: 'VIDEOCON',
    slug: 'videocon',
    color: '#66B32E',
    logo: '/images/brands/videocon.png',
    appliances: ['LED TV', 'Washing Machine', 'Refrigerator', 'AC'],
  },
  {
    name: 'VOLTAS',
    slug: 'voltas',
    color: '#005BAC',
    logo: '/images/brands/voltas.png',
    appliances: ['Split AC', 'Window AC', 'Refrigerator', 'Washing Machine'],
  },
  {
    name: 'Whirlpool',
    slug: 'whirlpool',
    color: '#14171C',
    logo: '/images/brands/whirlpool.png',
    appliances: ['Refrigerator', 'Washing Machine', 'Air Conditioner', 'Microwave Oven'],
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'Which areas do you cover for home appliance repair in Kolkata?',
    answer:
      'Vijay Services provides doorstep home appliance repair in Kolkata across South, Central, East, and North Kolkata—including Garia, Jadavpur, Santoshpur, Tollygunge, Bansdroni, Naktala, Kasba, Ballygunge, Behala, Salt Lake, New Town, Rajarhat, Park Street, Dum Dum, and nearby Howrah.',
  },
  {
    question: 'Do you offer same-day doorstep appliance repair in Kolkata?',
    answer:
      'Yes! In most Kolkata localities, our certified technician reaches your doorstep within 60 to 120 minutes on the same day for AC, washing machine, refrigerator, microwave oven, geyser, and LED TV repair.',
  },
  {
    question: 'How can I book a service request with Vijay Services in Kolkata?',
    answer:
      'You can call us directly on +91 79805 29967, tap the floating Call or WhatsApp button on any page, or submit any booking form on our website—every form sends your appliance details straight to our WhatsApp dispatch desk for instant confirmation.',
  },
  {
    question: 'What are your inspection and repair charges in Kolkata?',
    answer:
      'We follow transparent, upfront pricing for home appliance repair in Kolkata. Our technician inspects your appliance at your home and shares a clear quote before replacing any part or carrying out repairs, with zero hidden charges.',
  },
  {
    question: 'Do you use genuine spare parts and provide warranty on repairs?',
    answer:
      'Yes, we use 100% genuine, brand-compatible spare parts (compressors, PCBs, magnetrons, drain pumps, thermostats, backlights) and provide service warranty on replaced parts and workmanship.',
  },
  {
    question: 'Which appliance brands do you service in Kolkata?',
    answer:
      'We repair all major brands in Kolkata including LG, Samsung, Whirlpool, IFB, Godrej, Voltas, Daikin, Blue Star, Hitachi, Carrier, Panasonic, Sony, Bajaj, Electrolux, Lloyd, Toshiba, and Videocon (for out-of-warranty and multi-brand doorstep support).',
  },
  {
    question: 'Are you open on Sundays and holidays in Kolkata?',
    answer:
      'Yes, Vijay Services is open all 7 days a week from 8:00 AM to 9:00 PM so you can schedule urgent fridge, AC, washing machine, geyser, microwave, or TV repairs in Kolkata at your convenience.',
  },
];
