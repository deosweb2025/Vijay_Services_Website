export interface ServiceItem {
  id: string;
  title: string;
  paragraphs: string[];
  image?: string;
}

export interface BrandItem {
  name: string;
  logo: string;
}

export const SITE_ASSETS = {
  logo: '/images/logo.png',
  heroBg: 'https://vijayservices.in/wp-content/uploads/2023/01/home_appliances-1.jpg',
  trustBadges: {
    transparentPrices: 'https://vijayservices.in/wp-content/uploads/2023/01/Untitled-design-2.jpg',
    onTimeService: 'https://vijayservices.in/wp-content/uploads/2023/01/Untitled-design-1.jpg',
    certifiedTechs: 'https://vijayservices.in/wp-content/uploads/2023/01/Untitled-design.jpg',
  },
  testimonials: [
    'https://vijayservices.in/wp-content/uploads/2023/01/1.jpg',
    'https://vijayservices.in/wp-content/uploads/2023/01/2.jpg',
    'https://vijayservices.in/wp-content/uploads/2023/01/3.jpg',
  ],
};

export const BUSINESS_INFO = {
  name: 'Vijay Services',
  phone: '+91 7980529967',
  phoneRaw: '7980529967',
  phoneHref: 'tel:+917980529967',
  whatsappNumber: '917980529967',
  email: 'support@vijayservices.in',
  address: 'Kusum Kanan, Garia, Kolkata, West Bengal 700047',
};

export const TRUST_FEATURES = [
  {
    title: 'Transparent Prices',
    image: SITE_ASSETS.trustBadges.transparentPrices,
    description:
      'We offer transparent pricing for major Home Appliance Brands’ repairs & services. So you can rest assured to be charged fairly.',
  },
  {
    title: 'On-time Service Guarantee',
    image: SITE_ASSETS.trustBadges.onTimeService,
    description:
      'We value your time and cleave to the promised timeline. Be it for inquiry response or service delivery',
  },
  {
    title: 'Certified Technicians',
    image: SITE_ASSETS.trustBadges.certifiedTechs,
    description:
      'All technicians at Vijay Services are certified and well-trained who are proficient to repair your Home Appliances impeccably',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'washing-machine',
    title: 'Washing Machine',
    image: 'https://vijayservices.in/wp-content/uploads/2023/01/washing_machine_600x600.jpg',
    paragraphs: [
      'If you’re looking for a washing machine repair, we’ve got you covered.',
      'We are the best in the business, and we can help you with any issue that arises with your washing machine. From fixing broken parts to replacing damaged ones, we will get your machine up and running again in no time.',
    ],
  },
  {
    id: 'refrigerator',
    title: 'Refrigerator',
    image: '/images/refrigerator.png',
    paragraphs: [
      'When you need refrigerator or fridge repair, you want a company that will get the job done right. You just want it fixed!',
      'When you call Vijay Services, we’ll come out and assess your problem, give you an estimate for repairs and then make sure everything is done right. We’re proud of our customer service and our dedication to ensuring that every customer leaves satisfied with their experience with us.',
    ],
  },
  {
    id: 'air-conditioner',
    title: 'Air Conditioner',
    image: '/images/ac.jpg',
    paragraphs: [
      'We are a company that specializes in air conditioning repair, installation and maintenance. We have been in business for over 15 years and have built a reputation for providing our customers with the highest quality of service at an affordable price. We are always up to date on the latest technology in air conditioning systems and will be able to repair or replace your system quickly and efficiently.',
    ],
  },
  {
    id: 'microwave-oven',
    title: 'Microwave Oven',
    image: '/images/microwave.jpg',
    paragraphs: [
      'We’re Vijay Services, and we’re the microwave oven repair specialists.',
      'We offer high quality service at a low price. Our technicians are friendly, knowledgeable and efficient. We strive to provide an excellent customer experience by keeping our customers informed about their repairs as they happen and providing them with an opportunity to ask questions when necessary.',
    ],
  },
  {
    id: 'geyser',
    title: 'Geyser',
    image: '/images/geyser.jpg',
    paragraphs: [
      'We’re Vijay Services that specializes in the repair of geysers.',
      'We have been in the industry for over 10 years and have earned a reputation for being fast, efficient, and reliable. We offer our services to all types of geysers, including those used at home or office.',
    ],
  },
  {
    id: 'tv-repair',
    title: 'LED/LCD/CRT/Plasma TV',
    image: '/images/tv.jpg',
    paragraphs: [
      'We are a television repairing business. We have been in the industry for over 10 years and we understand how important it is to have a professional who can repair your television. Our technicians are well trained and certified. They have been trained on all types of televisions, including plasma, LCD and LED. We also offer same day service so that you don’t have to wait long for your TV to be fixed!',
    ],
  },
];

export const BRANDS: BrandItem[] = [
  { name: 'Bajaj', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Bajaj-1.jpg' },
  { name: 'Blue Star', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Blue-Star.jpg' },
  { name: 'Carrier', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Carrier-3.jpg' },
  { name: 'Daikin', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Daikin-3.jpg' },
  { name: 'Electrolux', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Electroloux.jpg' },
  { name: 'Godrej', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Godrej-3.jpg' },
  { name: 'Hitachi', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Hitachi-3.jpg' },
  { name: 'IFB', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/IFB-3.jpg' },
  { name: 'LG', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/LG-3.jpg' },
  { name: 'Lloyd', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Lloyd-3.jpg' },
  { name: 'Panasonic', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Panasonic-3.jpg' },
  { name: 'Samsung', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Samsung-3.jpg' },
  { name: 'Sony', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Sony-1.jpg' },
  { name: 'Toshiba', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Toshibha.jpg' },
  { name: 'Videocon', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Videocon-1.jpg' },
  { name: 'Voltas', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Voltas-3.jpg' },
  { name: 'Whirlpool', logo: 'https://vijayservices.in/wp-content/uploads/2023/01/Whirlpool-3.jpg' },
];
