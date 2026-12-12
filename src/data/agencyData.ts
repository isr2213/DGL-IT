export type Language = 'en' | 'bn';

export type ServiceCategory =
  | 'all'
  | 'growth'
  | 'web'
  | 'creative'
  | 'ecommerce';

export interface ServiceArticleSection {
  headingEn: string;
  headingBn: string;
  paragraphsEn: string[];
  paragraphsBn: string[];
}

export interface ServiceFaq {
  questionEn: string;
  questionBn: string;
  answerEn: string;
  answerBn: string;
}

export interface AgencyService {
  id: string;
  slug: string;
  number: string;
  category: Exclude<ServiceCategory, 'all'>;
  titleEn: string;
  titleBn: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  readTimeMinutes: number;
  summaryEn: string;
  summaryBn: string;
  deliverablesEn: string[];
  deliverablesBn: string[];
  turnaroundEn: string;
  turnaroundBn: string;
  impactMetric: string;
  image: string;
  articleSections: ServiceArticleSection[];
  faqs: ServiceFaq[];
}

export interface ClientCaseStudy {
  id: string;
  clientName: string;
  industry: 'ecommerce' | 'retail' | 'corporate' | 'lifestyle';
  industryLabelEn: string;
  industryLabelBn: string;
  servicesUsed: string[];
  timeframe: string;
  metricValue: string;
  metricLabelEn: string;
  metricLabelBn: string;
  challengeEn: string;
  challengeBn: string;
  outcomeEn: string;
  outcomeBn: string;
  testimonialQuoteEn: string;
  testimonialQuoteBn: string;
  contactPerson: string;
  contactRole: string;
}

export interface ExperienceMilestone {
  id: string;
  period: string;
  yearsLabel: string;
  titleEn: string;
  titleBn: string;
  descriptionEn: string;
  descriptionBn: string;
  capabilities: string[];
  keyFigure: string;
  keyFigureLabelEn: string;
  keyFigureLabelBn: string;
}

export const COMPANY_INFO = {
  shortName: 'DGL IT',
  name: 'Digital Grower Ltd',
  officialLogoPath: '/assets/aistudio/official_logo_png_3c7e0ef3.png',
  promiseTagline: 'We promised build your business digitally',
  subTagline: 'we can grow your business digitally',
  phoneDisplay: '01989373683',
  phoneHref: 'tel:+8801989373683',
  whatsappHref: 'https://wa.me/8801989373683',
  paymentNumber: '01407706494',
  facebookHref: 'https://www.facebook.com/dglitofficial/',
  instagramHref: 'https://www.instagram.com/digitalgrowerltd',
  youtubeHref: 'https://www.youtube.com/@DigitalGrowerLTD',
  website: 'www.digitalgrowerltd.com',
  websiteHref: 'https://www.digitalgrowerltd.com',
  address:
    'Level: 5, House No: 3, Al- Hidaya Mosjid Road, Matuail West Side, Jatrabari, Dhaka -1362.',
  experienceYears: 8,
  foundedYear: 2018,
};

