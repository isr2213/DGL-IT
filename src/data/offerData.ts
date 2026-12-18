export interface OfferIndustryCategory {
  id: string;
  number: string;
  titleEn: string;
  titleBn: string;
  hasCategoryTerms?: boolean;
  items: string[];
}

export interface OldProjectItem {
  domain: string;
  url: string;
  sectorEn: string;
  sectorBn: string;
}

export const OFFER_12_12_DATA = {
  slug: 'offers',
  badgeEn: '12.12 Surprising Offer',
  badgeBn: '১২.১২ অবাক করা অফার',
  titleEn: '12.12 Offer',
  titleBn: '12.12 Offer',
  hookEn:
    'Looking for a Dynamic Website for Your Business? Now Is the Time to Strengthen Your Business Digitally.',
  hookBn:
    'ব্যবসায়ের জন্য একটি ডায়নামিক ওয়েবসাইট খুঁজছেন? এখনই সময় আপনার ব্যবসাকে ডিজিটালি আরও শক্তিশালী করার।',
  subHookEn:
    'Get a 40,000 BDT Value Dynamic Custom Coded Website for Only 6,500 BDT. Explore our previous live websites below and see everything included with your website.',
  subHookBn:
    '৪০,০০০/- মূল্যের Dynamic Custom Coded Website পাচ্ছেন মাত্র ৬,৫০০ টাকায়। নিচে আমাদের বিগত ওয়েবসাইটগুলো দেখুন এবং ওয়েবসাইটের সাথে কী কী পাচ্ছেন তা জানুন।',
  regularPriceBdt: '40,000 BDT',
  offerPriceBdt: '6,500 BDT',
  image: '/src/assets/images/offer_12_12_custom_web_1797032108515.jpg',
  seoTitle:
    '12.12 Offer – Dynamic Custom Coded Website at 6,500 BDT | Digital Grower Ltd (DGL IT)',
  seoDescription:
    '12.12 Offer by Digital Grower Ltd: Get a 40,000 BDT Dynamic Custom Coded React.js, TypeScript & Express.js Website with 1-Year Domain & Free Hosting for only 6,500 BDT.',
  inclusionsEn: [
    {
      number: '01',
      title: '1 Custom Domain (For 1 Year)',
      detail: 'Your preferred brand domain registered for a full year.',
    },
    {
      number: '02',
      title: 'Free Web Hosting Included',
      detail: 'Fast, reliable cloud hosting configured and ready at launch.',
    },
  ],
  inclusionsBn: [
    {
      number: '01',
      title: '১টি ডোমেইন (এক বছরের জন্য)',
      detail: 'আপনার ব্র্যান্ডের নামে ১ বছরের ডোমেইন রেজিস্ট্রেশন।',
    },
    {
      number: '02',
      title: 'ফ্রি হোস্টিং',
      detail: 'দ্রুতগতির ও নিরাপদ ক্লাউড হোস্টিং সম্পূর্ণ ফ্রি।',
    },
  ],
  techStackEn: [
    {
      number: '03',
      tech: 'React.js',
      detail: 'Frontend & User Interface engineered with React.js.',
    },
    {
      number: '04',
      tech: 'TypeScript (JavaScript Type System)',
      detail:
        'Component & Application Logic built using JavaScript’s Type System for rock-solid reliability.',
    },
    {
      number: '05',
      tech: 'CSS 4',
      detail:
        'Website Design, Layout, Responsive Design & Styling powered by CSS 4.',
    },
    {
      number: '06',
      tech: 'CSS3',
      detail: 'Enhanced Styling & Smooth Animations crafted with CSS3.',
    },
    {
      number: '07',
      tech: 'Express.js',
      detail: 'Backend Server Architecture & Dependency powered by Express.js.',
    },
  ],
  techStackBn: [
    {
      number: '03',
      tech: 'React.js',
      detail: 'ওয়েবসাইটের Frontend এবং UI তৈরিতে ব্যবহার করা হয়েছে React.js।',
    },
    {
      number: '04',
      tech: 'TypeScript (JavaScript Type System)',
      detail:
        'JavaScript-এর Type System ব্যবহার করে Component ও Application Logic তৈরি করা হয়েছে।',
    },
    {
      number: '05',
      tech: 'CSS 4',
      detail:
        'Website Design, Layout, Responsive Design এবং Styling-এর জন্য CSS 4।',
    },
    {
      number: '06',
      tech: 'CSS3',
      detail: 'অতিরিক্ত Styling ও Animation-এর জন্য CSS3।',
    },
    {
      number: '07',
      tech: 'Express.js',
      detail: 'Backend Server-এর Dependency হিসেবে রয়েছে Express.js।',
    },
  ],
  codeFeaturesEn: [
    'Separate Page Components',
    'Custom Navigation System',
    'Dynamic SEO Title & Description',
    'Dedicated Service Details Pages',
    'Contact & Floating WhatsApp Buttons',
    'Residential & Commercial Service Sections',
    'Blog and Work Gallery',
  ],
  codeFeaturesBn: [
    'আলাদা আলাদা Page Components',
    'Custom Navigation System',
    'Dynamic SEO Title ও Description',
    'Service Details Pages',
    'Contact ও Floating WhatsApp Buttons',
    'Residential ও Commercial Service Sections',
    'Blog এবং Work Gallery',
  ],
  industries: [
    {
      id: 'corporate-business',
      number: '01',
      titleEn: 'Corporate & Business Industry',
      titleBn: 'কর্পোরেট ও বিজনেস ইন্ডাস্ট্রি',
      items: [
        'Corporate Website',
        'Company Profile Website',
        'Business Portfolio Website',
        'Business Consulting Website',
        'Digital Marketing Agency Website',
        'Software Company Website',
        'IT Company Website',
        'Startup Website',
        'Franchise Website',
        'B2B Business Website',
      ],
    },
    {
      id: 'healthcare-medical',
      number: '02',
      titleEn: 'Healthcare & Medical Industry',
      titleBn: 'হেলথকেয়ার ও মেডিকেল ইন্ডাস্ট্রি',
      items: [
        'Hospital Website',
        'Clinic Website',
        'Diagnostic Center Website',
        'Doctor Portfolio Website',
        'Medical Consultation Website',
        'Dental Clinic Website',
        'Physiotherapy Center Website',
        'Pharmacy Website',
        'Medical Equipment Website',
        'Healthcare Portal',
        'Telemedicine Website',
        'Patient Management Portal',
      ],
    },
    {
      id: 'travel-tourism-hospitality',
      number: '03',
      titleEn: 'Travel, Tourism & Hospitality Industry',
      titleBn: 'ট্রাভেল, ট্যুরিজম ও হসপিটালিটি ইন্ডাস্ট্রি',
      items: [
        'Travel Agency Website',
        'Tour & Travel Website',
        'Tourism Website',
        'Visa Processing Website',
        'Immigration Consultancy Website',
        'Manpower Recruitment Website',
        'Overseas Employment Website',
        'Hajj & Umrah Website',
        'Hotel Booking Website',
        'Resort Website',
        'Restaurant Website',
        'Airline Ticket Booking Website',
      ],
    },
    {
      id: 'ecommerce-retail',
      number: '04',
      titleEn: 'E-commerce & Retail Industry',
      titleBn: 'ই-কমার্স ও রিটেইল ইন্ডাস্ট্রি',
      items: [
        'General E-commerce Website',
        'Fashion & Clothing Website',
        'Electronics Website',
        'Mobile & Gadget Website',
        'Grocery Website',
        'Cosmetics Website',
        'Furniture Website',
        'Jewellery Website',
        'Pharmacy E-commerce',
        'B2B Wholesale Website',
        'Multi-vendor Marketplace',
        'Dropshipping Website',
      ],
    },
    {
      id: 'real-estate-construction',
      number: '05',
      titleEn: 'Real Estate & Construction Industry',
      titleBn: 'রিয়েল এস্টেট ও কনস্ট্রাকশন ইন্ডাস্ট্রি',
      items: [
        'Real Estate Website',
        'Property Listing Website',
        'Property Rental Website',
        'Property Selling Website',
        'Construction Company Website',
        'Architecture Website',
        'Interior Design Website',
        'Property Management Portal (T&C Apply)',
        'Developer Company Website',
        'Building Materials Website',
      ],
    },
    {
      id: 'education-elearning',
      number: '06',
      titleEn: 'Education & E-learning Industry',
      titleBn: 'এডুকেশন ও ই-লার্নিং ইন্ডাস্ট্রি',
      items: [
        'School Website',
        'College Website',
        'University Website',
        'Coaching Center Website',
        'Training Institute Website',
        'E-learning Website (T&C Apply)',
        'LMS (Learning Management System) (T&C Apply)',
        'Online Examination Portal (T&C Apply)',
        'Student Management Portal (T&C Apply)',
        'Course Selling Website (T&C Apply)',
        'Educational Consultancy Website',
      ],
    },
    {
      id: 'finance-banking-insurance',
      number: '07',
      titleEn: 'Finance, Banking & Insurance Industry',
      titleBn: 'ফাইন্যান্স, ব্যাংকিং ও ইন্স্যুরেন্স ইন্ডাস্ট্রি',
      items: [
        'Bank Website',
        'Financial Consultancy Website',
        'Fintech Website',
        'Loan Application Website',
        'Insurance Company Website',
        'Investment Platform',
        'Accounting Firm Website',
        'Microfinance Website',
        'Payment Gateway Platform (T&C Apply)',
        'Financial Dashboard (T&C Apply)',
      ],
    },
    {
      id: 'legal-professional',
      number: '08',
      titleEn: 'Legal & Professional Services',
      titleBn: 'লিগ্যাল ও প্রফেশনাল সার্ভিসেস',
      items: [
        'Law Firm Website',
        'Lawyer Portfolio Website',
        'Legal Consultancy Website',
        'Immigration Lawyer Website (T&C Apply)',
        'Accounting Firm Website',
        'Tax Consultancy Website',
        'Audit Firm Website',
        'HR Consultancy Website',
        'Recruitment Agency Website',
      ],
    },
    {
      id: 'food-restaurant',
      number: '09',
      titleEn: 'Food & Restaurant Industry',
      titleBn: 'ফুড ও রেস্টুরেন্ট ইন্ডাস্ট্রি',
      items: [
        'Restaurant Website',
        'Cafe Website',
        'Bakery Website',
        'Food Delivery Website',
        'Online Food Ordering Website (T&C Apply)',
        'Catering Service Website',
        'Cloud Kitchen Website',
        'Food Manufacturing Website',
        'Food Product E-commerce (T&C Apply)',
      ],
    },
    {
      id: 'manufacturing-industrial',
      number: '10',
      titleEn: 'Manufacturing & Industrial Industry',
      titleBn: 'ম্যানুফ্যাকচারিং ও ইন্ডাস্ট্রিয়াল ইন্ডাস্ট্রি',
      items: [
        'Manufacturing Company Website',
        'Factory Website',
        'Garments & Textile Website',
        'Pharmaceutical Manufacturing Website',
        'Medical Equipment Supplier Website',
        'Industrial Machinery Website',
        'Export & Import Website',
        'Supplier & Distributor Website',
        'Logistics Company Website (T&C Apply)',
        'Shipping Company Website (T&C Apply)',
      ],
    },
    {
      id: 'media-entertainment-creative',
      number: '11',
      titleEn: 'Media, Entertainment & Creative Industry',
      titleBn: 'মিডিয়া, এন্টারটেইনমেন্ট ও ক্রিয়েটিভ ইন্ডাস্ট্রি',
      items: [
        'News Portal (T&C Apply)',
        'Online Magazine',
        'Blog Website',
        'Entertainment Website',
        'Video Streaming Website (T&C Apply)',
        'Music Website',
        'Photography Portfolio',
        'Videography Portfolio',
        'Graphic Design Agency Website',
        'Production House Website',
        'Event Management Website',
      ],
    },
    {
      id: 'ngo-government-social',
      number: '12',
      titleEn: 'NGO, Government & Social Sector (T&C Apply)',
      titleBn: 'এনজিও, গভর্নমেন্ট ও সোশ্যাল সেক্টর (T&C Apply)',
      hasCategoryTerms: true,
      items: [
        'NGO Website (T&C Apply)',
        'Charity Website',
        'Donation Platform (T&C Apply)',
        'Foundation Website',
        'Government Website (T&C Apply)',
        'Public Service Portal',
        'Social Organization Website',
        'Community Website',
        'Non-profit Organization Website',
      ],
    },
    {
      id: 'automotive-transportation',
      number: '13',
      titleEn: 'Automotive & Transportation Industry',
      titleBn: 'অটোমোটিভ ও ট্রান্সপোর্টেশন ইন্ডাস্ট্রি',
      items: [
        'Car Dealership Website (T&C Apply)',
        'Car Rental Website',
        'Bike Showroom Website',
        'Automobile Service Center Website',
        'Vehicle Parts E-commerce',
        'Transport Company Website',
        'Ride Booking Website',
        'Logistics & Courier Website (T&C Apply)',
      ],
    },
    {
      id: 'beauty-fashion-lifestyle',
      number: '14',
      titleEn: 'Beauty, Fashion & Lifestyle Industry',
      titleBn: 'বিউটি, ফ্যাশন ও লাইফস্টাইল ইন্ডাস্ট্রি',
      items: [
        'Beauty Salon Website',
        'Spa & Wellness Website',
        'Gym & Fitness Website',
        'Fashion Brand Website',
        'Personal Stylist Website',
        'Makeup Artist Portfolio',
        'Lifestyle Blog',
        'Personal Portfolio Website',
      ],
    },
  ] as OfferIndustryCategory[],
  oldProjects: [
    {
      domain: 'www.fixhubqatar.com',
      url: 'https://www.fixhubqatar.com',
      sectorEn: 'Home & Commercial Maintenance Services (Qatar)',
      sectorBn: 'রেসিডেন্সিয়াল ও কমার্শিয়াল সার্ভিস (কাতার)',
    },
    {
      domain: 'www.drfaisalamin.com',
      url: 'https://www.drfaisalamin.com',
      sectorEn: 'Healthcare & Medical Specialist Portfolio',
      sectorBn: 'মেডিকেল ও ডক্টর পোর্টফোলিও ওয়েবসাইট',
    },
    {
      domain: 'www.futurewayinternational.com',
      url: 'https://www.futurewayinternational.com',
      sectorEn: 'Travel, Immigration & Visa Consultancy',
      sectorBn: 'ট্রাভেল, ইমিগ্রেশন ও ভিসা কনসালটেন্সি',
    },
    {
      domain: 'www.golpokar.org',
      url: 'https://www.golpokar.org',
      sectorEn: 'Editorial Literature & Cultural Portal',
      sectorBn: 'সাহিত্য ও ক্রিয়েটিভ কন্টেন্ট পোর্টাল',
    },
  ] as OldProjectItem[],
};

