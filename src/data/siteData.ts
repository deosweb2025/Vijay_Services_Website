export interface ServiceItem {
  id: string;
  title: string;
  paragraphs: string[];
  image?: string;
}

export interface BrandItem {
  name: string;
  color: string;
  logo?: string;
}

export interface ReviewItem {
  name: string;
  meta: string;
  time: string;
  text: string;
}

export const SITE_ASSETS = {
  logo: '/images/logo.png',
  heroBg: '/images/hero-bg.jpg',
  trustBadges: {
    transparentPrices: '/images/best-price.png',
    onTimeService: '/images/satisfaction.png',
    certifiedTechs: '/images/technician.png',
  },
  testimonials: [
    {
      name: 'Aditya Singh',
      meta: '2 reviews',
      time: '7 months ago',
      text: 'Very good',
    },
    {
      name: 'Prabhu Riya Roy',
      meta: 'Local Guide · 14 reviews · 33 photos',
      time: '2 years ago',
      text: 'Home appliances service center, well trained technicians.',
    },
    {
      name: 'Shahroze Reza',
      meta: '6 reviews · 6 photos',
      time: '4 months ago',
      text: 'Highly trained technicians with an impeccable performance. A highly satisfied customer of Mirza Sohail Kibriya, a technician from the services.',
    },
  ] as ReviewItem[],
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
    image: '/images/washing-machine.jpg',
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
  { name: 'BAJAJ', color: '#E65100', logo: '/images/brands/bajaj.png' },
  { name: 'BLUE STAR', color: '#004B8D', logo: '/images/brands/blue-star.png' },
  { name: 'Carrier', color: '#003399', logo: '/images/brands/carrier.png' },
  { name: 'DAIKIN', color: '#00A0E9', logo: '/images/brands/daikin.png' },
  { name: 'Electrolux', color: '#011E41', logo: '/images/brands/electrolux.png' },
  { name: 'Godrej', color: '#D71920', logo: '/images/brands/godrej.png' },
  { name: 'HITACHI', color: '#E60012', logo: '/images/brands/hitachi.png' },
  { name: 'IFB', color: '#D32F2F', logo: '/images/brands/ifb.png' },
  { name: 'LG', color: '#A50034', logo: '/images/brands/lg.png' },
  { name: 'LLOYD', color: '#3949AB', logo: '/images/brands/lloyd.png' },
  { name: 'Panasonic', color: '#003399', logo: '/images/brands/panasonic.png' },
  { name: 'SAMSUNG', color: '#1428A0', logo: '/images/brands/samsung.jpg' },
  { name: 'SONY', color: '#000000', logo: '/images/brands/sony.png' },
  { name: 'TOSHIBA', color: '#E60012', logo: '/images/brands/toshiba.png' },
  { name: 'VIDEOCON', color: '#66B32E', logo: '/images/brands/videocon.png' },
  { name: 'VOLTAS', color: '#005BAC', logo: '/images/brands/voltas.png' },
  { name: 'Whirlpool', color: '#14171C', logo: '/images/brands/whirlpool.png' },
];