export const SERVICES: AgencyService[] = [
  {
    id: 'media-buying',
    slug: 'media-buying',
    number: '01',
    category: 'growth',
    titleEn: 'Media Buying',
    titleBn: 'মিডিয়া বাইং (Media Buying)',
    seoTitle: 'Media Buying Agency in Dhaka | Digital Grower Ltd (DGL IT)',
    seoDescription:
      'Strategic Media Buying services in Bangladesh by Digital Grower Ltd. Maximize ROAS across Meta, Google, YouTube, and programmatic ad placements with 8+ years of expertise.',
    seoKeywords: [
      'Media Buying Bangladesh',
      'Media Buying Agency Dhaka',
      'Paid Media Planning',
      'Digital Grower Ltd Media Buying',
    ],
    readTimeMinutes: 4,
    summaryEn:
      'Data-backed media planning and strategic ad placement across Meta, Google, YouTube, and programmatic channels to maximize return on ad spend.',
    summaryBn:
      'সঠিক দর্শকের কাছে সঠিক সময়ে বিজ্ঞাপন পৌঁছে দিয়ে সর্বোচ্চ রিটার্ন নিশ্চিত করার জন্য ডেটা-চালিত মিডিয়া প্ল্যানিং ও বায়িং।',
    deliverablesEn: [
      'Audience research & channel budget allocation',
      'Live bid pacing & cross-platform optimization',
      'Weekly ROAS and attribution reporting',
    ],
    deliverablesBn: [
      'অডিয়েন্স রিসার্চ ও মিডিয়া প্ল্যানিং',
      'বাজেট অপ্টিমাইজেশন ও বিড স্ট্র্যাটেজি',
      'সাপ্তাহিক ROAS ও কনভার্শন রিপোর্টিং',
    ],
    turnaroundEn: 'Live within 7–10 days',
    turnaroundBn: '৭–১০ দিনের মধ্যে ক্যাম্পেইন লাইভ',
    impactMetric: '4.2x Avg. ROAS',
    image: '/src/assets/images/service_media_buying_1797025011801.jpg',
    articleSections: [
      {
        headingEn: 'Why Disciplined Media Buying Matters in Competitive Markets',
        headingBn: 'প্রতিযোগিতামূলক বাজারে ডেটা-চালিত মিডিয়া বাইং কেন অপরিহার্য',
        paragraphsEn: [
          'Boosting posts blindly or running unsegmented ad sets drains marketing budgets quickly without generating real revenue. Effective media buying matches your message with verified buyer intent at the lowest possible cost per acquisition.',
          'At Digital Grower Ltd (DGL IT), our 8 years of managing multi-sector ad spend across Bangladesh allow us to forecast CPM trends, seasonal bidding spikes, and audience saturation before a single Taka is spent.',
        ],
        paragraphsBn: [
          'সঠিক পরিকল্পনা ছাড়া শুধু বুস্ট করলে বাজেট দ্রুত নষ্ট হয় কিন্তু কাঙ্ক্ষিত সেলস আসে না। প্রফেশনাল মিডিয়া বাইং মানে হলো সঠিক অডিয়েন্সের কাছে কম খরচে সঠিক সময়ে বিজ্ঞাপন পৌঁছে দেওয়া।',
          'Digital Grower Ltd (DGL IT)-এর ৮ বছরের অভিজ্ঞতায় আমরা বাংলাদেশের বাজারের সিজনাল বিডিং ট্রেন্ড, CPM ওঠানামা এবং অডিয়েন্স আচরণ বিশ্লেষণ করে প্রতিটি টাকার সর্বোচ্চ রিটার্ন নিশ্চিত করি।',
        ],
      },
      {
        headingEn: 'Our Cross-Channel Media Buying Methodology',
        headingBn: 'আমাদের মাল্টি-চ্যানেল মিডিয়া বাইং পদ্ধতি',
        paragraphsEn: [
          'We begin every engagement with an audit of historical ad performance, unit economics, and profit margins. From there, we structure tiered acquisition, retargeting, and retention campaigns across Meta, Google Display, YouTube, and local publisher inventories.',
          'Every active placement is monitored daily for frequency fatigue, click-through velocity, and landing page conversion efficiency—ensuring scalable revenue growth rather than vanity impressions.',
        ],
        paragraphsBn: [
          'প্রতিটি প্রজেক্টের শুরুতে আমরা আপনার প্রোডাক্টের প্রফিট মার্জিন ও আগের ক্যাম্পেইন ডেটা অডিট করি। এরপর Meta, Google, YouTube ও প্রোগ্রাম্যাটিক প্ল্যাটফর্মে ধাপে ধাপে ক্যাম্পেইন সাজাই।',
          'দৈনিক মনিটরিং ও বিড অপ্টিমাইজেশনের মাধ্যমে অপ্রয়োজনীয় খরচ কমিয়ে সরাসরি সেলস ও কোয়ালিফাইড লিড বাড়ানো আমাদের মূল লক্ষ্য।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'What minimum monthly ad budget do I need to start Media Buying?',
        questionBn: 'মিডিয়া বাইং শুরু করার জন্য ন্যূনতম কত বাজেট প্রয়োজন?',
        answerEn:
          'We structure scalable media plans for growing SMEs as well as enterprise budgets. During your free consultation, we recommend a starting budget tailored to your target CPA and revenue goal.',
        answerBn:
          'আমরা ছোট ও মাঝারি উদ্যোক্তা থেকে শুরু করে কর্পোরেট ব্র্যান্ড—সবার জন্যই কাস্টম বাজেট প্ল্যান তৈরি করি। ফ্রি কনসালটেশনে আপনার লক্ষ্য অনুযায়ী সঠিক বাজেট নির্ধারণ করে দেওয়া হয়।',
      },
      {
        questionEn: 'How do you track actual sales from paid placements?',
        questionBn: 'বিজ্ঞাপন থেকে আসা প্রকৃত সেলস কীভাবে ট্র্যাক করা হয়?',
        answerEn:
          'We configure Meta Pixel, Server-Side Conversions API (CAPI), and Google Analytics 4 UTM attribution so every purchase or lead is tied directly to its ad set.',
        answerBn:
          'Meta Pixel, সার্ভার-সাইড CAPI এবং Google Analytics 4 ইন্টিগ্রেশনের মাধ্যমে প্রতিটি অর্ডার বা লিডের নির্ভুল ট্র্যাকিং রিপোর্ট প্রদান করা হয়।',
      },
    ],
  },
  {
    id: 'digital-marketing-360',
    slug: 'digital-marketing-360',
    number: '02',
    category: 'growth',
    titleEn: 'Digital Marketing 360',
    titleBn: 'ডিজিটাল মার্কেটিং ৩৬০ (Digital Marketing 360)',
    seoTitle: 'Digital Marketing 360 Agency in Bangladesh | Digital Grower Ltd',
    seoDescription:
      'Complete 360-degree digital marketing services by Digital Grower Ltd (DGL IT). Align social media, SEO, paid ads, content, and conversion funnels into one growth engine.',
    seoKeywords: [
      'Digital Marketing 360 Bangladesh',
      'Full Service Digital Agency Dhaka',
      '360 Marketing Strategy',
    ],
    readTimeMinutes: 5,
    summaryEn:
      'End-to-end brand strategy, social media management, paid acquisition, and retention funnels aligned into one measurable growth engine.',
    summaryBn:
      'ব্র্যান্ড সচেতনতা থেকে সেলস কনভার্শন পর্যন্ত সম্পূর্ণ ৩৬০-ডিগ্রি ডিজিটাল গ্রোথ ইকোসিস্টেম পরিচালনা।',
    deliverablesEn: [
      'Monthly content calendar & brand positioning',
      'Multi-channel paid and organic campaign execution',
      'Lead capture & full-funnel retargeting setup',
    ],
    deliverablesBn: [
      'মাসিক কন্টেন্ট ক্যালেন্ডার ও ব্র্যান্ড স্ট্র্যাটেজি',
      'মাল্টি-চ্যানেল পেইড ও অর্গানিক ক্যাম্পেইন',
      'লিড জেনারেশন ও রিটার্গেটিং ফানেল',
    ],
    turnaroundEn: 'Full-cycle monthly retainer',
    turnaroundBn: 'মাসিক ফুল-সার্ভিস রিটেইনার',
    impactMetric: '+180% Qualified Leads',
    image: '/src/assets/images/hero_agency_studio_1797024428035.jpg',
    articleSections: [
      {
        headingEn: 'Unifying Brand Storytelling and Performance Under One Roof',
        headingBn: 'ব্র্যান্ড স্টোরিটেলিং ও পারফরম্যান্স মার্কেটিংয়ের সমন্বয়',
        paragraphsEn: [
          'When creative design, web development, SEO, and paid ads are split across disconnected freelancers, brands suffer from inconsistent messaging and broken attribution. Digital Marketing 360 solves this fragmentation.',
          'Digital Grower Ltd acts as your dedicated external growth department—connecting brand awareness content, high-intent search visibility, and full-funnel retargeting into one cohesive calendar.',
        ],
        paragraphsBn: [
          'আলাদা আলাদা ফ্রিল্যান্সার দিয়ে ডিজাইন, অ্যাড ও ওয়েবসাইট করালে ব্র্যান্ডের বার্তা ও ডেটায় অসামঞ্জস্য তৈরি হয়। ডিজিটাল মার্কেটিং ৩৬০ এই সমস্যার পূর্ণাঙ্গ সমাধান।',
          'Digital Grower Ltd আপনার ব্র্যান্ডের সম্পূর্ণ গ্রোথ ডিপার্টমেন্ট হিসেবে কন্টেন্ট, SEO, ভিডিও ও পেইড মার্কেটিং একই সূত্রে পরিচালনা করে।',
        ],
      },
      {
        headingEn: 'What a 360° Monthly Growth Cycle Includes',
        headingBn: 'আমাদের মাসিক ৩৬০° গ্রোথ সাইকেলে যা যা থাকে',
        paragraphsEn: [
          'Each month starts with competitive research and campaign planning, followed by studio creative production (graphics, reels, and motion assets), website landing optimization, and active paid media management across Facebook, Instagram, YouTube, and Google.',
          'At the end of every cycle, leadership receives a clear executive dashboard summarizing reach, lead quality, cost per sale, and next-month scaling opportunities.',
        ],
        paragraphsBn: [
          'প্রতি মাসের শুরুতে মার্কেট রিসার্চ ও কন্টেন্ট ক্যালেন্ডার তৈরি করে আমাদের ক্রিয়েটিভ ও মিডিয়া টিম একসাথে কাজ শুরু করে।',
          'মাস শেষে স্পষ্ট ও স্বচ্ছ রিপোর্টের মাধ্যমে রিচ, লিড কোয়ালিটি ও বিক্রয় প্রবৃদ্ধির বিস্তারিত বিশ্লেষণ দেওয়া হয়।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Is Digital Marketing 360 suitable for both startups and established brands?',
        questionBn: 'নতুন ব্যবসা এবং প্রতিষ্ঠিত ব্র্যান্ড—উভয়ের জন্যই কি ৩৬০° মার্কেটিং উপযোগী?',
        answerEn:
          'Yes. For new brands, we prioritize brand trust, hero creatives, and early sales traction; for established brands, we focus on market share expansion and lower blended acquisition costs.',
        answerBn:
          'হ্যাঁ, নতুন ব্র্যান্ডের জন্য আমরা আস্থা তৈরি ও প্রাথমিক সেলসে জোর দিই, আর প্রতিষ্ঠিত ব্র্যান্ডের জন্য মার্কেট শেয়ার ও ROI বাড়াতে কাজ করি।',
      },
    ],
  },
  {
    id: 'web-design-development',
    slug: 'website-design-and-development',
    number: '03',
    category: 'web',
    titleEn: 'Website Design & Development',
    titleBn: 'ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট',
    seoTitle: 'Website Design & Development Company Dhaka | Digital Grower Ltd',
    seoDescription:
      'Custom responsive, mobile-friendly, and SEO-optimized website design & development in Dhaka by Digital Grower Ltd (DGL IT). Corporate sites, landing pages & web apps.',
    seoKeywords: [
      'Website Design Dhaka',
      'Web Development Company Bangladesh',
      'SEO Friendly Web Design',
      'Responsive Website DGL IT',
    ],
    readTimeMinutes: 5,
    summaryEn:
      'High-speed, mobile-first corporate websites, landing pages, and custom web applications engineered for conversion and Core Web Vitals.',
    summaryBn:
      'দ্রুতগতির, মোবাইল-ফ্রেন্ডলি এবং এসইও-সম্মত কর্পোরেট, পোর্টফোলিও ও ই-কমার্স ওয়েবসাইট ডিজাইন ও ডেভেলপমেন্ট।',
    deliverablesEn: [
      'Responsive UI/UX design across desktop & mobile',
      'SEO-ready clean architecture & fast page speed',
      'Analytics, pixel tracking & SSL security setup',
    ],
    deliverablesBn: [
      'রেসপন্সিভ ও মোবাইল-ফ্রেন্ডলি UI/UX ডিজাইন',
      'SEO-ফ্রেন্ডলি ক্লিন কোড ও ফাস্ট লোডিং',
      'ডোমেইন, হোস্টিং ও SSL সিকিউরিটি সেটআপ',
    ],
    turnaroundEn: 'Delivered in 2–4 weeks',
    turnaroundBn: '২–৪ সপ্তাহে সম্পূর্ণ ডেলিভারি',
    impactMetric: '98+ PageSpeed Score',
    image: '/src/assets/images/service_web_ecommerce_1797024430258.jpg',
    articleSections: [
      {
        headingEn: 'Engineering Websites That Convert Traffic Into Revenue',
        headingBn: 'শুধু ভিজিটর নয়—সেলস ও কনভার্শন বাড়ানোর ওয়েবসাইট',
        paragraphsEn: [
          'Over 82% of web visitors in Bangladesh browse from mobile devices. A slow or cluttered website loses half of its paid ad clicks before the page even finishes loading.',
          'At DGL IT, we design and build mobile-first websites with semantic HTML5, modern React/Next.js or WordPress architectures, clean typography, and sub-2-second load speeds that directly lower your ad cost per conversion.',
        ],
        paragraphsBn: [
          'বাংলাদেশের ৮০ শতাংশের বেশি ভিজিটর মোবাইল থেকে ওয়েবসাইট ব্রাউজ করেন। ধীরগতির বা অগোছালো সাইট বিজ্ঞাপনের অর্ধেক ট্রাফিকই হারিয়ে ফেলে।',
          'DGL IT-তে আমরা মোবাইল-ফার্স্ট, দ্রুতগতির এবং আধুনিক UI/UX সম্পন্ন ওয়েবসাইট তৈরি করি যা ভিজিটরকে সহজে ক্রেতায় রূপান্তর করে।',
        ],
      },
      {
        headingEn: 'Built-In Technical SEO & Marketing Readiness',
        headingBn: 'বিল্ট-ইন টেকনিক্যাল SEO ও মার্কেটিং ইন্টিগ্রেশন',
        paragraphsEn: [
          'Every website we ship includes Schema.org structured data, clean URL routing, OpenGraph social cards, XML sitemaps, SSL encryption, and pre-wired Meta Pixel + Google Tag Manager containers.',
          'Whether you need a corporate authority site, a real estate showcase, or a high-converting campaign landing page, our engineering team delivers reliable, future-ready code.',
        ],
        paragraphsBn: [
          'আমাদের তৈরি প্রতিটি ওয়েবসাইটে Schema.org স্ট্রাকচার্ড ডেটা, ক্লিন URL, SSL সিকিউরিটি এবং Meta Pixel ও Google Analytics আগে থেকেই সেটআপ করা থাকে।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Will my website work smoothly on mobile phones and rank on Google?',
        questionBn: 'ওয়েবসাইটটি কি মোবাইল ফ্রেন্ডলি এবং গুগল র‍্যাংকিংয়ের উপযোগী হবে?',
        answerEn:
          'Yes. Every site is tested across mobile, tablet, and desktop viewports and built with Core Web Vitals optimization and structured SEO metadata out of the box.',
        answerBn:
          'অবশ্যই। প্রতিটি ওয়েবসাইট মোবাইল, ট্যাবলেট ও ডেস্কটপের জন্য ১০০% রেসপন্সিভ এবং গুগল SEO স্ট্যান্ডার্ড অনুযায়ী তৈরি করা হয়।',
      },
    ],
  },
  {
    id: 'fb-google-advance-marketing',
    slug: 'facebook-and-google-advance-marketing',
    number: '04',
    category: 'growth',
    titleEn: 'Facebook & Google Advance Marketing',
    titleBn: 'ফেসবুক ও গুগল অ্যাডভান্স মার্কেটিং',
    seoTitle: 'Facebook & Google Ads Agency Dhaka | Digital Grower Ltd',
    seoDescription:
      'Advanced Facebook Ads, Meta Conversions API (CAPI), Google Search, Display & Performance Max marketing services by Digital Grower Ltd (DGL IT).',
    seoKeywords: [
      'Facebook Ads Agency Dhaka',
      'Google Ads Specialist Bangladesh',
      'Meta Conversions API Setup',
      'Performance Max Campaigns',
    ],
    readTimeMinutes: 4,
    summaryEn:
      'Server-side Meta Conversions API (CAPI), lookalike scaling, Google Search, Display, and Performance Max campaigns built for sales.',
    summaryBn:
      'পিক্সেল ট্র্যাকিং, কনভার্শন API (CAPI), সার্চ অ্যাড ও শপিং ক্যাম্পেইনের মাধ্যমে টার্গেটেড সেলস বৃদ্ধি।',
    deliverablesEn: [
      'Meta Pixel & server-side CAPI tracking setup',
      'Google Search, Display & Performance Max ads',
      'Creative A/B testing & CPA cost reduction',
    ],
    deliverablesBn: [
      'Meta Pixel ও Server-side CAPI সেটআপ',
      'Google Search, YouTube ও Performance Max অ্যাড',
      'A/B টেস্টিং ও কস্ট-পার-অ্যাকুইজিশন কমানো',
    ],
    turnaroundEn: 'Audit & launch in 72 hours',
    turnaroundBn: '৭২ ঘণ্টার মধ্যে অডিট ও লঞ্চ',
    impactMetric: '-38% Cost Per Acquisition',
    image: '/src/assets/images/service_fb_google_ads_1797025013646.jpg',
    articleSections: [
      {
        headingEn: 'Precision Targeting Beyond Basic Ad Manager Settings',
        headingBn: 'সাধারণ অ্যাডের বাইরে অ্যাডভান্সড ট্র্যাকিং ও টার্গেটিং',
        paragraphsEn: [
          'Modern privacy updates mean browser-only tracking misses up to 30% of conversions, blinding ad algorithms. We implement server-side Meta Conversions API (CAPI) and Google Enhanced Conversions so platforms optimize directly for verified buyers.',
          'On Google Ads, we capture high-intent searchers actively typing your product or service keywords, while Meta dynamic catalog and video ads build demand and retarget cart abandoners.',
        ],
        paragraphsBn: [
          'শুধুমাত্র ব্রাউজার পিক্সেল দিয়ে এখন ৩০% পর্যন্ত কনভার্শন মিস হয়। তাই আমরা সার্ভার-সাইড Meta Conversions API (CAPI) ও Google Enhanced Conversions সেটআপ করি।',
          'গুগল সার্চ অ্যাডের মাধ্যমে সরাসরি ক্রেতাদের খুঁজে বের করা এবং ফেসবুকে ডায়নামিক রিটার্গেটিংয়ের মাধ্যমে সেলস স্কেল করা আমাদের বিশেষত্ব।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can you recover restricted ad accounts or optimize existing campaigns?',
        questionBn: 'আপনারা কি চলমান অ্যাড ক্যাম্পেইন অডিট ও অপ্টিমাইজ করে দেন?',
        answerEn:
          'Yes. We perform a comprehensive 72-hour ad account audit to identify wasted spend, broken pixel events, and winning creative angles.',
        answerBn:
          'হ্যাঁ, আমরা ৭২ ঘণ্টার মধ্যে আপনার বর্তমান অ্যাড অ্যাকাউন্ট অডিট করে কোথায় বাজেট নষ্ট হচ্ছে তা চিহ্নিত করে অপ্টিমাইজ করি।',
      },
    ],
  },
  {
    id: 'seo',
    slug: 'search-engine-optimization-seo',
    number: '05',
    category: 'web',
    titleEn: 'Search Engine Optimization (SEO)',
    titleBn: 'সার্চ ইঞ্জিন অপ্টিমাইজেশন (SEO)',
    seoTitle: 'SEO Agency in Dhaka, Bangladesh | Digital Grower Ltd (DGL IT)',
    seoDescription:
      'Rank #1 on Google with technical, on-page, off-page, and local SEO services from Digital Grower Ltd (DGL IT). Sustainable organic traffic growth.',
    seoKeywords: [
      'SEO Agency Dhaka',
      'Search Engine Optimization Bangladesh',
      'Local SEO Dhaka',
      'Technical SEO Audit',
    ],
    readTimeMinutes: 5,
    summaryEn:
      'Technical site audits, high-intent keyword strategy, schema markup, and authority link building to secure top rankings on Google.',
    summaryBn:
      'গুগলের প্রথম পেজে আপনার ব্যবসাকে র‍্যাংক করানোর জন্য টেকনিক্যাল, অন-পেজ, অফ-পেজ ও লোকাল এসইও সলিউশন।',
    deliverablesEn: [
      'Technical crawl & Core Web Vitals optimization',
      'High-intent keyword & content architecture',
      'Local SEO & Google Business Profile ranking',
    ],
    deliverablesBn: [
      'কম্প্রিহেনসিভ টেকনিক্যাল ও অন-পেজ SEO অডিট',
      'কিওয়ার্ড রিসার্চ ও কন্টেন্ট অপ্টিমাইজেশন',
      'লোকাল SEO ও Google Business Profile র‍্যাংকিং',
    ],
    turnaroundEn: '3–6 month ranking roadmap',
    turnaroundBn: '৩–৬ মাসে অর্গানিক র‍্যাংকিং গ্রোথ',
    impactMetric: '+240% Organic Traffic',
    image: '/src/assets/images/service_seo_analytics_1797025013617.jpg',
    articleSections: [
      {
        headingEn: 'Compounding Organic Traffic Without Paying Per Click',
        headingBn: 'প্রতি ক্লিকে খরচ না করেই দীর্ঘমেয়াদী অর্গানিক ট্রাফিক',
        paragraphsEn: [
          'Paid advertising stops the moment your budget pauses, whereas top organic rankings on Google deliver qualified prospects 24/7. SEO turns your website into a durable digital asset.',
          'Our SEO specialists combine deep technical fixes—crawlability, canonical structure, Core Web Vitals, and Schema.org markup—with commercial-intent keyword clusters and authoritative editorial content.',
        ],
        paragraphsBn: [
          'পেইড অ্যাড বন্ধ করলে ট্রাফিক বন্ধ হয়ে যায়, কিন্তু গুগলে একবার র‍্যাংক করলে বছরজুড়ে বিনামূল্যে ক্রেতা আসতে থাকে।',
          'আমরা টেকনিক্যাল SEO, স্কিমা মার্কআপ, লোকাল SEO এবং হাই-ভ্যালু কন্টেন্টের সমন্বয়ে আপনার সাইটকে গুগলের প্রথম পেজে নিয়ে আসি।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'How long does it take to see measurable SEO ranking results?',
        questionBn: 'SEO-এর ফলাফল দেখতে কত সময় লাগে?',
        answerEn:
          'Technical fixes and local Google Business optimizations often show movement in 4–6 weeks, while competitive national keywords build compounding page-one authority over 3–6 months.',
        answerBn:
          'টেকনিক্যাল ও লোকাল SEO ফলাফল ৪–৬ সপ্তাহে দেখা যায় এবং প্রতিযোগিতামূলক কিওয়ার্ডে স্থায়ী র‍্যাংকিং আসতে ৩–৬ মাস সময় লাগে।',
      },
    ],
  },
  {
    id: 'video-production',
    slug: 'video-production-ovc-tvc',
    number: '06',
    category: 'creative',
    titleEn: 'Video Production (OVC / TVC)',
    titleBn: 'ভিডিও প্রোডাকশন (OVC / TVC)',
    seoTitle: 'OVC & TVC Video Production House Dhaka | Digital Grower Ltd',
    seoDescription:
      'Commercial OVC and TVC video production in Dhaka by Digital Grower Ltd (DGL IT). Scripting, 4K cinema shoots, studio lighting, and broadcast post-production.',
    seoKeywords: [
      'OVC Production Dhaka',
      'TVC Production House Bangladesh',
      'Commercial Video Agency',
    ],
    readTimeMinutes: 4,
    summaryEn:
      'Full-scale commercial video production from scriptwriting and casting to 4K studio cinematography for broadcast TV and digital feeds.',
    summaryBn:
      'স্ক্রিপ্টিং থেকে শুরু করে সিনেমাটিক শুটিং, সাউন্ড ডিজাইন ও ব্র্যান্ড স্টোরিটেলিং—প্রফেশনাল OVC ও TVC নির্মাণ।',
    deliverablesEn: [
      'Creative concept, script & visual storyboard',
      '4K cinema camera & studio lighting production',
      'Color grading & broadcast audio mastering',
    ],
    deliverablesBn: [
      'ক্রিয়েটিভ কনসেপ্ট, স্ক্রিপ্ট ও স্টোরিবোর্ড',
      '4K সিনেমা ক্যামেরা ও স্টুডিও লাইটিং শুট',
      'কালার গ্রেডিং ও ভয়েস-ওভার মাস্টারিং',
    ],
    turnaroundEn: '10–18 day production cycle',
    turnaroundBn: '১০–১৮ দিনের প্রোডাকশন সাইকেল',
    impactMetric: '1.5M+ Campaign Views',
    image: '/src/assets/images/service_video_studio_1797024430615.jpg',
    articleSections: [
      {
        headingEn: 'Commercial Storytelling Engineered for Attention & Recall',
        headingBn: 'দর্শকের মনোযোগ ধরে রাখার জন্য প্রফেশনাল OVC ও TVC নির্মাণ',
        paragraphsEn: [
          'In crowded social feeds and television breaks, brands have less than 3 seconds to hook their audience. Our in-house production team crafts narratives that combine emotional resonance with crystal-clear product positioning.',
          'We manage every stage: concept ideation, Bengali/English scriptwriting, location scouting or studio set design, casting, 4K cinema camera crew, professional voice-over, and final color grading.',
        ],
        paragraphsBn: [
          'সোশ্যাল মিডিয়া বা টিভিতে প্রথম ৩ সেকেন্ডেই দর্শকের মনোযোগ ধরে রাখা সবচেয়ে গুরুত্বপূর্ণ। আমাদের ইন-হাউস প্রোডাকশন টিম স্ক্রিপ্ট থেকে শুরু করে ৪কে সিনেমাটিক শুট ও কালার গ্রেডিং পর্যন্ত সব কিছু করে থাকে।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do you deliver both widescreen TVC and vertical social ad cuts?',
        questionBn: 'আপনারা কি টিভিসি-র পাশাপাশি ফেসবুক ও রিলসের জন্য ভার্টিকাল ভার্সন দেন?',
        answerEn:
          'Yes! Every commercial shoot includes master 16:9 widescreen delivery plus 9:16 Reels/Shorts and 1:1 feed cutdowns optimized for paid ads.',
        answerBn:
          'হ্যাঁ, মূল 16:9 ভিডিওর পাশাপাশি ফেসবুক ফিড, রিলস ও টিকটকের জন্য 9:16 এবং 1:1 ভার্সন ডেলিভারি দেওয়া হয়।',
      },
    ],
  },
  {
    id: 'graphic-motion-design',
    slug: 'graphic-design-and-motion-graphics',
    number: '07',
    category: 'creative',
    titleEn: 'Graphic Design & Motion Graphics',
    titleBn: 'গ্রাফিক ডিজাইন ও মোশন গ্রাফিক্স',
    seoTitle: 'Graphic Design & Motion Graphics Agency Dhaka | Digital Grower Ltd',
    seoDescription:
      'High-converting brand identity, social media ad graphics, packaging, and 2D/3D motion graphics by Digital Grower Ltd (DGL IT).',
    seoKeywords: [
      'Graphic Design Agency Dhaka',
      'Motion Graphics Studio Bangladesh',
      'Brand Identity Design',
    ],
    readTimeMinutes: 4,
    summaryEn:
      'Visual identity systems, high-converting social creatives, packaging, and animated 2D/3D motion graphics tailored to brand recall.',
    summaryBn:
      'লোগো, ব্র্যান্ড গাইডলাইন, সোশ্যাল মিডিয়া ভিজ্যুয়াল, প্যাকেজিং এবং আকর্ষণীয় ২ডি/৩ডি মোশন গ্রাফিক্স।',
    deliverablesEn: [
      'Brand identity systems & print-ready collateral',
      'Scroll-stopping social media ad creatives',
      'Animated explainer videos & motion reels',
    ],
    deliverablesBn: [
      'ব্র্যান্ড আইডেন্টিটি ও লোগো ডিজাইন',
      'হাই-কনভার্টিং সোশ্যাল মিডিয়া অ্যাড ভিজ্যুয়াল',
      'প্রোডাক্ট এক্সপ্লেইনার ও মোশন রিলস',
    ],
    turnaroundEn: '48–72 hour creative turnaround',
    turnaroundBn: '৪৮–৭২ ঘণ্টায় ডিজাইন ড্রাফট',
    impactMetric: '2.9x Ad CTR Uplift',
    image: '/src/assets/images/service_graphic_motion_1797025012693.jpg',
    articleSections: [
      {
        headingEn: 'Design Systems That Lift Click-Through Rates and Brand Trust',
        headingBn: 'ব্র্যান্ডের বিশ্বাসযোগ্যতা ও অ্যাড CTR বাড়ানোর ভিজ্যুয়াল ডিজাইন',
        paragraphsEn: [
          'Great creative is the single biggest lever in modern digital advertising. Our designers work directly alongside media buyers to craft static ad visuals, product carousels, and animated motion explainers proven to stop the scroll.',
          'From foundational logo suites and product packaging to high-tempo kinetic typography reels, we ensure every visual touchpoint looks unmistakably yours.',
        ],
        paragraphsBn: [
          'ডিজিটাল মার্কেটিংয়ে ভালো ডিজাইন সরাসরি বিজ্ঞাপনের খরচ কমিয়ে ক্লিক বাড়ায়। আমাদের ডিজাইনার ও মোশন আর্টিস্টরা মিডিয়া টিমের সাথে সমন্বয় করে হাই-কনভার্টিং ভিজ্যুয়াল ও মোশন রিলস তৈরি করেন।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Do we receive editable source files and brand guidelines?',
        questionBn: 'ডিজাইনের সোর্স ফাইল ও ব্র্যান্ড গাইডলাইন কি পাওয়া যাবে?',
        answerEn:
          'Yes. For branding and packaging packages, we deliver print-ready PDFs alongside vector AI/EPS source files and typography/color guides.',
        answerBn:
          'হ্যাঁ, ব্র্যান্ডিং প্যাকেজে প্রিন্ট-রেডি ফাইলের পাশাপাশি ভেক্টর AI/EPS সোর্স ফাইল এবং ব্র্যান্ড গাইডলাইন সরবরাহ করা হয়।',
      },
    ],
  },
  {
    id: 'video-editing',
    slug: 'video-editing',
    number: '08',
    category: 'creative',
    titleEn: 'Video Editing',
    titleBn: 'ভিডিও এডিটিং',
    seoTitle: 'Professional Video Editing Services Dhaka | Digital Grower Ltd',
    seoDescription:
      'Fast, high-retention video editing for Reels, YouTube, product reviews, and corporate films by Digital Grower Ltd (DGL IT).',
    seoKeywords: [
      'Video Editing Service Dhaka',
      'Reels & Shorts Video Editor',
      'YouTube Post Production Bangladesh',
    ],
    readTimeMinutes: 3,
    summaryEn:
      'Precision post-production, pacing, dynamic captions, sound design, and multi-aspect exports for Reels, Shorts, and YouTube campaigns.',
    summaryBn:
      'রিলস, ইউটিউব কন্টেন্ট, প্রোডাক্ট রিভিউ এবং প্রমোশনাল ভিডিওর জন্য প্রফেশনাল এডিটিং, সাউন্ড মিক্সিং ও সাবটাইটেলিং।',
    deliverablesEn: [
      'Reels, Shorts & long-form storytelling edits',
      'Kinetic captions & multi-format aspect exports',
      'Color correction & crisp audio sweetening',
    ],
    deliverablesBn: [
      'শর্ট-ফর্ম রিলস, টিকটক ও ইউটিউব শর্টস এডিটিং',
      'বাংলা ও ইংরেজি ডায়নামিক সাবটাইটেলিং',
      'সাউন্ড ইফেক্ট, ট্রানজিশন ও কালার কারেকশন',
    ],
    turnaroundEn: '24–48 hour delivery',
    turnaroundBn: '২৪–৪৮ ঘণ্টায় ডেলিভারি',
    impactMetric: '68% Avg. Watch Retention',
    image: '/src/assets/images/service_video_editing_1797025012024.jpg',
    articleSections: [
      {
        headingEn: 'Retention-Focused Editing for Modern Social Algorithms',
        headingBn: 'অ্যালগরিদম-বান্ধব ও হাই-রিটেনশন ভিডিও এডিটিং',
        paragraphsEn: [
          'Raw footage only performs when edited for modern viewing habits. We use tight pacing, pattern interrupts, bilingual Bengali/English kinetic subtitles, and balanced sound mixing to maximize average watch time.',
          'Whether you shoot on a smartphone or cinema rig, our 24–48 hour editing pipeline keeps your content calendar consistent without sacrificing polish.',
        ],
        paragraphsBn: [
          'আধুনিক দর্শকদের ধরে রাখতে দ্রুতগতির কাট, আকর্ষণীয় বাংলা/ইংরেজি সাবটাইটেল এবং নিখুঁত সাউন্ড ডিজাইন জরুরি। আমরা ২৪–৪৮ ঘণ্টার মধ্যে রিলস থেকে ইউটিউব ডকুমেন্টারি পর্যন্ত এডিট করে ডেলিভারি দিই।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Can I send raw smartphone or camera footage remotely?',
        questionBn: 'আমি কি অনলাইনে ড্রাইভের মাধ্যমে র ফুটেজ পাঠাতে পারব?',
        answerEn:
          'Yes! Clients upload raw clips to our shared cloud drive and receive finished, platform-ready edits within 24–48 hours.',
        answerBn:
          'হ্যাঁ, গুগল ড্রাইভ বা ক্লাউড লিংকের মাধ্যমে ফুটেজ পাঠালেই ২৪–৪৮ ঘণ্টার মধ্যে এডিট করা ফাইনাল ভিডিও পেয়ে যাবেন।',
      },
    ],
  },
  {
    id: 'ecommerce-support',
    slug: 'ecommerce-support-service',
    number: '09',
    category: 'ecommerce',
    titleEn: 'E-Commerce Support Service',
    titleBn: 'ই-কমার্স সাপোর্ট সার্ভিস',
    seoTitle: 'E-Commerce Support & Store Management Dhaka | Digital Grower Ltd',
    seoDescription:
      'Complete E-Commerce support services in Bangladesh by Digital Grower Ltd. Store setup, bKash/SSLCommerz & courier integration, catalog management & CRO.',
    seoKeywords: [
      'E-Commerce Support Bangladesh',
      'Online Store Setup Dhaka',
      'bKash Courier API Integration',
    ],
    readTimeMinutes: 5,
    summaryEn:
      'Complete online store operations support including storefront setup, product catalog optimization, payment/courier integration, and CRO.',
    summaryBn:
      'অনলাইন স্টোর সেটআপ, প্রোডাক্ট আপলোড, ক্যাটালগ ম্যানেজমেন্ট, পেমেন্ট ও কুরিয়ার ইন্টিগ্রেশন এবং অর্ডার গ্রোথ সাপোর্ট।',
    deliverablesEn: [
      'Storefront setup & product catalog merchandising',
      'bKash, SSLCommerz & courier API integration',
      'Checkout optimization & daily order analytics',
    ],
    deliverablesBn: [
      'WooCommerce / Shopify / কাস্টম স্টোর ম্যানেজমেন্ট',
      'SSLCommerz, bKash ও কুরিয়ার API ইন্টিগ্রেশন',
      'ক্যাটালগ, চেকআউট অপ্টিমাইজেশন ও অ্যানালিটিক্স',
    ],
    turnaroundEn: 'Store launch in 7–14 days',
    turnaroundBn: '৭–১৪ দিনে পূর্ণাঙ্গ স্টোর প্রস্তুত',
    impactMetric: '+215% Online Revenue',
    image: '/src/assets/images/service_ecommerce_support_1797025014696.jpg',
    articleSections: [
      {
        headingEn: 'Turning Social Media Sellers Into Automated E-Commerce Brands',
        headingBn: 'ফেসবুক পেজ থেকে স্বয়ংক্রিয় ই-কমার্স ব্র্যান্ডে রূপান্তর',
        paragraphsEn: [
          'Managing hundreds of inbox messages manually causes missed orders, slow replies, and courier mistakes. Our E-Commerce Support team sets up fast, frictionless online stores connected directly to local payment gateways (bKash, Nagad, SSLCommerz) and nationwide courier APIs (Steadfast, Pathao, RedX).',
          'Beyond initial setup, we manage product catalog photography, SKU merchandising, checkout conversion optimization, and abandoned-cart recovery to scale daily order volume smoothly.',
        ],
        paragraphsBn: [
          'ইনবক্সে ম্যানুয়ালি অর্ডার নিতে গেলে অনেক ক্রেতা হারিয়ে যায় ও কুরিয়ার এন্ট্রিতে ভুল হয়। আমাদের ই-কমার্স সাপোর্ট সার্ভিসের মাধ্যমে bKash, SSLCommerz এবং কুরিয়ার API-যুক্ত পূর্ণাঙ্গ স্টোর সেটআপ করা হয়।',
          'পাশাপাশি প্রোডাক্ট ক্যাটালগ ম্যানেজমেন্ট, চেকআউট অপ্টিমাইজেশন ও ডেইলি অর্ডার ট্র্যাকিংয়ের মাধ্যমে আপনার অনলাইন বিক্রয় ধারাবাহিকভাবে বৃদ্ধি করা হয়।',
        ],
      },
    ],
    faqs: [
      {
        questionEn: 'Which courier and payment gateways can you integrate?',
        questionBn: 'কোন কোন পেমেন্ট গেটওয়ে ও কুরিয়ার সার্ভিস যুক্ত করা যাবে?',
        answerEn:
          'We integrate bKash, Nagad, SSLCommerz, Stripe, and major Bangladeshi courier APIs including Steadfast, Pathao, RedX, and Paperfly.',
        answerBn:
          'bKash, Nagad, SSLCommerz-এর পাশাপাশি Steadfast, Pathao, RedX ও Paperfly কুরিয়ার অটোমেটেড API যুক্ত করা হয়।',
      },
    ],
  },
];

export const EXPERIENCE_MILESTONES: ExperienceMilestone[] = [
  {
    id: 'phase-1',
    period: '2018 – 2019',
    yearsLabel: 'Years 1–2',
    titleEn: 'Foundation & Digital Strategy',
    titleBn: 'ভিত্তি স্থাপন ও ডিজিটাল স্ট্র্যাটেজি',
    descriptionEn:
      'Launched Digital Grower Ltd (DGL IT) in Dhaka to help retail and SME founders transition from offline storefronts into structured digital sales channels.',
    descriptionBn:
      'ঢাকায় স্থানীয় রিটেইল ও এসএমই ব্র্যান্ডগুলোর জন্য সোশ্যাল মিডিয়া মার্কেটিং, ব্র্যান্ড আইডেন্টিটি এবং ওয়েবসাইট সলিউশন নিয়ে DGL IT-এর যাত্রা শুরু।',
    capabilities: [
      'Brand Identity',
      'Corporate Web Design',
      'Social Media Management',
    ],
    keyFigure: '45+',
    keyFigureLabelEn: 'Early Brand Launches',
    keyFigureLabelBn: 'প্রাথমিক ব্র্যান্ড লঞ্চ',
  },
  {
    id: 'phase-2',
    period: '2020 – 2021',
    yearsLabel: 'Years 3–4',
    titleEn: 'E-Commerce Scaling & Media Buying',
    titleBn: 'ই-কমার্স স্কেলিং ও অ্যাডভান্স মিডিয়া বাইং',
    descriptionEn:
      'Scaled online stores through rapid courier and payment integration, conversion-focused storefronts, and disciplined Meta & Google media buying.',
    descriptionBn:
      'ই-কমার্স বিপ্লবের সময় কুরিয়ার ও পেমেন্ট ইন্টিগ্রেশন, কনভার্শন ফানেল এবং হাই-ROAS ফেসবুক ও গুগল অ্যাডস ম্যানেজমেন্টের মাধ্যমে শত শত স্টোর স্কেল করা হয়।',
    capabilities: [
      'E-Commerce Support',
      'Facebook & Google Ads',
      'Conversion Tracking',
    ],
    keyFigure: '3.9x',
    keyFigureLabelEn: 'Average Ad ROAS',
    keyFigureLabelBn: 'গড় অ্যাড রিটার্ন (ROAS)',
  },
  {
    id: 'phase-3',
    period: '2022 – 2023',
    yearsLabel: 'Years 5–6',
    titleEn: 'In-House Video Studio (OVC/TVC) & SEO',
    titleBn: 'ইন-হাউস ভিডিও স্টুডিও (OVC/TVC) ও SEO',
    descriptionEn:
      'Expanded into a full 360° powerhouse by adding dedicated OVC/TVC commercial video production, motion graphics, and technical SEO teams.',
    descriptionBn:
      'ব্র্যান্ডগুলোর ক্রিয়েটিভ চাহিদা পূরণে ইন-হাউস OVC/TVC প্রোডাকশন, মোশন গ্রাফিক্স এবং টেকনিক্যাল SEO বিভাগ সংযুক্ত করে পূর্ণাঙ্গ ৩৬০ এজেন্সিতে রূপান্তর।',
    capabilities: [
      'OVC / TVC Production',
      'Technical SEO',
      'Motion Graphics',
    ],
    keyFigure: '180+',
    keyFigureLabelEn: 'Commercial Videos Delivered',
    keyFigureLabelBn: 'কমার্শিয়াল ভিডিও ও ক্যাম্পেইন',
  },
  {
    id: 'phase-4',
    period: '2024 – 2026',
    yearsLabel: 'Years 7–8',
    titleEn: '360° Growth Partner — 8 Years Strong',
    titleBn: '৩৬০° গ্রোথ পার্টনার ও ৮ বছরের মাইলফলক',
    descriptionEn:
      'With 8 full years of market mastery, Digital Grower Ltd now powers end-to-end digital revenue pipelines for ambitious brands across Bangladesh.',
    descriptionBn:
      '৮ বছরের অর্জিত অভিজ্ঞতায় এখন Digital Grower Ltd দেশের শীর্ষ ব্র্যান্ড ও উদীয়মান ব্যবসার জন্য সার্ভার-সাইড ট্র্যাকিং, কাস্টম ওয়েব এবং পারফরম্যান্স মার্কেটিং পরিচালনা করছে।',
    capabilities: [
      'Digital Marketing 360',
      'Server-Side CAPI',
      'Full-Stack Web & CRO',
    ],
    keyFigure: '8 Years',
    keyFigureLabelEn: 'Continuous Market Experience',
    keyFigureLabelBn: 'নিরবচ্ছিন্ন ইন্ডাস্ট্রি অভিজ্ঞতা',
  },
];

export const CLIENT_CASES: ClientCaseStudy[] = [
  {
    id: 'aranya-fashion',
    clientName: 'Aranya Heritage Wear',
    industry: 'ecommerce',
    industryLabelEn: 'E-Commerce & Fashion',
    industryLabelBn: 'ই-কমার্স ও ফ্যাশন',
    servicesUsed: ['E-Commerce Support', 'Facebook & Google Ads', 'OVC Production'],
    timeframe: '6 Months (2025)',
    metricValue: '+215%',
    metricLabelEn: 'Online Revenue Growth',
    metricLabelBn: 'অনলাইন সেলস বৃদ্ধি',
    challengeEn:
      'Heavy reliance on manual inbox orders and inconsistent ad returns prevented scaling during peak seasonal collections.',
    challengeBn:
      'ফেসবুক পেজ-নির্ভর অর্ডার প্রসেসিং এবং অনিয়মিত অ্যাড পারফরম্যান্সের কারণে সিজনে সেলস স্কেল করা যাচ্ছিল না।',
    outcomeEn:
      'Built an automated storefront with courier and bKash integration, server-side CAPI tracking, and product OVCs, lifting online sales by 215%.',
    outcomeBn:
      'bKash ও কুরিয়ার API-যুক্ত কাস্টম ই-কমার্স সাইট, CAPI পিক্সেল ও প্রোডাক্ট OVC ক্যাম্পেইনের মাধ্যমে ৬ মাসে অনলাইন বিক্রয় ৩ গুণ বৃদ্ধি পায়।',
    testimonialQuoteEn:
      '“Digital Grower Ltd transformed our manual page orders into a predictable e-commerce engine that tripled our seasonal sales.”',
    testimonialQuoteBn:
      '“DGL IT শুধু অ্যাড চালায়নি, আমাদের পুরো অনলাইন অপারেশন ও ব্র্যান্ড প্রেজেন্সকে প্রফেশনাল লেভেলে নিয়ে গেছে।”',
    contactPerson: 'Tariqul Islam',
    contactRole: 'Managing Director, Aranya Heritage Wear',
  },
  {
    id: 'eastern-properties',
    clientName: 'Eastern Horizon Properties',
    industry: 'corporate',
    industryLabelEn: 'Real Estate & Corporate',
    industryLabelBn: 'রিয়েল এস্টেট ও কর্পোরেট',
    servicesUsed: ['Website Design & Development', 'SEO', 'Media Buying'],
    timeframe: '8 Months (2024–2025)',
    metricValue: '+165%',
    metricLabelEn: 'Qualified Property Leads',
    metricLabelBn: 'কোয়ালিফাইড প্রপার্টি লিড',
    challengeEn:
      'High paid-media spend yielded low-intent inquiries with zero organic Google visibility for Dhaka residential keywords.',
    challengeBn:
      'উচ্চ বিজ্ঞাপন খরচ সত্ত্বেও গুগল সার্চে দৃশ্যমানতা ছিল না এবং ওয়েবসাইট থেকে বুকিং লিড আসছিল না।',
    outcomeEn:
      'Launched an SEO-first web platform paired with targeted Google Search & Meta lead funnels, cutting cost-per-lead by 38%.',
    outcomeBn:
      'SEO-অপ্টিমাইজড নতুন ওয়েবসাইট ও হাই-ইনটেন্ট Google Search + Lead Gen ক্যাম্পেইনের মাধ্যমে লিড খরচ ৩৮% কমিয়ে কোয়ালিফাইড লিড ১৬৫% বাড়ানো হয়েছে।',
    testimonialQuoteEn:
      '“Their 8 years of local market insight showed immediately—our sales desk now receives verified buyer inquiries daily.”',
    testimonialQuoteBn:
      '“তাদের ৮ বছরের মার্কেট অভিজ্ঞতা প্রতিটি ক্যাম্পেইনে স্পষ্ট—আমাদের সেলস টিম এখন প্রতিদিন ভেরিফায়েড বায়ার কল পাচ্ছে।”',
    contactPerson: 'Nusrat Jahan Chowdhury',
    contactRole: 'Head of Marketing, Eastern Horizon Properties',
  },
  {
    id: 'bengal-artisan-foods',
    clientName: 'Bengal Artisan Foods',
    industry: 'lifestyle',
    industryLabelEn: 'Food & FMCG',
    industryLabelBn: 'ফুড ও লাইফস্টাইল',
    servicesUsed: ['Digital Marketing 360', 'Video Production (OVC)', 'Motion Graphics'],
    timeframe: '4 Months (2025)',
    metricValue: '1.4M+',
    metricLabelEn: 'Campaign Video Views',
    metricLabelBn: 'অর্গানিক ও পেইড ভিডিও ভিউ',
    challengeEn:
      'As an emerging packaged food brand, building nationwide consumer trust and shelf recall required compelling storytelling.',
    challengeBn:
      'নতুন প্যাকেজড ফুড ব্র্যান্ড হিসেবে সারা দেশের ক্রেতাদের আস্থা ও ব্র্যান্ড পরিচিতি তৈরি করা ছিল প্রধান চ্যালেঞ্জ।',
    outcomeEn:
      'Produced two flagship OVCs and 360° social rollouts that drove 1.4M+ views and expanded retail distribution across 38 districts.',
    outcomeBn:
      '২টি কমার্শিয়াল OVC, মোশন প্যাকেজিং ভিজ্যুয়াল ও ৩৬০-ডিগ্রি ক্যাম্পেইনের মাধ্যমে ৩৮টি জেলায় রিটেইল ও অনলাইন ডিস্ট্রিবিউশন পৌঁছে যায়।',
    testimonialQuoteEn:
      '“Having scripting, studio OVC production, and media buying under one roof made our national launch seamless.”',
    testimonialQuoteBn:
      '“স্ক্রিপ্ট থেকে শুটিং এবং মিডিয়া বাইং—সবকিছু এক ছাতার নিচে পাওয়ায় আমাদের লঞ্চ ক্যাম্পেইন দারুণ সফল হয়েছে।”',
    contactPerson: 'Mahmudul Hasan',
    contactRole: 'Founder, Bengal Artisan Foods',
  },
  {
    id: 'metro-tech-mart',
    clientName: 'Metro Tech & Gadgets',
    industry: 'retail',
    industryLabelEn: 'Retail & Electronics',
    industryLabelBn: 'রিটেইল ও ইলেকট্রনিক্স',
    servicesUsed: ['SEO', 'Facebook & Google Advance Marketing', 'Video Editing'],
    timeframe: '12 Months (2025–2026)',
    metricValue: '4.6x',
    metricLabelEn: 'Paid Media ROAS',
    metricLabelBn: 'ক্যাম্পেইন রিটার্ন (ROAS)',
    challengeEn:
      'Competing in a crowded electronics market required consistent product video reels and high-converting search visibility.',
    challengeBn:
      'গ্যাজেট রিটেইল মার্কেটে প্রোডাক্ট রিভিউ ভিডিও ও সার্চ ট্রাফিকের মাধ্যমে শোরুম ও অনলাইন সেলস বাড়ানো।',
    outcomeEn:
      'Combined weekly gadget review reels, technical SEO, and dynamic catalog ads to sustain a 4.6x ROAS over 12 months.',
    outcomeBn:
      'সাপ্তাহিক প্রোডাক্ট রিভিউ ভিডিও এডিটিং, টেকনিক্যাল SEO ও ডায়নামিক ক্যাটালগ অ্যাডসের মাধ্যমে সারা বছরে ৪.৬x ROAS অর্জিত হয়েছে।',
    testimonialQuoteEn:
      '“Their SEO and rapid video editing workflow measurably boosted both our Dhaka showroom footfall and web checkout volume.”',
    testimonialQuoteBn:
      '“ওয়েবসাইট SEO আর শর্ট-ফর্ম ভিডিও এডিটিং সার্ভিস আমাদের শোরুম ফুটফল ও অনলাইন অর্ডার দুই-ই বাড়িয়েছে।”',
    contactPerson: 'Kamrul Ahsan',
    contactRole: 'Co-Founder, Metro Tech & Gadgets',
  },
];

export type DigitalClientSector =
  | 'healthcare'
  | 'gadgets'
  | 'food'
  | 'travel'
  | 'corporate';

export interface DigitalServiceClient {
  number: string;
  slug: string;
  name: string;
  specialtyEn: string;
  specialtyBn: string;
  sector: DigitalClientSector;
  locationEn?: string;
  locationBn?: string;
}

export const DIGITAL_SERVICES_CLIENTS: DigitalServiceClient[] = [
  {
    number: '01',
    slug: 'dr-faisol-amin-ahmed',
    name: 'Asst. Prof. Dr Faisol Amin Ahmed',
    specialtyEn: 'Medical Specialist & Consultant',
    specialtyBn: 'বিশেষজ্ঞ চিকিৎসক ও কনসালটেন্ট',
    sector: 'healthcare',
  },
  {
    number: '02',
    slug: 'dr-imran-medicine',
    name: 'Dr Imran',
    specialtyEn: 'Medicine Doctor',
    specialtyBn: 'মেডিসিন বিশেষজ্ঞ চিকিৎসক',
    sector: 'healthcare',
  },
  {
    number: '03',
    slug: 'bokul-homeo-pharmacy',
    name: 'Bokul Homeo Pharmacy',
    specialtyEn: 'DR Bokul (Homeo Doctor)',
    specialtyBn: 'ডাঃ বকুল (হোমিও চিকিৎসক ও ফার্মেসি)',
    sector: 'healthcare',
  },
  {
    number: '04',
    slug: 'r-and-r-consultancy',
    name: 'R&R Consultancy',
    specialtyEn: 'Travel Agency',
    specialtyBn: 'ট্রাভেল এজেন্সি ও কনসালটেন্সি',
    sector: 'travel',
  },
  {
    number: '05',
    slug: 'future-way-international',
    name: 'Future Way International',
    specialtyEn: 'Travel Agency',
    specialtyBn: 'ট্রাভেল ও ভিসা কনসালটেন্সি এজেন্সি',
    sector: 'travel',
  },
  {
    number: '06',
    slug: 'adiba-tours-and-travels',
    name: 'Adiba Tours & Travels',
    specialtyEn: 'Travel Agency',
    specialtyBn: 'ট্যুরস অ্যান্ড ট্রাভেল এজেন্সি',
    sector: 'travel',
  },
  {
    number: '07',
    slug: 'golpokar-publications',
    name: 'Golpokar',
    specialtyEn: 'Publications',
    specialtyBn: 'পাবলিকেশন্স ও সাহিত্য প্রকাশনা',
    sector: 'corporate',
  },
  {
    number: '08',
    slug: 'auto-studio',
    name: 'Auto Studio',
    specialtyEn: 'Car Tier & Lubricants',
    specialtyBn: 'গাড়ির টায়ার, লুব্রিকেন্টস ও অটো সার্ভিস',
    sector: 'corporate',
  },
  {
    number: '09',
    slug: 'rm-trading-international',
    name: 'RM Trading International',
    specialtyEn: 'Smartphone Reseller',
    specialtyBn: 'স্মার্টফোন রিসেলার',
    sector: 'gadgets',
  },
  {
    number: '10',
    slug: 'alhpa-gadgets',
    name: 'Alhpa Gadgets',
    specialtyEn: 'Smartphone Reseller',
    specialtyBn: 'স্মার্টফোন ও গ্যাজেট রিসেলার',
    sector: 'gadgets',
  },
  {
    number: '11',
    slug: 'friends-services',
    name: 'Friends Services',
    specialtyEn: 'Preownd Smartphone Seller',
    specialtyBn: 'প্রি-ওনড স্মার্টফোন সেলার',
    sector: 'gadgets',
  },
  {
    number: '12',
    slug: 'electro-vision',
    name: 'Electro Vision',
    specialtyEn: 'Smartphone Reseller',
    specialtyBn: 'স্মার্টফোন রিসেলার',
    sector: 'gadgets',
  },
  {
    number: '13',
    slug: 'maxaid-hospital',
    name: 'Maxaid Hospital',
    specialtyEn: 'Hospital',
    specialtyBn: 'মাল্টি-স্পেশালিটি হাসপাতাল',
    sector: 'healthcare',
  },
  {
    number: '14',
    slug: 'long-life-diagnostic',
    name: 'Long Life Diagnostic & Consultation Center',
    specialtyEn: 'Diagnostic',
    specialtyBn: 'ডায়াগনস্টিক ও কনসালটেশন সেন্টার',
    sector: 'healthcare',
  },
  {
    number: '15',
    slug: 'mukti-clinic',
    name: 'Mukti Clinic (5 Branches)',
    specialtyEn: 'Clinic',
    specialtyBn: 'ক্লিনিক ও স্বাস্থ্যসেবা নেটওয়ার্ক',
    sector: 'healthcare',
    locationEn: '5 Branches',
    locationBn: '৫টি শাখা',
  },
  {
    number: '16',
    slug: 'health-aid-diagnostic',
    name: 'Health Aid Diagnostic & Consultation Center',
    specialtyEn: 'Diagnostic',
    specialtyBn: 'ডায়াগনস্টিক ও কনসালটেশন সেন্টার',
    sector: 'healthcare',
  },
  {
    number: '17',
    slug: 'afsar-telecom',
    name: 'Afsar TELECOM',
    specialtyEn: 'Sony Authorized Smartphone Seller',
    specialtyBn: 'সনি অনুমোদিত স্মার্টফোন সেলার',
    sector: 'gadgets',
  },
  {
    number: '18',
    slug: 'etaoita-ecommerce',
    name: 'Etaoita',
    specialtyEn: 'Online ecommerce Shop',
    specialtyBn: 'অনলাইন ই-কমার্স শপ',
    sector: 'gadgets',
  },
  {
    number: '19',
    slug: 'sherlock-bd',
    name: 'Sherlock BD',
    specialtyEn: 'Online ecommerce Shop',
    specialtyBn: 'অনলাইন ই-কমার্স শপ',
    sector: 'gadgets',
  },
  {
    number: '20',
    slug: 'gadget-unc',
    name: 'Gadget Unc',
    specialtyEn: 'Gadget Shop',
    specialtyBn: 'গ্যাজেট ও টেক এক্সেসরিজ শপ',
    sector: 'gadgets',
  },
  {
    number: '21',
    slug: 'paper-duck-world-buffet-london',
    name: 'Paper Duck World Buffet (London)',
    specialtyEn: 'Restaurant & Coffe Shop',
    specialtyBn: 'রেস্টুরেন্ট ও কফি শপ',
    sector: 'food',
    locationEn: 'London, UK',
    locationBn: 'লন্ডন, যুক্তরাজ্য',
  },
  {
    number: '22',
    slug: 'bun-heaven-london',
    name: 'Bun Heaven (London)',
    specialtyEn: 'Restaurant',
    specialtyBn: 'রেস্টুরেন্ট',
    sector: 'food',
    locationEn: 'London, UK',
    locationBn: 'লন্ডন, যুক্তরাজ্য',
  },
  {
    number: '23',
    slug: 'fix-hub-qatar',
    name: 'Fix Hub Qatar (Qatar)',
    specialtyEn: 'Plumbing, Electric and Home Maintenance',
    specialtyBn: 'প্লাম্বিং, ইলেকট্রিক ও হোম মেইনটেন্যান্স',
    sector: 'travel',
    locationEn: 'Qatar',
    locationBn: 'কাতার',
  },
  {
    number: '24',
    slug: 'chapaibazar-qatar',
    name: 'Chapaibazar (Qatar)',
    specialtyEn: 'Man Power',
    specialtyBn: 'ম্যান পাওয়ার সার্ভিস',
    sector: 'travel',
    locationEn: 'Qatar',
    locationBn: 'কাতার',
  },
  {
    number: '25',
    slug: 'adda-kabab-ghar',
    name: 'Adda Kabab Ghar & Fast food',
    specialtyEn: 'Restaurant',
    specialtyBn: 'কাবাব ঘর ও ফাস্ট ফুড রেস্টুরেন্ট',
    sector: 'food',
  },
  {
    number: '26',
    slug: 'arika-collection',
    name: 'Arika Collection',
    specialtyEn: 'Fashion & Accesorries (Clothes)',
    specialtyBn: 'ফ্যাশন ও ক্লথিং ব্র্যান্ড',
    sector: 'corporate',
  },
  {
    number: '27',
    slug: 'abdullah-optics',
    name: 'Abdullah Optics',
    specialtyEn: 'Fashion & Accesorries (Sunglasses)',
    specialtyBn: 'সানগ্লাস ও আইওয়্যার ফ্যাশন',
    sector: 'corporate',
  },
  {
    number: '28',
    slug: 'niyamah-food',
    name: 'Niyamah Food',
    specialtyEn: 'Baby Food Supplier',
    specialtyBn: 'বেবি ফুড সাপ্লায়ার',
    sector: 'food',
  },
  {
    number: '29',
    slug: 'urbana-realestate',
    name: 'Urbana',
    specialtyEn: 'Realestate',
    specialtyBn: 'রিয়েল এস্টেট ও প্রপার্টি ডেভেলপার',
    sector: 'corporate',
  },
  {
    number: '30',
    slug: 'inceptum-it',
    name: 'Inceptum IT',
    specialtyEn: 'IT Services',
    specialtyBn: 'আইটি সলিউশনস ও সার্ভিস',
    sector: 'corporate',
  },
  {
    number: '31',
    slug: 'moveon-digital',
    name: 'MoveOn Digital',
    specialtyEn: 'Digital Services & OVC/TVC Client',
    specialtyBn: 'ডিজিটাল সার্ভিস ও OVC/TVC ক্লায়েন্ট',
    sector: 'corporate',
  },
];

export interface VideoProductionClientItem {
  number: string;
  slug: string;
  clientName: string;
  sectorEn: string;
  sectorBn: string;
  reelUrl: string;
  embedUrl: string;
  agencyStatementEn: string;
}

export interface OvcTvcVideoItem {
  number: string;
  slug: string;
  titleEn: string;
  titleBn: string;
  reelUrl: string;
  embedUrl: string;
  descriptionEn: string;
  descriptionBn: string;
}

function buildFbReelEmbedUrl(reelUrl: string): string {
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
    reelUrl
  )}&show_text=false&width=360`;
}

export const VIDEO_PRODUCTION_CLIENTS: VideoProductionClientItem[] = [
  {
    number: '01',
    slug: 'long-life-diagnostic-video',
    clientName: 'Long Life Diagnostic & Consultancy',
    sectorEn: 'Healthcare & Diagnostic Center',
    sectorBn: 'হেলথকেয়ার ও ডায়াগনস্টিক সেন্টার',
    reelUrl: 'https://www.facebook.com/reel/2604478060020912',
    embedUrl: buildFbReelEmbedUrl(
      'https://www.facebook.com/reel/2604478060020912'
    ),
    agencyStatementEn:
      'All video content for this organization is produced by our agency, Digital Grower Ltd (DGL IT).',
  },
  {
    number: '02',
    slug: 'dr-faisol-amin-ahmed-video',
    clientName: 'Asst Prof. Dr Faisol Amin Ahmed',
    sectorEn: 'Medical Specialist & Consultant',
    sectorBn: 'বিশেষজ্ঞ চিকিৎসক ও কনসালটেন্ট',
    reelUrl: 'https://www.facebook.com/reel/839641285427141',
    embedUrl: buildFbReelEmbedUrl(
      'https://www.facebook.com/reel/839641285427141'
    ),
    agencyStatementEn:
      'All video content for this specialist is produced by our agency, Digital Grower Ltd (DGL IT).',
  },
  {
    number: '03',
    slug: 'mukti-clinic-video',
    clientName: 'Mukti Clinic',
    sectorEn: 'Multi-Branch Medical Clinic',
    sectorBn: 'মাল্টি-ব্রাঞ্চ মেডিকেল ক্লিনিক',
    reelUrl: 'https://www.facebook.com/reel/1444337040337251',
    embedUrl: buildFbReelEmbedUrl(
      'https://www.facebook.com/reel/1444337040337251'
    ),
    agencyStatementEn:
      'All video content for this organization is produced by our agency, Digital Grower Ltd (DGL IT).',
  },
  {
    number: '04',
    slug: 'maxaid-hospital-video',
    clientName: 'Maxaid Hospital',
    sectorEn: 'Multi-Specialty Hospital',
    sectorBn: 'মাল্টি-স্পেশালিটি হাসপাতাল',
    reelUrl: 'https://www.facebook.com/reel/1787490281962929',
    embedUrl: buildFbReelEmbedUrl(
      'https://www.facebook.com/reel/1787490281962929'
    ),
    agencyStatementEn:
      'All video content for this organization is produced by our agency, Digital Grower Ltd (DGL IT).',
  },
  {
    number: '05',
    slug: 'health-aid-diagnostic-video',
    clientName: 'Health Aid Diagnostic Center',
    sectorEn: 'Diagnostic & Consultation Center',
    sectorBn: 'ডায়াগনস্টিক ও কনসালটেশন সেন্টার',
    reelUrl: 'https://www.facebook.com/reel/1019458421103279',
    embedUrl: buildFbReelEmbedUrl(
      'https://www.facebook.com/reel/1019458421103279'
    ),
    agencyStatementEn:
      'All video content for this organization is produced by our agency, Digital Grower Ltd (DGL IT).',
  },
  {
    number: '06',
    slug: 'future-way-international-travels-video',
    clientName: 'Future Way International Travels',
    sectorEn: 'Travel, Visa & Immigration Consultancy',
    sectorBn: 'ট্রাভেল, ভিসা ও ইমিগ্রেশন কনসালটেন্সি',
    reelUrl: 'https://www.facebook.com/reel/1229829559348283',
    embedUrl: buildFbReelEmbedUrl(
      'https://www.facebook.com/reel/1229829559348283'
    ),
    agencyStatementEn:
      'All video content for this organization is produced by our agency, Digital Grower Ltd (DGL IT).',
  },
  {
    number: '07',
    slug: 'auto-studio-video',
    clientName: 'Auto Studio',
    sectorEn: 'Car Care, Tyres & Lubricants',
    sectorBn: 'কার কেয়ার, টায়ার ও লুব্রিকেন্টস',
    reelUrl: 'https://www.facebook.com/reel/2263739747450925',
    embedUrl: buildFbReelEmbedUrl(
      'https://www.facebook.com/reel/2263739747450925'
    ),
    agencyStatementEn:
      'All video content for this organization is produced by our agency, Digital Grower Ltd (DGL IT).',
  },
  {
    number: '08',
    slug: 'rm-trading-international-video',
    clientName: 'RM Trading International',
    sectorEn: 'Smartphone & Gadget Reseller',
    sectorBn: 'স্মার্টফোন ও গ্যাজেট রিসেলার',
    reelUrl: 'https://www.facebook.com/reel/803978487811210',
    embedUrl: buildFbReelEmbedUrl(
      'https://www.facebook.com/reel/803978487811210'
    ),
    agencyStatementEn:
      'All video content for this organization is produced by our agency, Digital Grower Ltd (DGL IT).',
  },
];

export const OVC_TVC_VIDEOS: OvcTvcVideoItem[] = [
  {
    number: '01',
    slug: 'ovc-tvc-production-01',
    titleEn: 'OVC / TVC Commercial Production #01',
    titleBn: 'OVC / TVC কমার্শিয়াল প্রোডাকশন #০১',
    reelUrl: 'https://www.facebook.com/reel/1054223534119814',
    embedUrl: buildFbReelEmbedUrl(
      'https://www.facebook.com/reel/1054223534119814'
    ),
    descriptionEn:
      'Complete concept scripting, cinema-grade cinematography, sound design, and color grading produced by the Digital Grower Ltd OVC/TVC Department.',
    descriptionBn:
      'Digital Grower Ltd-এর নিজস্ব OVC/TVC ডিপার্টমেন্ট কর্তৃক নির্মিত স্ক্রিপ্টিং, সিনেমাটোগ্রাফি ও পূর্ণাঙ্গ পোস্ট-প্রোডাকশন কাজ।',
  },
  {
    number: '02',
    slug: 'ovc-tvc-production-02',
    titleEn: 'OVC / TVC Commercial Production #02',
    titleBn: 'OVC / TVC কমার্শিয়াল প্রোডাকশন #০২',
    reelUrl: 'https://www.facebook.com/reel/2279548299459332',
    embedUrl: buildFbReelEmbedUrl(
      'https://www.facebook.com/reel/2279548299459332'
    ),
    descriptionEn:
      'Broadcast-ready online & television commercial storytelling directed, edited, and mastered in-house by Digital Grower Ltd (DGL IT).',
    descriptionBn:
      'ডিজিটাল ও টেলিভিশন বিজ্ঞাপনের জন্য নির্মিত প্রফেশনাল OVC/TVC কমার্শিয়াল প্রোডাকশন।',
  },
];

export const MOVEON_DIGITAL_OVC_PARTNER = {
  slug: 'moveon-digital-ovc-tvc',
  name: 'MoveOn Digital',
  roleEn: 'Digital Services & OVC/TVC Client',
  roleBn: 'ডিজিটাল সার্ভিস ও OVC/TVC ক্লায়েন্ট',
  statementEn:
    'MoveOn Digital has also received digital services from our agency, Digital Grower Ltd (DGL IT), alongside our OVC/TVC commercial creative collaboration.',
  statementBn:
    'MoveOn Digital-ও আমাদের এজেন্সি Digital Grower Ltd (DGL IT)-এর কাছ থেকে পূর্ণাঙ্গ ডিজিটাল সার্ভিস গ্রহণ করেছে।',
  servicesUsed: [
    'Digital Marketing 360',
    'OVC / TVC Commercial Support',
    'Media Buying & Creative Strategy',
  ],
};