export interface WebDevelopingProjectItem extends OldProjectItem {
  number: string;
  category: 'corporate' | 'healthcare' | 'ecommerce' | 'portal';
  stackEn: string;
  stackBn: string;
}

export const WEB_DEVELOPING_PROJECTS: WebDevelopingProjectItem[] = [
  {
    number: '01',
    domain: 'www.fixhubqatar.com',
    url: 'https://www.fixhubqatar.com',
    category: 'corporate',
    sectorEn: 'Home & Commercial Maintenance Services (Qatar)',
    sectorBn: 'রেসিডেন্সিয়াল ও কমার্শিয়াল সার্ভিস (কাতার)',
    stackEn: 'Custom Web · Service Pages · WhatsApp Booking',
    stackBn: 'কাস্টম ওয়েব · সার্ভিস পেইজ · হোয়াটসঅ্যাপ বুকিং',
  },
  {
    number: '02',
    domain: 'www.drfaisalamin.com',
    url: 'https://www.drfaisalamin.com',
    category: 'healthcare',
    sectorEn: 'Healthcare & Medical Specialist Portfolio',
    sectorBn: 'মেডিকেল ও ডক্টর পোর্টফোলিও ওয়েবসাইট',
    stackEn: 'Doctor Profile · Appointment CTA · SEO Optimized',
    stackBn: 'ডক্টর প্রোফাইল · অ্যাপয়েন্টমেন্ট বাটন · SEO ফ্রেন্ডলি',
  },
  {
    number: '03',
    domain: 'www.futurewayinternational.com',
    url: 'https://www.futurewayinternational.com',
    category: 'portal',
    sectorEn: 'Travel, Immigration & Visa Consultancy',
    sectorBn: 'ট্রাভেল, ইমিগ্রেশন ও ভিসা কনসালটেন্সি',
    stackEn: 'Multi-Page Portal · Visa Pathways · Consultation Form',
    stackBn: 'মাল্টি-পেইজ পোর্টাল · ভিসা তথ্য · কনসালটেশন ফর্ম',
  },
  {
    number: '04',
    domain: 'www.golpokar.org',
    url: 'https://www.golpokar.org',
    category: 'portal',
    sectorEn: 'Editorial Literature & Cultural Portal',
    sectorBn: 'সাহিত্য ও ক্রিয়েটিভ কন্টেন্ট পোর্টাল',
    stackEn: 'Editorial Publishing · Fast Reading UI · Archive',
    stackBn: 'সাহিত্য প্রকাশনা · ফাস্ট রিডিং UI · আর্কাইভ',
  },
  {
    number: '05',
    domain: 'www.autostudiobd.com',
    url: 'https://www.autostudiobd.com',
    category: 'corporate',
    sectorEn: 'Automotive Studio, Detailing & Car Care (Bangladesh)',
    sectorBn: 'অটোমোবাইল স্টুডিও ও গাড়ি সার্ভিসিং (বাংলাদেশ)',
    stackEn: 'Showcase Gallery · Package Pricing · Responsive UI',
    stackBn: 'গ্যালারি শোকেস · সার্ভিস প্যাকেজ · রেসপন্সিভ UI',
  },
  {
    number: '06',
    domain: 'www.rmtibd.com',
    url: 'https://www.rmtibd.com',
    category: 'corporate',
    sectorEn: 'Technical & Professional Training Institute (Bangladesh)',
    sectorBn: 'টেকনিক্যাল ও প্রফেশনাল ট্রেনিং ইনস্টিটিউট (বাংলাদেশ)',
    stackEn: 'Course Directory · Admission Info · Custom Coded',
    stackBn: 'কোর্স ডিরেক্টরি · অ্যাডমিশন তথ্য · কাস্টম কোডেড',
  },
  {
    number: '07',
    domain: 'www.alphagadget.com.bd',
    url: 'https://www.alphagadget.com.bd',
    category: 'ecommerce',
    sectorEn: 'Gadget, Mobile & Electronics E-Commerce (Bangladesh)',
    sectorBn: 'গ্যাজেট, মোবাইল ও ইলেকট্রনিক্স ই-কমার্স (বাংলাদেশ)',
    stackEn: 'E-Commerce Storefront · Product Catalog · Mobile First',
    stackBn: 'ই-কমার্স স্টোরফ্রন্ট · প্রোডাক্ট ক্যাটালগ · মোবাইল ফ্রেন্ডলি',
  },
  {
    number: '08',
    domain: 'www.maxaidhospitalbd.com',
    url: 'https://www.maxaidhospitalbd.com',
    category: 'healthcare',
    sectorEn: 'Multi-Specialty Hospital & Medical Portal (Bangladesh)',
    sectorBn: 'মাল্টি-স্পেশালিটি হাসপাতাল ও মেডিকেল পোর্টাল (বাংলাদেশ)',
    stackEn: 'Hospital Departments · Doctor Directory · Emergency CTA',
    stackBn: 'হাসপাতাল ডিপার্টমেন্ট · ডাক্তার তালিকা · জরুরি যোগাযোগ',
  },
];

export interface OfferFeatureGroup {
  number: string;
  anchorId: string;
  titleEn: string;
  titleBn: string;
  articleParagraphsEn: string[];
  articleParagraphsBn: string[];
  items: string[];
}

export const OFFER_VICTORY_DATA = {
  slug: 'victory-month-offer',
  badgeEn: 'Victory Month Special Offer',
  badgeBn: 'বিজয়ের মাসের বিশেষ অফার',
  readTimeMinutes: 5,
  titleEn: 'Victory Month Offer: Dynamic Custom Coded Website',
  titleBn: 'বিজয়ের মাসের অফার: ডায়নামিক কাস্টম কোডেড ওয়েবসাইট',
  validUntilEn: 'Valid Until: 31 December 2026',
  validUntilBn: 'অফার চলবে: আগামী ৩১ ডিসেম্বর ২০২৬ পর্যন্ত',
  hookEn:
    'Get a 40,000 BDT Value Dynamic Custom Coded Website for Only 7,500 BDT — Plus a Domain & Web Hosting Absolutely FREE!',
  hookBn:
    '৪০,০০০/- মূল্যের Dynamic Custom Coded Website পাচ্ছেন মাত্র সাত হাজার পাঁচশো টাকায় (৭,৫০০/-)। শুধু তাই নয় সাথে পাচ্ছেন একটি ডোমেন ও হোস্টিং একদম ফ্রি।',
  subHookEn:
    'Offer valid until 31 December 2026. Built with React.js and Express.js (OOP), featuring an editorial video homepage, full Admin Dashboard, Google SEO schema, and complete source code ownership.',
  subHookBn:
    'আগামী ৩১ ডিসেম্বর ২০২৬ পর্যন্ত থাকছে অফারটি। আধুনিক React.js ও OOP ভিত্তিক Express.js দিয়ে তৈরি পূর্ণাঙ্গ ডায়নামিক ওয়েবসাইট—সাথে পাচ্ছেন নিজস্ব অ্যাডমিন ড্যাশবোর্ড, Google SEO এবং সম্পূর্ণ সোর্স কোডের মালিকানা।',
  introParagraphsEn: [
    'In today’s competitive digital landscape, relying on slow, bloated pre-made templates limits how fast your business can load, rank on Google, and convert visitors. As part of our Victory Month campaign, Digital Grower Ltd (DGL IT) is making enterprise-grade, custom-coded web engineering accessible to ambitious businesses, creators, and organizations across Bangladesh.',
    'Normally valued at 40,000 BDT, this complete Dynamic Custom Coded Website package is now available for only 7,500 BDT—and it includes a custom domain in your business name plus web hosting completely free. This limited-time Victory Month offer remains open until 31 December 2026.',
  ],
  introParagraphsBn: [
    'আজকের ডিজিটাল যুগে একটি ধীরগতির বা সাধারণ রেডিমেড টেমপ্লেট ওয়েবসাইট দিয়ে ব্যবসায়িক প্রবৃদ্ধি এবং গুগল র‍্যাংকিং ধরে রাখা প্রায় অসম্ভব। বিজয়ের মাসের এই বিশেষ উদ্যোগে Digital Grower Ltd (DGL IT) নিয়ে এসেছে প্রফেশনাল ও সম্পূর্ণ কাস্টম কোডেড ডায়নামিক ওয়েবসাইট প্যাকেজ—যা আপনার ব্র্যান্ডকে দেবে আধুনিক প্রযুক্তি ও সর্বোচ্চ স্পিডের নিশ্চয়তা।',
    '৪০,০০০/- মূল্যের Dynamic Custom Coded Website পাচ্ছেন মাত্র সাত হাজার পাঁচশো টাকায় (৭,৫০০/-)। শুধু তাই নয়, সাথে পাচ্ছেন আপনার ব্যবসার নামে একটি ডোমেইন ও হোস্টিং একদম ফ্রি! আগামী ৩১ ডিসেম্বর ২০২৬ পর্যন্ত এই বিশেষ অফারটি চালু থাকবে। নিচের বিস্তারিত আর্টিকেলে জেনে নিন প্যাকেজটির প্রতিটি অংশ কীভাবে আপনার ব্যবসাকে এগিয়ে নেবে।',
  ],
  regularPriceBdt: '40,000 BDT',
  offerPriceBdt: '7,500 BDT',
  regularPriceBn: '৪০,০০০/-',
  offerPriceBn: '৭,৫০০/-',
  image: '/assets/aistudio/________________d87d7456.jpg',
  seoTitle:
    'Victory Month Offer – Dynamic Custom Coded Website at 7,500 BDT | Digital Grower Ltd (DGL IT)',
  seoDescription:
    'Victory Month Offer by Digital Grower Ltd (DGL IT): Get a 40,000 BDT Dynamic Custom Coded Website (React.js + Express.js OOP, Admin Dashboard, SEO & Hosting Deployment) for only 7,500 BDT with Free Domain & Hosting until 31 December 2026.',
  sections: [
    {
      number: '01',
      anchorId: 'domain-hosting',
      titleEn: 'Domain & Free Web Hosting Foundation',
      titleBn: '১. নিজস্ব ডোমেইন ও ফ্রি হোস্টিং সুবিধা',
      articleParagraphsEn: [
        'Every credible digital brand starts with an address customers can trust. Under this offer, we register a clean Domain in your own business name and configure high-uptime Hosting at zero additional cost, so you can launch without worrying about hidden setup charges or third-party server headaches.',
      ],
      articleParagraphsBn: [
        'একটি শক্তিশালী অনলাইন পরিচিতির প্রথম ধাপ হলো আপনার নিজস্ব ব্র্যান্ডের নামে একটি নির্ভরযোগ্য ডোমেইন এবং দ্রুতগতির সার্ভার। এই বিজয় মাসের অফারে কোনো বাড়তি খরচ ছাড়াই আপনার ব্যবসার নামে ডোমেইন এবং সম্পূর্ণ ফ্রি হোস্টিং সেটআপ করে দেওয়া হবে, যাতে প্রথম দিন থেকেই আপনার সাইট নিরবচ্ছিন্নভাবে লাইভ থাকে।',
      ],
      items: ['Domain (Your Business Name)', 'Hosting'],
    },
    {
      number: '02',
      anchorId: 'technology',
      titleEn: 'Technology Stack: React.js & OOP Express.js Architecture',
      titleBn: '২. আধুনিক টেকনোলজি: React.js এবং OOP Express.js আর্কিটেকচার',
      articleParagraphsEn: [
        'Instead of fragile drag-and-drop plugins, your platform is engineered from scratch using a decoupled modern JavaScript stack. The user interface runs on React.js combined with semantic HTML5, CSS 4, CSS3, and modular JavaScript—ensuring instant page interactions and fluid Responsive Design across Mobile, Tablet, and Desktop screens.',
        'On the server side, the backend is built with Express.js following clean Object-Oriented Programming (OOP) principles. This keeps business logic structured, secure, and easy for any future developer to extend as your traffic and content library grow.',
      ],
      articleParagraphsBn: [
        'সাধারণ প্লাগইন-নির্ভর সাইটের মতো ভারী বা ঝুঁকিপূর্ণ না হয়ে আপনার ওয়েবসাইটটি সম্পূর্ণভাবে আধুনিক কোডে তৈরি করা হবে। ফ্রন্টএন্ডের জন্য ব্যবহৃত হচ্ছে React.js সহ HTML5, CSS 4, CSS3 এবং JavaScript—যার ফলে মোবাইল, ট্যাবলেট কিংবা ডেস্কটপ সব ডিভাইসেই সাইটটি অত্যন্ত দ্রুত ও স্মুথভাবে কাজ করবে।',
        'ব্যাকএন্ডে আমরা ব্যবহার করছি Express.js (OOP preferred) আর্কিটেকচার। অবজেক্ট-ওরিয়েন্টেড প্রোগ্রামিং কাঠামোর কারণে আপনার ওয়েবসাইটের ডেটা প্রসেসিং থাকবে নিরাপদ, পরিচ্ছন্ন এবং ভবিষ্যতে নতুন ফিচার যুক্ত করার জন্য সম্পূর্ণ উপযোগী।',
      ],
      items: [
        'UI: React.js',
        'Backend: Express.js (OOP preferred)',
        'Frontend: HTML5, CSS 4, CSS3, JavaScript',
        'Responsive Design: Mobile, Tablet & Desktop',
      ],
    },
    {
      number: '03',
      anchorId: 'website-design',
      titleEn: 'Website Design: Cinematic Dark Theme & Clean UI/UX',
      titleBn: '৩. ওয়েবসাইট ডিজাইন: প্রিমিয়াম সিনেমাটিক ডার্ক থিম ও UI/UX',
      articleParagraphsEn: [
        'Visual authority shapes buyer trust within the first three seconds of landing on your page. Your website is styled with a Premium, Modern, Cinematic Dark Theme paired with Professional UI/UX spacing and a Clean Layout that highlights video content, typography, and calls to action without clutter.',
        'Every stylesheet and layout component is tuned for Fully Responsive Design and Fast Loading Speed, delivering a refined editorial viewing experience whether visitors open your link from a smartphone or a wide studio monitor.',
      ],
      articleParagraphsBn: [
        'ভিজিটর ওয়েবসাইটে প্রবেশ করার প্রথম কয়েক সেকেন্ডেই আপনার ব্র্যান্ডের মান সম্পর্কে ধারণা পায়। তাই ওয়েবসাইটটির ডিজাইন সাজানো হয়েছে Premium, Modern ও Cinematic Dark Theme-এ—যেখানে থাকছে পরিচ্ছন্ন লেআউট এবং প্রফেশনাল UI/UX অভিজ্ঞতা।',
        'অতিরিক্ত জটিলতা এড়িয়ে ব্যবহারকারীর চোখ যেন সহজেই কন্টেন্ট ও ভিডিওতে ফোকাস করতে পারে সেভাবেই লেআউট তৈরি করা হয়, পাশাপাশি সর্বোচ্চ Fast Loading Speed এবং শতভাগ রেসপন্সিভ ডিজাইন নিশ্চিত করা হয়।',
      ],
      items: [
        'Premium, Modern, Cinematic Dark Theme',
        'Professional UI/UX',
        'Clean Layout',
        'Fully Responsive Design',
        'Fast Loading Speed',
      ],
    },
    {
      number: '04',
      anchorId: 'main-features',
      titleEn: 'Main Features Built for Content & Discovery',
      titleBn: '৪. মূল ফিচারসমূহ: ভিডিও প্রকাশনা ও SEO-ফ্রেন্ডলি কাঠামো',
      articleParagraphsEn: [
        'A dynamic content website needs seamless media playback alongside clean search indexing. The Homepage automatically showcases your Latest Videos with native Video Embed Support and smooth Pagination so growing libraries remain effortless to browse.',
        'Under the hood, every route uses clean SEO-friendly URLs, an automated Sitemap, custom SEO Meta Title & Description controls, and rich Structured Data (Schema) so search engines immediately understand and highlight your published pages.',
      ],
      articleParagraphsBn: [
        'একটি ডায়নামিক ওয়েবসাইটের মূল শক্তি হলো এর কন্টেন্ট ম্যানেজমেন্ট ও পাঠযোগ্যতা। হোমপেজেই আপনার সর্বশেষ ভিডিওগুলো (Latest Videos) সুন্দরভাবে প্রদর্শিত হবে—থাকছে Video Embed Support এবং বড় আর্কাইভ সহজে ব্রাউজ করার জন্য স্মার্ট Pagination ব্যবস্থা।',
        'প্রতিটি পেইজ তৈরি হবে সার্চ ইঞ্জিন উপযোগী SEO-friendly URLs দিয়ে, সাথে থাকছে স্বয়ংক্রিয় Sitemap, প্রতিটি কন্টেন্টের জন্য কাস্টম SEO Meta Title ও Description এবং Structured Data (Schema) সাপোর্ট।',
      ],
      items: [
        'Homepage with Latest Videos',
        'SEO-friendly URLs',
        'Pagination',
        'Video Embed Support',
        'Sitemap',
        'SEO Meta Title & Description',
        'Structured Data (Schema)',
      ],
    },
    {
      number: '05',
      anchorId: 'admin-dashboard',
      titleEn: 'Admin Dashboard: Complete Control Without Coding',
      titleBn: '৫. অ্যাডমিন ড্যাশবোর্ড: কোডিং ছাড়াই সম্পূর্ণ নিয়ন্ত্রণ',
      articleParagraphsEn: [
        'You should never have to call a developer just to publish a new video or update a title. Through a Secure Admin Login, your team gets a unified dashboard to Add, Edit, and Delete Videos, Upload Video Thumbnails, organize Category Management, and toggle Publish/Draft Status before going live.',
        'The dashboard also puts full SEO Management, real-time Dashboard Statistics, and core Website Settings directly at your fingertips—making daily updates fast, structured, and mistake-proof.',
      ],
      articleParagraphsBn: [
        'নতুন ভিডিও আপলোড করা কিংবা ওয়েবসাইটের কোনো তথ্য পরিবর্তনের জন্য আপনাকে বারবার ডেভেলপারের ওপর নির্ভর করতে হবে না। নিরাপদ Secure Admin Login-এর মাধ্যমে আপনি পাচ্ছেন একটি পূর্ণাঙ্গ অ্যাডমিন ড্যাশবোর্ড, যেখান থেকে সহজেই ভিডিও Add, Edit ও Delete করা যাবে।',
        'পাশাপাশি ভিডিও থাম্বনেইল আপলোড, ক্যাটাগরি ম্যানেজমেন্ট, আলাদা SEO ম্যানেজমেন্ট, Publish/Draft স্ট্যাটাস নিয়ন্ত্রণ, ড্যাশবোর্ড স্ট্যাটিসটিক্স দেখা এবং সম্পূর্ণ Website Settings নিজের মতো করে আপডেট করা যাবে।',
      ],
      items: [
        'Secure Admin Login',
        'Add, Edit & Delete Videos',
        'Upload Video Thumbnails',
        'Category Management',
        'SEO Management',
        'Publish/Draft Status',
        'Dashboard Statistics',
        'Website Settings',
      ],
    },
    {
      number: '06',
      anchorId: 'seo-performance',
      titleEn: 'SEO & Performance Engineering for Higher Rankings',
      titleBn: '৬. SEO ও পারফরম্যান্স অপটিমাইজেশন',
      articleParagraphsEn: [
        'Great design only delivers ROI when customers can find your website on Google. This build incorporates end-to-end Google Search Engine Optimization alongside dynamic XML Sitemap generation, properly configured Robots.txt directives, Open Graph Meta Tags for rich WhatsApp and Facebook sharing previews, and Schema Markup.',
        'To maximize Core Web Vitals and speed under real traffic, we combine automated Image Optimization, Database Optimization, and intelligent Caching Support across server responses.',
      ],
      articleParagraphsBn: [
        'চমৎকার ডিজাইনের পাশাপাশি আপনার ওয়েবসাইটটি যেন গুগল সার্চে সহজে র‍্যাংক করে সেজন্য পুরো কোডবেসটি Google Search Engine Optimization স্ট্যান্ডার্ড মেনে তৈরি করা হয়েছে। এতে থাকছে ডায়নামিক XML Sitemap, Robots.txt, সোশ্যাল মিডিয়া শেয়ারের জন্য Open Graph Meta Tags এবং Schema Markup।',
        'ভিজিটরদের জন্য সর্বোচ্চ স্পিড নিশ্চিত করতে ব্যবহার করা হয়েছে Image Optimization, Database Optimization এবং স্মার্ট Caching Support—যাতে কম ইন্টারনেট স্পিডেও সাইট দ্রুত লোড হয়।',
      ],
      items: [
        'Google Search Engine Optimization',
        'XML Sitemap',
        'Robots.txt',
        'Open Graph Meta Tags',
        'Schema Markup',
        'Image Optimization',
        'Database Optimization',
        'Caching Support',
      ],
    },
    {
      number: '07',
      anchorId: 'final-delivery',
      titleEn: 'Final Delivery & 100% Source Code Ownership',
      titleBn: '৭. চূড়ান্ত ডেলিভারি ও সোর্স কোডের পূর্ণ মালিকানা',
      articleParagraphsEn: [
        'Transparency and long-term freedom are core to Digital Grower Ltd (DGL IT). At handover, you receive the Complete Source Code, secure Admin Login Credentials, and step-by-step Installation Documentation.',
        'We handle complete live Hosting Deployment, run thorough Bug Fixing & Testing across browsers and devices, and transfer Full Ownership of Source Code directly to you—with zero lock-in.',
      ],
      articleParagraphsBn: [
        'কাজ হস্তান্তরের ক্ষেত্রে Digital Grower Ltd (DGL IT) শতভাগ স্বচ্ছতা নিশ্চিত করে। প্রজেক্ট শেষে আপনি পাবেন সম্পূর্ণ সোর্স কোড (Complete Source Code), অ্যাডমিন লগইন তথ্য এবং বিস্তারিত Installation Documentation।',
        'আমাদের টিম নিজেই আপনার লাইভ সার্ভারে সম্পূর্ণ Hosting Deployment সম্পন্ন করবে, প্রতিটি ফিচার যাচাই করে Bug Fixing & Testing শেষ করবে এবং সোর্স কোডের Full Ownership সরাসরি আপনার হাতে তুলে দেবে।',
      ],
      items: [
        'Complete Source Code',
        'Admin Login Credentials',
        'Installation Documentation',
        'Hosting Deployment',
        'Bug Fixing & Testing',
        'Full Ownership of Source Code',
      ],
    },
  ] as OfferFeatureGroup[],
  closingParagraphEn:
    'Ready to claim your Dynamic Custom Coded Website with a Free Domain and Hosting before 31 December 2026? Inspect our previous live websites below to verify our engineering quality, then message us on WhatsApp or visit our Dhaka branches in Sonirakhra (Jatrabari) or Katalbagan.',
  closingParagraphBn:
    'আগামী ৩১ ডিসেম্বর ২০২৬-এর আগেই ফ্রি ডোমেইন ও হোস্টিং সহ মাত্র ৭,৫০০/- টাকায় আপনার বিজনেস বা প্রজেক্টের কাস্টম কোডেড ডায়নামিক ওয়েবসাইটটি তৈরি করতে নিচের বিগত লাইভ প্রজেক্টগুলো ঘুরে দেখুন এবং সরাসরি হোয়াটসঅ্যাপ বা আমাদের অফিসে যোগাযোগ করুন।',
};



