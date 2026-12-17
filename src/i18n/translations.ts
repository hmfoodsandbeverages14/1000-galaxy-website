import type { LanguageCode, PageRoute } from '../types/site';

export interface LanguageMeta {
  code: LanguageCode;
  label: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'en', label: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'kn', label: 'Kannada', nativeName: 'ಕನ್ನಡ', dir: 'ltr' },
  { code: 'ur', label: 'Urdu', nativeName: 'اردو', dir: 'rtl' },
  { code: 'te', label: 'Telugu', nativeName: 'తెలుగు', dir: 'ltr' },
];

export interface UiDictionary {
  nav: {
    home: string;
    about: string;
    products: string;
    quality: string;
    infrastructure: string;
    whyChoose: string;
    branches: string;
    faq: string;
    contact: string;
    enquiry: string;
    privacy: string;
    terms: string;
    businessEnquiryCta: string;
  };
  common: {
    languageLabel: string;
    exploreProducts: string;
    contactUs: string;
    requestEnquiry: string;
    viewFaq: string;
    enquirePack: string;
    getDirections: string;
    readStory: string;
    viewAll: string;
    installApp: string;
    offlineNotice: string;
    illustrativeNote: string;
    openInMaps: string;
  };
  home: {
    heroEyebrow: string;
    heroHeadline: string;
    heroSubheadline: string;
    pillarIdentityLabel: string;
    pillarIdentityVal: string;
    pillarReserveLabel: string;
    pillarReserveVal: string;
    pillarChannelsLabel: string;
    pillarChannelsVal: string;
    pillarQualityLabel: string;
    pillarQualityVal: string;
    productsEyebrow: string;
    productsTitle: string;
    aboutEyebrow: string;
    whyEyebrow: string;
    whyTitle: string;
    card1Title: string;
    card1Body: string;
    card2Title: string;
    card2Body: string;
    card3Title: string;
    card3Body: string;
    card4Title: string;
    card4Body: string;
    galleryEyebrow: string;
    galleryTitle: string;
    locationEyebrow: string;
    locationTitle: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaBody: string;
  };
  products: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterBlue: string;
    filterGold: string;
    filterBulk: string;
    packSizeLabel: string;
    packagingLabel: string;
    availabilityLabel: string;
    specPending: string;
    ctaTitle: string;
    ctaBody: string;
    availabilityMap: Record<
      'available-on-enquiry' | 'in-stock' | 'seasonal' | 'out-of-stock',
      string
    >;
  };
  about: {
    eyebrow: string;
    philosophyTitle: string;
    visionTitle: string;
    missionTitle: string;
    valuesTitle: string;
  };
  quality: {
    eyebrow: string;
    title: string;
    complianceTitle: string;
    docsTitle: string;
    docsEmpty: string;
    faqsTitle: string;
  };
  infrastructure: {
    eyebrow: string;
    title: string;
  };
  whyChoose: {
    eyebrow: string;
    title: string;
  };
  branches: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyBody: string;
    hoursLabel: string;
    phoneLabel: string;
    emailLabel: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    categories: Record<'products' | 'quality' | 'business' | 'orders', string>;
    noResults: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directDeskNote: string;
  };
  enquiry: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formTitle: string;
    nameLabel: string;
    businessLabel: string;
    phoneLabel: string;
    whatsappNumberLabel: string;
    emailLabel: string;
    cityLabel: string;
    stateLabel: string;
    categoryLabel: string;
    productReqLabel: string;
    bottleSizeLabel: string;
    volumeLabel: string;
    packagingLabel: string;
    messageLabel: string;
    submitBtn: string;
    copyBtn: string;
    copiedBtn: string;
    whatsappBtn: string;
    emailBtn: string;
    callBtn: string;
  };
  footer: {
    brandSection: string;
    supportSection: string;
    deskSection: string;
    deskFallbackNote: string;
    contentSettings: string;
  };
  seo: Record<PageRoute, { title: string; description: string }>;
}

const EN_DICT: UiDictionary = {
  nav: {
    home: 'Home',
    about: 'About Us',
    products: 'Our Products',
    quality: 'Quality & Hygiene',
    infrastructure: 'Our Infrastructure',
    whyChoose: 'Why Choose 1000 GALAXY?',
    branches: 'Branches',
    faq: 'FAQ',
    contact: 'Contact Us',
    enquiry: 'Request a Business Enquiry',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    businessEnquiryCta: 'Business Enquiry',
  },
  common: {
    languageLabel: 'Language',
    exploreProducts: 'Explore Products',
    contactUs: 'Contact Us',
    requestEnquiry: 'Request Business Enquiry',
    viewFaq: 'View FAQ',
    enquirePack: 'Enquire About This Pack',
    getDirections: 'Get Directions',
    readStory: 'Read Our Story',
    viewAll: 'View Full Catalogue',
    installApp: 'Install App',
    offlineNotice: 'Offline mode — showing cached website pages.',
    illustrativeNote:
      'Illustrative visual representation. Verified company facility details are published only when configured.',
    openInMaps: 'Open in Google Maps',
  },
  home: {
    heroEyebrow: 'Official Packaged Drinking Water',
    heroHeadline: 'Pure Water. Trusted Quality. 1000 Galaxy.',
    heroSubheadline:
      'Packaged drinking water built around disciplined hygiene, crisp blue-and-white signature packs, and our distinguished black-and-gold presentation for retail, hospitality, and enterprise supply.',
    pillarIdentityLabel: 'Signature Range',
    pillarIdentityVal: 'Blue & White Series',
    pillarReserveLabel: 'Hospitality Concept',
    pillarReserveVal: 'Black & Gold Edition',
    pillarChannelsLabel: 'Supply Channels',
    pillarChannelsVal: 'Retail, Events & Bulk',
    pillarQualityLabel: 'Standards Focus',
    pillarQualityVal: 'Hygiene & Verified Docs',
    productsEyebrow: 'Product Catalogue',
    productsTitle: 'Signature Hydration Formats',
    aboutEyebrow: 'About 1000 GALAXY',
    whyEyebrow: 'Infrastructure & Partnership',
    whyTitle: 'Why Retailers, Hospitality & Businesses Choose 1000 GALAXY',
    card1Title: 'Distinctive Shelf Identity',
    card1Body:
      'Clean blue-and-white daily packs alongside the Black & Gold concept for premium hospitality tables.',
    card2Title: 'Hygiene-First Process',
    card2Body:
      'Structured around sanitary handling, tamper-evident sealing, and transparent compliance records.',
    card3Title: 'Structured Bottling Flow',
    card3Body:
      'Dedicated rinsing, filling, capping, and protected staging stages for consistent supply readiness.',
    card4Title: 'Direct Trade Enquiries',
    card4Body:
      'Streamlined enquiry desk for distributors, retail counters, hotels, and corporate events.',
    galleryEyebrow: 'Factory & Facility Documentation',
    galleryTitle: '1000 GALAXY Manufacturing & Quality Galleries',
    locationEyebrow: 'Plant Location · Kalaburagi',
    locationTitle: 'Visit Our Packaging Plant in Kapnoor Industrial Area',
    ctaEyebrow: 'Trade, Retail & Hospitality Enquiries',
    ctaTitle: 'Ready to source 1000 GALAXY packaged drinking water?',
    ctaBody:
      'Share your city, pack preferences, and estimated volume through our business enquiry desk.',
  },
  products: {
    eyebrow: 'Our Products',
    title: '1000 GALAXY Product Catalogue',
    subtitle:
      'Explore our Blue & White Signature series, Black & Gold Reserve Label concept, and bulk formats. Detailed specifications are updated centrally as verified product data is added.',
    filterAll: 'All Packs',
    filterBlue: 'Blue & White',
    filterGold: 'Black & Gold',
    filterBulk: 'Bulk Supply',
    packSizeLabel: 'Pack Size',
    packagingLabel: 'Packaging',
    availabilityLabel: 'Availability',
    specPending: 'Confirmed on enquiry',
    ctaTitle: 'Need wholesale pricing or pack availability for your city?',
    ctaBody:
      'Share your expected order volume and preferred edition through our business enquiry desk.',
    availabilityMap: {
      'available-on-enquiry': 'Available on Enquiry',
      'in-stock': 'In Stock',
      seasonal: 'Seasonal / Made to Order',
      'out-of-stock': 'Currently Unavailable',
    },
  },
  about: {
    eyebrow: 'About Us',
    philosophyTitle: 'Brand Philosophy',
    visionTitle: 'Our Vision',
    missionTitle: 'Our Mission',
    valuesTitle: 'Core Principles',
  },
  quality: {
    eyebrow: 'Quality & Hygiene',
    title: 'Disciplined Hygiene at Every Stage of Bottling',
    complianceTitle: 'Verified Compliance & Regulatory Records',
    docsTitle: 'Supply & Compliance Documents',
    docsEmpty:
      'Authorized compliance certificates and downloadable laboratory summaries will appear here once uploaded by the business administrator.',
    faqsTitle: 'Quality & Hygiene Questions',
  },
  infrastructure: {
    eyebrow: 'Our Infrastructure',
    title: 'Cleanroom-Inspired Bottling & Dispatch Architecture',
  },
  whyChoose: {
    eyebrow: 'Why Choose 1000 GALAXY?',
    title: 'Designed for Trust on the Shelf and Reliability in Supply',
  },
  branches: {
    eyebrow: 'Branches & Locations',
    title: '1000 GALAXY Branches & Supply Points',
    subtitle:
      'Verified branch locations, business hours, and map directions maintained in centralized business settings.',
    emptyTitle: 'Branch directory awaiting verified listings',
    emptyBody:
      'Verified branch addresses and map coordinates will appear here once added by the administrator. Please submit an enquiry with your city to confirm supply coverage.',
    hoursLabel: 'Hours',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
  },
  faq: {
    eyebrow: 'Frequently Asked Questions',
    title: 'Common Questions About 1000 GALAXY',
    subtitle:
      'Browse categorized answers regarding packaging editions, quality practices, and business enquiries.',
    searchPlaceholder: 'Search questions...',
    allCategories: 'All Topics',
    categories: {
      products: 'Products & Packaging',
      quality: 'Quality & Hygiene',
      business: 'Business & Supply',
      orders: 'Coverage & Enquiries',
    },
    noResults:
      'No matching questions found. Try another keyword or submit an enquiry.',
  },
  contact: {
    eyebrow: 'Contact Us',
    title: 'Connect With 1000 GALAXY',
    subtitle:
      'Reach our business desk for retail distribution, hospitality supply, and general enquiries.',
    directDeskNote:
      'Official phone, WhatsApp, and email channels appear automatically as verified details are saved in business settings.',
  },
  enquiry: {
    eyebrow: 'Request a Business Enquiry',
    title: 'Submit Your Packaged Drinking Water Enquiry',
    subtitle:
      'Share your organization, city, estimated volume, and packaging interest to initiate a business conversation.',
    formTitle: 'Business & Customer Enquiry Form',
    nameLabel: 'Full Name',
    businessLabel: 'Business / Organization',
    phoneLabel: 'Mobile Number',
    whatsappNumberLabel: 'WhatsApp Number (Optional)',
    emailLabel: 'Email Address',
    cityLabel: 'City',
    stateLabel: 'State',
    categoryLabel: 'Business Type',
    productReqLabel: 'Interested Product',
    bottleSizeLabel: 'Bottle Size',
    volumeLabel: 'Required Quantity / Estimated Volume',
    packagingLabel: 'Preferred Packaging',
    messageLabel: 'Message & Delivery Notes',
    submitBtn: 'Submit Enquiry',
    copyBtn: 'Copy Enquiry Text',
    copiedBtn: 'Copied',
    whatsappBtn: 'Send via WhatsApp',
    emailBtn: 'Send via Email',
    callBtn: 'Call Official Desk',
  },
  footer: {
    brandSection: 'Brand & Standards',
    supportSection: 'Enquiries & Information',
    deskSection: 'Official Business Desk',
    deskFallbackNote:
      'Use our Business Enquiry page to connect with our team for trade, retail, or event supply.',
    contentSettings: 'Admin Console',
  },
  seo: {
    '/': {
      title: '1000 GALAXY — Pure Water. Trusted Quality.',
      description:
        'Official 1000 GALAXY Packaged Drinking Water site. Explore Blue & White packs, Black & Gold reserve edition, hygiene practices, and trade enquiries.',
    },
    '/about': {
      title: 'About Us — 1000 GALAXY Packaged Drinking Water',
      description:
        'Learn about the 1000 GALAXY packaged drinking water brand philosophy, vision, mission, core values, and commitment to transparent trade partnerships.',
    },
    '/products': {
      title: 'Our Products — 1000 GALAXY Water Catalogue',
      description:
        'Explore 1000 GALAXY packaged drinking water collections across Blue & White Signature, Black & Gold Reserve Edition, and bulk commercial supply packs.',
    },
    '/quality': {
      title: 'Quality & Hygiene — 1000 GALAXY',
      description:
        'Discover 1000 GALAXY multi-stage purification, sanitary bottling practices, tamper-evident sealing, and verified compliance documentation records.',
    },
    '/infrastructure': {
      title: 'Our Infrastructure — 1000 GALAXY Bottling & Dispatch',
      description:
        'Overview of 1000 GALAXY water reception, purification workflow, automated rinsing, filling, capping, labeling, and cleanroom-inspired dispatch bays.',
    },
    '/why-choose-us': {
      title: 'Why Choose 1000 GALAXY? — Official Water Partner',
      description:
        'Discover why retail stores, hospitality venues, event planners, and enterprise buyers partner with 1000 GALAXY for packaged drinking water supply.',
    },
    '/branches': {
      title: 'Branches & Locations — 1000 GALAXY',
      description:
        'Find verified 1000 GALAXY packaged drinking water branches, operating hours, service coverage, interactive map previews, and Google Maps directions.',
    },
    '/faq': {
      title: 'FAQ — 1000 GALAXY Packaged Drinking Water',
      description:
        'Search categorized answers about 1000 GALAXY packaged drinking water editions, hygiene stages, compliance records, coverage, and business enquiries.',
    },
    '/contact': {
      title: 'Contact Us — 1000 GALAXY',
      description:
        'Connect with the 1000 GALAXY packaged drinking water official business desk for retail distribution, hospitality supply, and verified branch contacts.',
    },
    '/enquiry': {
      title: 'Request a Business Enquiry — 1000 GALAXY',
      description:
        'Submit a retail, distributor, hospitality, or corporate bulk enquiry for 1000 GALAXY packaged drinking water with direct trade channel preparation.',
    },
    '/privacy-policy': {
      title: 'Privacy Policy — 1000 GALAXY',
      description:
        'Read the 1000 GALAXY Privacy Policy detailing how customer enquiry inputs, language settings, and messaging handoffs are handled transparently.',
    },
    '/terms': {
      title: 'Terms & Conditions — 1000 GALAXY',
      description:
        'Review the 1000 GALAXY website Terms & Conditions governing informational product displays, brand assets, illustrative visuals, and business enquiries.',
    },
    '/admin': {
      title: 'Admin Dashboard — 1000 GALAXY',
      description:
        'Manage 1000 GALAXY website configuration, product catalogue, branch directory, quality documents, and enquiry logs in browser storage.',
    },
  },
};

const HI_DICT: UiDictionary = {
  nav: {
    home: 'होम',
    about: 'हमारे बारे में',
    products: 'उत्पाद',
    quality: 'गुणवत्ता और स्वच्छता',
    infrastructure: 'अवसंरचना',
    whyChoose: '1000 GALAXY क्यों चुनें?',
    branches: 'शाखाएँ',
    faq: 'सामान्य प्रश्न',
    contact: 'संपर्क करें',
    enquiry: 'व्यापारिक पूछताछ',
    privacy: 'गोपनीयता नीति',
    terms: 'नियम और शर्तें',
    businessEnquiryCta: 'व्यापारिक पूछताछ',
  },
  common: {
    languageLabel: 'भाषा',
    exploreProducts: 'उत्पाद देखें',
    contactUs: 'संपर्क करें',
    requestEnquiry: 'व्यापारिक पूछताछ भेजें',
    viewFaq: 'प्रश्न देखें',
    enquirePack: 'इस पैक के लिए पूछताछ करें',
    getDirections: 'दिशा-निर्देश देखें',
    readStory: 'हमारी कहानी पढ़ें',
    viewAll: 'पूरा कैटलॉग देखें',
    installApp: 'ऐप इंस्टॉल करें',
    offlineNotice: 'ऑफ़लाइन मोड — सहेजे गए पृष्ठ दिखाए जा रहे हैं।',
    illustrativeNote:
      'उदाहरणात्मक दृश्य। सत्यापित सुविधा विवरण केवल अधिकृत सेटिंग्स के बाद प्रदर्शित होते हैं।',
    openInMaps: 'Google Maps में खोलें',
  },
  home: {
    heroEyebrow: 'आधिकारिक पैकेज्ड ड्रिंकिंग वॉटर',
    heroHeadline: 'शुद्ध जल। विश्वसनीय गुणवत्ता। 1000 GALAXY।',
    heroSubheadline:
      'खुदरा, हॉस्पिटैलिटी और कॉर्पोरेट आपूर्ति के लिए अनुशासित स्वच्छता, नीले-सफ़ेद सिग्नेचर पैक और ब्लैक-गोल्ड प्रीमियम प्रस्तुति के साथ पैकेज्ड ड्रिंकिंग वॉटर।',
    pillarIdentityLabel: 'सिग्नेचर रेंज',
    pillarIdentityVal: 'ब्लू एंड व्हाइट सीरीज़',
    pillarReserveLabel: 'हॉस्पिटैलिटी कॉन्सेप्ट',
    pillarReserveVal: 'ब्लैक एंड गोल्ड एडिशन',
    pillarChannelsLabel: 'आपूर्ति माध्यम',
    pillarChannelsVal: 'खुदरा, इवेंट्स और थोक',
    pillarQualityLabel: 'गुणवत्ता केंद्र',
    pillarQualityVal: 'स्वच्छता और सत्यापित दस्तावेज़',
    productsEyebrow: 'उत्पाद सूची',
    productsTitle: 'प्रमुख हाइड्रेशन पैक',
    aboutEyebrow: '1000 GALAXY परिचय',
    whyEyebrow: 'अवसंरचना और साझेदारी',
    whyTitle: 'खुदरा विक्रेता और व्यवसाय 1000 GALAXY को क्यों चुनते हैं',
    card1Title: 'विशिष्ट ब्रांड पहचान',
    card1Body:
      'दैनिक खुदरा बिक्री के लिए ब्लू एंड व्हाइट पैक और प्रीमियम हॉस्पिटैलिटी के लिए ब्लैक एंड गोल्ड एडिशन।',
    card2Title: 'स्वच्छता-प्रथम प्रक्रिया',
    card2Body:
      'सुरक्षित हैंडलिंग, टैम्पर-एविडेंट सीलिंग और पारदर्शी अनुपालन अभिलेखों पर आधारित।',
    card3Title: 'व्यवस्थित बॉटलिंग प्रवाह',
    card3Body:
      'निश्चित आपूर्ति तैयारी के लिए समर्पित रिंसिंग, फिलिंग, कैपिंग और सुरक्षित स्टेजिंग चरण।',
    card4Title: 'प्रत्यक्ष व्यापारिक पूछताछ',
    card4Body:
      'वितरकों, खुदरा दुकानों, होटलों और कॉर्पोरेट आयोजनों के लिए सरल पूछताछ व्यवस्था।',
    galleryEyebrow: 'फ़ैक्टरी एवं गुणवत्ता गैलरी',
    galleryTitle: '1000 GALAXY विनिर्माण एवं गुणवत्ता दीर्घा',
    locationEyebrow: 'प्लांट स्थान · कलबुरगी',
    locationTitle: 'कपनूर इंडस्ट्रियल एरिया स्थित हमारा पैकेजिंग प्लांट',
    ctaEyebrow: 'व्यापारिक, खुदरा और इवेंट पूछताछ',
    ctaTitle: 'क्या आप 1000 GALAXY पैकेज्ड ड्रिंकिंग वॉटर की आपूर्ति चाहते हैं?',
    ctaBody:
      'हमारे व्यापारिक पूछताछ डेस्क के माध्यम से अपना शहर, पैक आवश्यकता और अनुमानित मात्रा साझा करें।',
  },
  products: {
    eyebrow: 'हमारे उत्पाद',
    title: '1000 GALAXY उत्पाद सूची',
    subtitle:
      'ब्लू एंड व्हाइट सिग्नेचर सीरीज़, ब्लैक एंड गोल्ड रिज़र्व कॉन्सेप्ट और थोक पैक देखें। सत्यापित डेटा जुड़ने पर विवरण अपडेट किए जाते हैं।',
    filterAll: 'सभी पैक',
    filterBlue: 'ब्लू एंड व्हाइट',
    filterGold: 'ब्लैक एंड गोल्ड',
    filterBulk: 'थोक आपूर्ति',
    packSizeLabel: 'पैक आकार',
    packagingLabel: 'पैकेजिंग',
    availabilityLabel: 'उपलब्धता',
    specPending: 'पूछताछ पर पुष्टि',
    ctaTitle: 'अपने शहर के लिए थोक मूल्य या पैक उपलब्धता जानना चाहते हैं?',
    ctaBody:
      'हमारे व्यापारिक पूछताछ डेस्क के माध्यम से अपनी अपेक्षित मात्रा और पसंदीदा पैक साझा करें।',
    availabilityMap: {
      'available-on-enquiry': 'पूछताछ पर उपलब्ध',
      'in-stock': 'उपलब्ध',
      seasonal: 'ऑर्डर पर उपलब्ध',
      'out-of-stock': 'फिलहाल अनुपलब्ध',
    },
  },
  about: {
    eyebrow: 'हमारे बारे में',
    philosophyTitle: 'ब्रांड दर्शन',
    visionTitle: 'हमारा दृष्टिकोण',
    missionTitle: 'हमारा उद्देश्य',
    valuesTitle: 'मुख्य सिद्धांत',
  },
  quality: {
    eyebrow: 'गुणवत्ता और स्वच्छता',
    title: 'बॉटलिंग के हर चरण में अनुशासित स्वच्छता',
    complianceTitle: 'सत्यापित अनुपालन और नियामक अभिलेख',
    docsTitle: 'आपूर्ति और अनुपालन दस्तावेज़',
    docsEmpty:
      'प्रशासक द्वारा अपलोड किए जाने के बाद अधिकृत प्रमाणपत्र और प्रयोगशाला सारांश यहाँ दिखाई देंगे।',
    faqsTitle: 'गुणवत्ता और स्वच्छता संबंधी प्रश्न',
  },
  infrastructure: {
    eyebrow: 'हमारी अवसंरचना',
    title: 'स्वच्छ बॉटलिंग और डिस्पैच संरचना',
  },
  whyChoose: {
    eyebrow: '1000 GALAXY क्यों चुनें?',
    title: 'भरोसेमंद प्रस्तुति और निरंतर आपूर्ति के लिए निर्मित',
  },
  branches: {
    eyebrow: 'शाखाएँ और स्थान',
    title: '1000 GALAXY शाखाएँ और आपूर्ति केंद्र',
    subtitle: 'सत्यापित शाखा पते, कार्य समय और मानचित्र दिशा-निर्देश।',
    emptyTitle: 'शाखा सूची अपडेट की जा रही है',
    emptyBody:
      'प्रशासक द्वारा जोड़े जाने पर सत्यापित शाखा पते और निर्देशांक यहाँ दिखाई देंगे। अपने शहर की जानकारी के लिए पूछताछ सबमिट करें।',
    hoursLabel: 'समय',
    phoneLabel: 'फ़ोन',
    emailLabel: 'ईमेल',
  },
  faq: {
    eyebrow: 'सामान्य प्रश्न',
    title: '1000 GALAXY के बारे में अक्सर पूछे जाने वाले प्रश्न',
    subtitle: 'पैकेजिंग, गुणवत्ता और व्यापारिक पूछताछ से जुड़े उत्तर देखें।',
    searchPlaceholder: 'प्रश्न खोजें...',
    allCategories: 'सभी विषय',
    categories: {
      products: 'उत्पाद और पैकेजिंग',
      quality: 'गुणवत्ता और स्वच्छता',
      business: 'व्यापार और आपूर्ति',
      orders: 'क्षेत्र और पूछताछ',
    },
    noResults: 'कोई मिलता प्रश्न नहीं मिला। कृपया अन्य शब्द आज़माएँ।',
  },
  contact: {
    eyebrow: 'संपर्क करें',
    title: '1000 GALAXY से जुड़ें',
    subtitle:
      'खुदरा वितरण, हॉस्पिटैलिटी आपूर्ति और सामान्य पूछताछ के लिए हमारे व्यापारिक डेस्क से संपर्क करें।',
    directDeskNote:
      'सत्यापित फ़ोन, WhatsApp और ईमेल विवरण व्यवसाय सेटिंग्स में सहेजे जाने पर यहाँ स्वतः दिखेंगे।',
  },
  enquiry: {
    eyebrow: 'व्यापारिक पूछताछ',
    title: 'पैकेज्ड ड्रिंकिंग वॉटर पूछताछ भेजें',
    subtitle:
      'व्यवसाय संवाद शुरू करने के लिए अपनी संस्था, शहर, अनुमानित मात्रा और पैक पसंद साझा करें।',
    formTitle: 'ग्राहक और व्यापारिक पूछताछ फ़ॉर्म',
    nameLabel: 'पूरा नाम',
    businessLabel: 'व्यवसाय / संस्था का नाम',
    phoneLabel: 'मोबाइल नंबर',
    whatsappNumberLabel: 'WhatsApp नंबर (वैकल्पिक)',
    emailLabel: 'ईमेल पता',
    cityLabel: 'शहर',
    stateLabel: 'राज्य',
    categoryLabel: 'व्यवसाय प्रकार',
    productReqLabel: 'रुचि वाला उत्पाद',
    bottleSizeLabel: 'बोतल का आकार',
    volumeLabel: 'अपेक्षित मात्रा / अनुमानित वॉल्यूम',
    packagingLabel: 'पसंदीदा पैकेजिंग',
    messageLabel: 'संदेश और विवरण',
    submitBtn: 'पूछताछ सबमिट करें',
    copyBtn: 'संदेश कॉपी करें',
    copiedBtn: 'कॉपी हो गया',
    whatsappBtn: 'WhatsApp पर भेजें',
    emailBtn: 'ईमेल द्वारा भेजें',
    callBtn: 'कॉल करें',
  },
  footer: {
    brandSection: 'ब्रांड और मानक',
    supportSection: 'पूछताछ और जानकारी',
    deskSection: 'आधिकारिक व्यवसाय डेस्क',
    deskFallbackNote:
      'व्यापार, खुदरा या इवेंट आपूर्ति के लिए हमारे पूछताछ पृष्ठ का उपयोग करें।',
    contentSettings: 'एडमिन कंसोल',
  },
  seo: {
    '/': {
      title: '1000 GALAXY — शुद्ध जल। विश्वसनीय गुणवत्ता।',
      description:
        '1000 GALAXY पैकेज्ड ड्रिंकिंग वॉटर की आधिकारिक वेबसाइट। ब्लू एंड व्हाइट, ब्लैक एंड गोल्ड एडिशन और व्यापारिक पूछताछ देखें।',
    },
    '/about': {
      title: 'हमारे बारे में — 1000 GALAXY',
      description:
        '1000 GALAXY ब्रांड दर्शन, दृष्टिकोण, उद्देश्य और स्वच्छ पैकेज्ड ड्रिंकिंग वॉटर मानकों के बारे में जानें।',
    },
    '/products': {
      title: 'उत्पाद सूची — 1000 GALAXY',
      description:
        '1000 GALAXY ब्लू एंड व्हाइट सिग्नेचर, ब्लैक एंड गोल्ड एडिशन और थोक पैकेज्ड वॉटर प्रारूप देखें।',
    },
    '/quality': {
      title: 'गुणवत्ता और स्वच्छता — 1000 GALAXY',
      description:
        '1000 GALAXY के शुद्धिकरण चरण, स्वच्छ बॉटलिंग प्रक्रिया और सत्यापित अनुपालन अभिलेखों की जानकारी लें।',
    },
    '/infrastructure': {
      title: 'हमारी अवसंरचना — 1000 GALAXY',
      description:
        'कच्चे पानी के संग्रहण, शुद्धिकरण, रिंसिंग, फिलिंग, कैपिंग और डिस्पैच व्यवस्था की रूपरेखा देखें।',
    },
    '/why-choose-us': {
      title: '1000 GALAXY क्यों चुनें?',
      description:
        'जानिए खुदरा विक्रेता, होटल और कॉर्पोरेट खरीदार 1000 GALAXY पैकेज्ड ड्रिंकिंग वॉटर क्यों चुनते हैं।',
    },
    '/branches': {
      title: 'शाखाएँ — 1000 GALAXY',
      description:
        '1000 GALAXY की सत्यापित शाखाएँ, कार्य समय और मानचित्र दिशा-निर्देश देखें।',
    },
    '/faq': {
      title: 'सामान्य प्रश्न — 1000 GALAXY',
      description:
        '1000 GALAXY उत्पाद, गुणवत्ता और व्यापारिक पूछताछ से जुड़े सामान्य प्रश्नों के उत्तर खोजें।',
    },
    '/contact': {
      title: 'संपर्क करें — 1000 GALAXY',
      description:
        'खुदरा वितरण और व्यापारिक आपूर्ति के लिए 1000 GALAXY डेस्क से संपर्क करें।',
    },
    '/enquiry': {
      title: 'व्यापारिक पूछताछ — 1000 GALAXY',
      description:
        '1000 GALAXY पैकेज्ड ड्रिंकिंग वॉटर के लिए खुदरा, वितरण या कॉर्पोरेट पूछताछ भेजें।',
    },
    '/privacy-policy': {
      title: 'गोपनीयता नीति — 1000 GALAXY',
      description: '1000 GALAXY की पूछताछ डेटा और गोपनीयता नीति पढ़ें।',
    },
    '/terms': {
      title: 'नियम और शर्तें — 1000 GALAXY',
      description: '1000 GALAXY वेबसाइट उपयोग के सामान्य नियम और शर्तें देखें।',
    },
    '/admin': EN_DICT.seo['/admin'],
  },
};

const KN_DICT: UiDictionary = {
  nav: {
    home: 'ಮುಖಪುಟ',
    about: 'ನಮ್ಮ ಬಗ್ಗೆ',
    products: 'ಉತ್ಪನ್ನಗಳು',
    quality: 'ಗುಣಮಟ್ಟ ಮತ್ತು ನೈರ್ಮಲ್ಯ',
    infrastructure: 'ಮೂಲಸೌಕರ್ಯ',
    whyChoose: '1000 GALAXY ಏಕೆ?',
    branches: 'ಶಾಖೆಗಳು',
    faq: 'ಪ್ರಶ್ನೋತ್ತರ',
    contact: 'ಸಂಪರ್ಕಿಸಿ',
    enquiry: 'ವ್ಯಾಪಾರ ವಿಚಾರಣೆ',
    privacy: 'ಗೌಪ್ಯತಾ ನೀತಿ',
    terms: 'ನಿಯಮಗಳು',
    businessEnquiryCta: 'ವ್ಯಾಪಾರ ವಿಚಾರಣೆ',
  },
  common: {
    languageLabel: 'ಭಾಷೆ',
    exploreProducts: 'ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ',
    contactUs: 'ಸಂಪರ್ಕಿಸಿ',
    requestEnquiry: 'ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ',
    viewFaq: 'ಪ್ರಶ್ನೋತ್ತರ ನೋಡಿ',
    enquirePack: 'ಈ ಪ್ಯಾಕ್ ಬಗ್ಗೆ ವಿಚಾರಿಸಿ',
    getDirections: 'ಮಾರ್ಗಸೂಚಿ ಪಡೆಯಿರಿ',
    readStory: 'ನಮ್ಮ ಕಥೆ ಓದಿ',
    viewAll: 'ಪೂರ್ಣ ಕ್ಯಾಟಲಾಗ್ ನೋಡಿ',
    installApp: 'ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ',
    offlineNotice: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್ — ಉಳಿಸಿದ ಪುಟಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
    illustrativeNote:
      'ಉದಾಹರಣಾ ಚಿತ್ರ. ದೃಢೀಕೃತ ಕಂಪನಿ ವಿವರಗಳನ್ನು ಸೆಟ್ಟಿಂಗ್ಸ್ ಮೂಲಕ ಮಾತ್ರ ಪ್ರಕಟಿಸಲಾಗುತ್ತದೆ.',
    openInMaps: 'Google Maps ನಲ್ಲಿ ತೆರೆಯಿರಿ',
  },
  home: {
    heroEyebrow: 'ಅಧಿಕೃತ ಪ್ಯಾಕೇಜ್ಡ್ ಕುಡಿಯುವ ನೀರು',
    heroHeadline: 'ಶುದ್ಧ ನೀರು. ನಂಬಿಕೆಯ ಗುಣಮಟ್ಟ. 1000 GALAXY.',
    heroSubheadline:
      'ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರ, ಆತಿಥ್ಯ ಮತ್ತು ವಾಣಿಜ್ಯ ಪೂರೈಕೆಗಾಗಿ ಶಿಸ್ತುಬದ್ಧ ನೈರ್ಮಲ್ಯ, ನೀಲಿ-ಬಿಳಿ ಸಿಗ್ನೇಚರ್ ಪ್ಯಾಕ್‌ಗಳು ಹಾಗೂ ಬ್ಲ್ಯಾಕ್-ಗೋಲ್ಡ್ ವಿಶೇಷ ವಿನ್ಯಾಸದ ಪ್ಯಾಕೇಜ್ಡ್ ಕುಡಿಯುವ ನೀರು.',
    pillarIdentityLabel: 'ಸಿಗ್ನೇಚರ್ ಶ್ರೇಣಿ',
    pillarIdentityVal: 'ಬ್ಲೂ & ವೈಟ್ ಸೀರೀಸ್',
    pillarReserveLabel: 'ಆತಿಥ್ಯ ವಿಶೇಷ',
    pillarReserveVal: 'ಬ್ಲ್ಯಾಕ್ & ಗೋಲ್ಡ್ ಎಡಿಷನ್',
    pillarChannelsLabel: 'ಪೂರೈಕೆ ಕ್ಷೇತ್ರಗಳು',
    pillarChannelsVal: 'ಚಿಲ್ಲರೆ, ಕಾರ್ಯಕ್ರಮ & ಬಲ್ಕ್',
    pillarQualityLabel: 'ಗುಣಮಟ್ಟದ ಗಮನ',
    pillarQualityVal: 'ನೈರ್ಮಲ್ಯ & ದಾಖಲೆಗಳು',
    productsEyebrow: 'ಉತ್ಪನ್ನ ಪಟ್ಟಿ',
    productsTitle: 'ಪ್ರಮುಖ ಪ್ಯಾಕೇಜಿಂಗ್ ಶ್ರೇಣಿ',
    aboutEyebrow: '1000 GALAXY ಪರಿಚಯ',
    whyEyebrow: 'ಮೂಲಸೌಕರ್ಯ ಮತ್ತು ಪಾಲುದಾರಿಕೆ',
    whyTitle: 'ವ್ಯಾಪಾರಿಗಳು ಮತ್ತು ಸಂಸ್ಥೆಗಳು 1000 GALAXY ಅನ್ನು ಏಕೆ ಆಯ್ಕೆ ಮಾಡುತ್ತವೆ',
    card1Title: 'ವಿಶಿಷ್ಟ ಬ್ರ್ಯಾಂಡ್ ಗುರುತು',
    card1Body:
      'ದೈನಂದಿನ ಮಾರಾಟಕ್ಕಾಗಿ ನೀಲಿ-ಬಿಳಿ ಪ್ಯಾಕ್‌ಗಳು ಮತ್ತು ಆತಿಥ್ಯಕ್ಕಾಗಿ ಬ್ಲ್ಯಾಕ್ & ಗೋಲ್ಡ್ ಎಡಿಷನ್.',
    card2Title: 'ನೈರ್ಮಲ್ಯ-ಪ್ರಥಮ ಪ್ರಕ್ರಿಯೆ',
    card2Body:
      'ಶುಚಿ ನಿರ್ವಹಣೆ, ಟ್ಯಾಂಪರ್-ಎವಿಡೆಂಟ್ ಸೀಲಿಂಗ್ ಮತ್ತು ಪಾರದರ್ಶಕ ಗುಣಮಟ್ಟ ದಾಖಲೆಗಳು.',
    card3Title: 'ವ್ಯವಸ್ಥಿತ ಬಾಟ್ಲಿಂಗ್ ವಿಧಾನ',
    card3Body:
      'ನಿರಂತರ ಪೂರೈಕೆ ಸಿದ್ಧತೆಗಾಗಿ ಪ್ರತ್ಯೇಕ ರಿನ್ಸಿಂಗ್, ಫಿಲ್ಲಿಂಗ್, ಕ್ಯಾಪಿಂಗ್ ಮತ್ತು ಸಂಗ್ರಹಣೆ ಹಂತಗಳು.',
    card4Title: 'ನೇರ ವ್ಯಾಪಾರ ವಿಚಾರಣೆ',
    card4Body:
      'ವಿತರಕರು, ಚಿಲ್ಲರೆ ಮಳಿಗೆಗಳು, ಹೋಟೆಲ್‌ಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳಿಗಾಗಿ ಸರಳ ವಿಚಾರಣಾ ಕೇಂದ್ರ.',
    galleryEyebrow: 'ಕಾರ್ಖಾನೆ ಮತ್ತು ಗುಣಮಟ್ಟ ಗ್ಯಾಲರಿ',
    galleryTitle: '1000 GALAXY ಉತ್ಪಾದನೆ ಮತ್ತು ಗುಣಮಟ್ಟ ಗ್ಯಾಲರಿಗಳು',
    locationEyebrow: 'ಘಟಕದ ವಿಳಾಸ · ಕಲಬುರಗಿ',
    locationTitle: 'ಕಪನೂರ್ ಕೈಗಾರಿಕಾ ಪ್ರದೇಶದಲ್ಲಿನ ನಮ್ಮ ಘಟಕಕ್ಕೆ ಭೇಟಿ ನೀಡಿ',
    ctaEyebrow: 'ವ್ಯಾಪಾರ ಮತ್ತು ಸಗಟು ವಿಚಾರಣೆ',
    ctaTitle: '1000 GALAXY ಪ್ಯಾಕೇಜ್ಡ್ ಕುಡಿಯುವ ನೀರನ್ನು ಪಡೆಯಲು ಸಿದ್ಧರಿದ್ದೀರಾ?',
    ctaBody: 'ನಿಮ್ಮ ನಗರ, ಪ್ಯಾಕ್ ಆಯ್ಕೆ ಮತ್ತು ಅಂದಾಜು ಪ್ರಮಾಣವನ್ನು ತಿಳಿಸಿ.',
  },
  products: {
    eyebrow: 'ನಮ್ಮ ಉತ್ಪನ್ನಗಳು',
    title: '1000 GALAXY ಉತ್ಪನ್ನ ಕ್ಯಾಟಲಾಗ್',
    subtitle:
      'ಬ್ಲೂ & ವೈಟ್ ಸಿಗ್ನೇಚರ್ ಸೀರೀಸ್, ಬ್ಲ್ಯಾಕ್ & ಗೋಲ್ಡ್ ಎಡಿಷನ್ ಮತ್ತು ಬಲ್ಕ್ ಪ್ಯಾಕ್‌ಗಳನ್ನು ನೋಡಿ.',
    filterAll: 'ಎಲ್ಲಾ ಪ್ಯಾಕ್‌ಗಳು',
    filterBlue: 'ಬ್ಲೂ & ವೈಟ್',
    filterGold: 'ಬ್ಲ್ಯಾಕ್ & ಗೋಲ್ಡ್',
    filterBulk: 'ಬಲ್ಕ್ ಪೂರೈಕೆ',
    packSizeLabel: 'ಪ್ಯಾಕ್ ಗಾತ್ರ',
    packagingLabel: 'ಪ್ಯಾಕೇಜಿಂಗ್',
    availabilityLabel: 'ಲಭ್ಯತೆ',
    specPending: 'ವಿಚಾರಣೆಯಲ್ಲಿ ದೃಢೀಕರಣ',
    ctaTitle: 'ನಿಮ್ಮ ನಗರಕ್ಕೆ ಸಗಟು ದರ ಅಥವಾ ಲಭ್ಯತೆ ಬೇಕೇ?',
    ctaBody: 'ನಿಮ್ಮ ಅಂದಾಜು ಪ್ರಮಾಣ ಮತ್ತು ಆದ್ಯತೆಯ ಆವೃತ್ತಿಯನ್ನು ವಿಚಾರಣಾ ಫಾರ್ಮ್ ಮೂಲಕ ತಿಳಿಸಿ.',
    availabilityMap: {
      'available-on-enquiry': 'ವಿಚಾರಣೆಯ ಮೇಲೆ ಲಭ್ಯ',
      'in-stock': 'ಲಭ್ಯವಿದೆ',
      seasonal: 'ಆರ್ಡರ್ ಆಧಾರಿತ',
      'out-of-stock': 'ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ',
    },
  },
  about: {
    eyebrow: 'ನಮ್ಮ ಬಗ್ಗೆ',
    philosophyTitle: 'ಬ್ರ್ಯಾಂಡ್ ತತ್ವಶಾಸ್ತ್ರ',
    visionTitle: 'ನಮ್ಮ ದೃಷ್ಟಿ',
    missionTitle: 'ನಮ್ಮ ಧ್ಯೇಯ',
    valuesTitle: 'ಮೂಲ ತತ್ವಗಳು',
  },
  quality: {
    eyebrow: 'ಗುಣಮಟ್ಟ ಮತ್ತು ನೈರ್ಮಲ್ಯ',
    title: 'ಬಾಟ್ಲಿಂಗ್‌ನ ಪ್ರತಿ ಹಂತದಲ್ಲೂ ಶಿಸ್ತುಬದ್ಧ ನೈರ್ಮಲ್ಯ',
    complianceTitle: 'ದೃಢೀಕೃತ ಅನುಸರಣೆ ಮತ್ತು ನಿಯಂತ್ರಣ ದಾಖಲೆಗಳು',
    docsTitle: 'ಪೂರೈಕೆ ಮತ್ತು ಅನುಸರಣೆ ದಾಖಲೆಗಳು',
    docsEmpty:
      'ಅಧಿಕೃತ ಪ್ರಮಾಣಪತ್ರಗಳು ಮತ್ತು ಪ್ರಯೋಗಾಲಯ ಸಾರಾಂಶಗಳನ್ನು ಸೇರಿಸಿದ ನಂತರ ಇಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗುತ್ತದೆ.',
    faqsTitle: 'ಗುಣಮಟ್ಟ ಮತ್ತು ನೈರ್ಮಲ್ಯ ಪ್ರಶ್ನೆಗಳು',
  },
  infrastructure: {
    eyebrow: 'ನಮ್ಮ ಮೂಲಸೌಕರ್ಯ',
    title: 'ಸ್ವಚ್ಛ ಬಾಟ್ಲಿಂಗ್ ಮತ್ತು ವಿತರಣಾ ವ್ಯವಸ್ಥೆ',
  },
  whyChoose: {
    eyebrow: '1000 GALAXY ಏಕೆ?',
    title: 'ವಿಶ್ವಾಸಾರ್ಹ ಗುಣಮಟ್ಟ ಮತ್ತು ನಿರಂತರ ಪೂರೈಕೆಗಾಗಿ ನಿರ್ಮಿತ',
  },
  branches: {
    eyebrow: 'ಶಾಖೆಗಳು ಮತ್ತು ಸ್ಥಳಗಳು',
    title: '1000 GALAXY ಶಾಖೆಗಳು ಮತ್ತು ಪೂರೈಕೆ ಕೇಂದ್ರಗಳು',
    subtitle: 'ದೃಢೀಕೃತ ಶಾಖೆಯ ವಿಳಾಸಗಳು, ಸಮಯ ಮತ್ತು ಮಾರ್ಗಸೂಚಿ ವಿವರಗಳು.',
    emptyTitle: 'ಶಾಖೆಗಳ ಪಟ್ಟಿ ನವೀಕರಣಗೊಳ್ಳುತ್ತಿದೆ',
    emptyBody:
      'ಶಾಖೆಯ ವಿವರಗಳನ್ನು ಸೇರಿಸಿದ ನಂತರ ಇಲ್ಲಿ ತೋರಿಸಲಾಗುತ್ತದೆ. ನಿಮ್ಮ ನಗರದ ಪೂರೈಕೆಗಾಗಿ ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ.',
    hoursLabel: 'ಸಮಯ',
    phoneLabel: 'ಫೋನ್',
    emailLabel: 'ಇಮೇಲ್',
  },
  faq: {
    eyebrow: 'ಪ್ರಶ್ನೋತ್ತರ',
    title: '1000 GALAXY ಕುರಿತ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು',
    subtitle: 'ಪ್ಯಾಕೇಜಿಂಗ್, ಗುಣಮಟ್ಟ ಮತ್ತು ವ್ಯಾಪಾರ ವಿಚಾರಣೆಗಳ ಉತ್ತರಗಳನ್ನು ನೋಡಿ.',
    searchPlaceholder: 'ಪ್ರಶ್ನೆಗಳನ್ನು ಹುಡುಕಿ...',
    allCategories: 'ಎಲ್ಲಾ ವಿಷಯಗಳು',
    categories: {
      products: 'ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಪ್ಯಾಕೇಜಿಂಗ್',
      quality: 'ಗುಣಮಟ್ಟ ಮತ್ತು ನೈರ್ಮಲ್ಯ',
      business: 'ವ್ಯಾಪಾರ ಮತ್ತು ಪೂರೈಕೆ',
      orders: 'ವ್ಯಾಪ್ತಿ ಮತ್ತು ವಿಚಾರಣೆ',
    },
    noResults: 'ಹೊಂದಿಕೆಯಾಗುವ ಪ್ರಶ್ನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
  },
  contact: {
    eyebrow: 'ಸಂಪರ್ಕಿಸಿ',
    title: '1000 GALAXY ಅನ್ನು ಸಂಪರ್ಕಿಸಿ',
    subtitle: 'ಚಿಲ್ಲರೆ ವಿತರಣೆ ಮತ್ತು ಆತಿಥ್ಯ ಪೂರೈಕೆಗಾಗಿ ನಮ್ಮ ವ್ಯಾಪಾರ ವಿಭಾಗವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    directDeskNote:
      'ಅಧಿಕೃತ ಫೋನ್, WhatsApp ಮತ್ತು ಇಮೇಲ್ ವಿವರಗಳನ್ನು ಉಳಿಸಿದಾಗ ಇಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕಾಣಿಸುತ್ತವೆ.',
  },
  enquiry: {
    eyebrow: 'ವ್ಯಾಪಾರ ವಿಚಾರಣೆ',
    title: 'ನಿಮ್ಮ ಕುಡಿಯುವ ನೀರಿನ ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ',
    subtitle: 'ವ್ಯಾಪಾರ ಮಾತುಕತೆ ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ಸಂಸ್ಥೆ, ನಗರ ಮತ್ತು ಪ್ರಮಾಣವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.',
    formTitle: 'ಗ್ರಾಹಕ ಮತ್ತು ವ್ಯಾಪಾರ ವಿಚಾರಣೆ ಫಾರ್ಮ್',
    nameLabel: 'ಪೂರ್ಣ ಹೆಸರು',
    businessLabel: 'ವ್ಯಾಪಾರ / ಸಂಸ್ಥೆಯ ಹೆಸರು',
    phoneLabel: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
    whatsappNumberLabel: 'WhatsApp ಸಂಖ್ಯೆ (ಐಚ್ಛಿಕ)',
    emailLabel: 'ಇಮೇಲ್ ವಿಳಾಸ',
    cityLabel: 'ನಗರ',
    stateLabel: 'ರಾಜ್ಯ',
    categoryLabel: 'ವ್ಯಾಪಾರ ಪ್ರಕಾರ',
    productReqLabel: 'ಆಸಕ್ತಿಯ ಉತ್ಪನ್ನ',
    bottleSizeLabel: 'ಬಾಟಲ್ ಗಾತ್ರ',
    volumeLabel: 'ಅಗತ್ಯವಿರುವ ಪ್ರಮಾಣ / ಅಂದಾಜು',
    packagingLabel: 'ಪ್ಯಾಕೇಜಿಂಗ್ ಆಯ್ಕೆ',
    messageLabel: 'ಸಂದೇಶ',
    submitBtn: 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
    copyBtn: 'ಪಠ್ಯ ನಕಲಿಸಿ',
    copiedBtn: 'ನಕಲಿಸಲಾಗಿದೆ',
    whatsappBtn: 'WhatsApp ಮೂಲಕ ಕಳುಹಿಸಿ',
    emailBtn: 'ಇಮೇಲ್ ಮೂಲಕ ಕಳುಹಿಸಿ',
    callBtn: 'ಕರೆ ಮಾಡಿ',
  },
  footer: {
    brandSection: 'ಬ್ರ್ಯಾಂಡ್ ಮತ್ತು ಮಾನದಂಡಗಳು',
    supportSection: 'ವಿಚಾರಣೆ ಮತ್ತು ಮಾಹಿತಿ',
    deskSection: 'ಅಧಿಕೃತ ವ್ಯಾಪಾರ ಕೇಂದ್ರ',
    deskFallbackNote:
      'ವ್ಯಾಪಾರ ಅಥವಾ ಸಗಟು ಪೂರೈಕೆಗಾಗಿ ನಮ್ಮ ವ್ಯಾಪಾರ ವಿಚಾರಣೆ ಪುಟವನ್ನು ಬಳಸಿ.',
    contentSettings: 'ಅಡ್ಮಿನ್ ಕನ್ಸೋಲ್',
  },
  seo: {
    '/': {
      title: '1000 GALAXY — ಶುದ್ಧ ನೀರು. ನಂಬಿಕೆಯ ಗುಣಮಟ್ಟ.',
      description:
        '1000 GALAXY ಪ್ಯಾಕೇಜ್ಡ್ ಕುಡಿಯುವ ನೀರಿನ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್. ಉತ್ಪನ್ನ ಶ್ರೇಣಿ, ಗುಣಮಟ್ಟ ಮತ್ತು ವ್ಯಾಪಾರ ವಿಚಾರಣೆಗಳನ್ನು ನೋಡಿ.',
    },
    '/about': {
      title: 'ನಮ್ಮ ಬಗ್ಗೆ — 1000 GALAXY',
      description:
        '1000 GALAXY ಬ್ರ್ಯಾಂಡ್ ದೃಷ್ಟಿ, ಧ್ಯೇಯ ಮತ್ತು ನೈರ್ಮಲ್ಯ ಬದ್ಧತೆಯ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.',
    },
    '/products': {
      title: 'ಉತ್ಪನ್ನಗಳು — 1000 GALAXY',
      description:
        'ಬ್ಲೂ & ವೈಟ್ ಮತ್ತು ಬ್ಲ್ಯಾಕ್ & ಗೋಲ್ಡ್ ಪ್ಯಾಕೇಜ್ಡ್ ಕುಡಿಯುವ ನೀರಿನ ಶ್ರೇಣಿಯನ್ನು ನೋಡಿ.',
    },
    '/quality': {
      title: 'ಗುಣಮಟ್ಟ ಮತ್ತು ನೈರ್ಮಲ್ಯ — 1000 GALAXY',
      description: '1000 GALAXY ಶುದ್ಧೀಕರಣ ಹಂತಗಳು ಮತ್ತು ದೃಢೀಕೃತ ಗುಣಮಟ್ಟ ದಾಖಲೆಗಳು.',
    },
    '/infrastructure': {
      title: 'ಮೂಲಸೌಕರ್ಯ — 1000 GALAXY',
      description: 'ಬಾಟ್ಲಿಂಗ್ ಮತ್ತು ವಿತರಣಾ ವ್ಯವಸ್ಥೆಯ ಸಂಪೂರ್ಣ ವಿವರಗಳು.',
    },
    '/why-choose-us': {
      title: '1000 GALAXY ಏಕೆ? — ಅಧಿಕೃತ ಪಾಲುದಾರ',
      description: 'ಚಿಲ್ಲರೆ ವ್ಯಾಪಾರಿಗಳು ಮತ್ತು ಹೋಟೆಲ್‌ಗಳು 1000 GALAXY ಏಕೆ ಆಯ್ಕೆ ಮಾಡುತ್ತವೆ.',
    },
    '/branches': {
      title: 'ಶಾಖೆಗಳು — 1000 GALAXY',
      description: 'ದೃಢೀಕೃತ ಶಾಖೆ ವಿಳಾಸಗಳು ಮತ್ತು ನಕ್ಷೆ ಮಾರ್ಗಸೂಚಿಗಳನ್ನು ನೋಡಿ.',
    },
    '/faq': {
      title: 'ಪ್ರಶ್ನೋತ್ತರ — 1000 GALAXY',
      description: '1000 GALAXY ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಪೂರೈಕೆ ಕುರಿತ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳು.',
    },
    '/contact': {
      title: 'ಸಂಪರ್ಕಿಸಿ — 1000 GALAXY',
      description: 'ವ್ಯಾಪಾರ ಮತ್ತು ವಿತರಣೆಗಾಗಿ 1000 GALAXY ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    },
    '/enquiry': {
      title: 'ವ್ಯಾಪಾರ ವಿಚಾರಣೆ — 1000 GALAXY',
      description: 'ಪ್ಯಾಕೇಜ್ಡ್ ಕುಡಿಯುವ ನೀರಿನ ಪೂರೈಕೆಗಾಗಿ ಆನ್‌ಲೈನ್ ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ.',
    },
    '/privacy-policy': {
      title: 'ಗೌಪ್ಯತಾ ನೀತಿ — 1000 GALAXY',
      description: '1000 GALAXY ಗೌಪ್ಯತಾ ಮತ್ತು ಡೇಟಾ ನೀತಿಯ ವಿವರಗಳು.',
    },
    '/terms': {
      title: 'ನಿಯಮಗಳು — 1000 GALAXY',
      description: '1000 GALAXY ವೆಬ್‌ಸೈಟ್ ಬಳಕೆಯ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು.',
    },
    '/admin': EN_DICT.seo['/admin'],
  },
};

const B_GALAXY_UR = '\u20661000 GALAXY\u2069';

const UR_DICT: UiDictionary = {
  nav: {
    home: 'ہوم',
    about: 'ہمارے بارے میں',
    products: 'مصنوعات',
    quality: 'معیار اور صفائی',
    infrastructure: 'انفراسٹرکچر',
    whyChoose: `${B_GALAXY_UR} کیوں؟`,
    branches: 'شاخیں',
    faq: 'عمومی سوالات',
    contact: 'رابطہ کریں',
    enquiry: 'کاروباری استفسار',
    privacy: 'رازداری کی پالیسی',
    terms: 'شرائط و ضوابط',
    businessEnquiryCta: 'کاروباری استفسار',
  },
  common: {
    languageLabel: 'زبان',
    exploreProducts: 'مصنوعات دیکھیں',
    contactUs: 'رابطہ کریں',
    requestEnquiry: 'کاروباری استفسار بھیجیں',
    viewFaq: 'سوالات دیکھیں',
    enquirePack: 'اس پیک کے بارے میں پوچھیں',
    getDirections: 'راستہ دیکھیں',
    readStory: 'ہماری کہانی پڑھیں',
    viewAll: 'مکمل کیٹلاگ دیکھیں',
    installApp: 'ایپ انسٹال کریں',
    offlineNotice: 'آف لائن موڈ — محفوظ شدہ صفحات دکھائے جا رہے ہیں۔',
    illustrativeNote:
      'مثالی تصویر۔ تصدیق شدہ کمپنی تفصیلات صرف مرکزی سیٹنگز سے شائع کی جاتی ہیں۔',
    openInMaps: 'Google Maps میں کھولیں',
  },
  home: {
    heroEyebrow: 'آفیشل پیکجڈ ڈرنکنگ واٹر',
    heroHeadline: `خالص پانی۔ قابلِ اعتماد معیار۔ ${B_GALAXY_UR}۔`,
    heroSubheadline:
      'ریٹیل، مہمان نوازی اور کاروباری فراہمی کے لیے صفائی کے اعلیٰ اصولوں، نیلے و سفید سگنیچر پیک اور بلیک اینڈ گولڈ لیبل کے ساتھ پیکجڈ پینے کا پانی۔',
    pillarIdentityLabel: 'سگنیچر رینج',
    pillarIdentityVal: 'بلو اینڈ وائٹ سیریز',
    pillarReserveLabel: 'ہاسپٹیلٹی لیبل',
    pillarReserveVal: 'بلیک اینڈ گولڈ ایڈیشن',
    pillarChannelsLabel: 'فراہمی کے شعبے',
    pillarChannelsVal: 'ریٹیل، ایونٹس اور ہول سیل',
    pillarQualityLabel: 'معیار کی توجہ',
    pillarQualityVal: 'صفائی اور تصدیق شدہ ریکارڈ',
    productsEyebrow: 'مصنوعات کا کیٹلاگ',
    productsTitle: 'نمایاں ہائیڈریشن پیکس',
    aboutEyebrow: `${B_GALAXY_UR} کا تعارف`,
    whyEyebrow: 'انفراسٹرکچر اور شراکت داری',
    whyTitle: `کاروبار اور ہوٹلز ${B_GALAXY_UR} کو کیوں منتخب کرتے ہیں`,
    card1Title: 'منفرد برانڈ شناخت',
    card1Body:
      'روزمرہ ریٹیل کے لیے بلو اینڈ وائٹ پیکس اور مہمان نوازی کے لیے بلیک اینڈ گولڈ ایڈیشن۔',
    card2Title: 'صفائی پر مبنی عمل',
    card2Body:
      'محفوظ ہینڈلنگ، ٹیمپر ایویڈنٹ سیلنگ اور شفاف ریکارڈ کے مطابق ترتیب دیا گیا۔',
    card3Title: 'منظم بوٹلنگ نظام',
    card3Body:
      'مسلسل فراہمی کے لیے دھلائی، بھرائی، کیپنگ اور محفوظ اسٹوریج کے مراحل۔',
    card4Title: 'براہِ راست تجارتی رابطہ',
    card4Body:
      'تقسیم کاروں، دکانداروں، ہوٹلوں اور کارپوریٹ ایونٹس کے لیے آسان استفسار ڈیسک۔',
    galleryEyebrow: 'فیکٹری اور معیار گیلری',
    galleryTitle: `${B_GALAXY_UR} مینوفیکچرنگ اور معیار کی گیلری`,
    locationEyebrow: 'پلانٹ کا مقام · کلبُرگی',
    locationTitle: 'کپنور انڈسٹریل ایریا میں ہمارا پلانٹ دیکھیں',
    ctaEyebrow: 'تجارتی، ریٹیل اور ایونٹس استفسار',
    ctaTitle: `کیا آپ ${B_GALAXY_UR} پیکجڈ ڈرنکنگ واٹر حاصل کرنا چاہتے ہیں؟`,
    ctaBody:
      'اپنے شہر، پیک کی پسند اور متوقع مقدار کے ساتھ ہمارا کاروباری استفسار فارم پُر کریں۔',
  },
  products: {
    eyebrow: 'ہماری مصنوعات',
    title: `${B_GALAXY_UR} پروڈکٹ کیٹلاگ`,
    subtitle:
      'بلو اینڈ وائٹ سگنیچر سیریز، بلیک اینڈ گولڈ ایڈیشن اور بلک سپلائی فارمیٹس دیکھیں۔',
    filterAll: 'تمام پیکس',
    filterBlue: 'بلو اینڈ وائٹ',
    filterGold: 'بلیک اینڈ گولڈ',
    filterBulk: 'بلک سپلائی',
    packSizeLabel: 'پیک سائز',
    packagingLabel: 'پیکجنگ',
    availabilityLabel: 'دستیابی',
    specPending: 'استفسار پر تصدیق',
    ctaTitle: 'کیا آپ اپنے شہر کے لیے ہول سیل نرخ یا دستیابی جاننا چاہتے ہیں؟',
    ctaBody: 'اپنی متوقع مقدار اور پسندیدہ پیک ہمارے استفسار فارم میں درج کریں۔',
    availabilityMap: {
      'available-on-enquiry': 'استفسار پر دستیاب',
      'in-stock': 'دستیاب ہے',
      seasonal: 'آرڈر پر تیار',
      'out-of-stock': 'فی الحال دستیاب نہیں',
    },
  },
  about: {
    eyebrow: 'ہمارے بارے میں',
    philosophyTitle: 'برانڈ فلسفہ',
    visionTitle: 'ہمارا وژن',
    missionTitle: 'ہمارا مشن',
    valuesTitle: 'بنیادی اصول',
  },
  quality: {
    eyebrow: 'معیار اور صفائی',
    title: 'بوٹلنگ کے ہر مرحلے پر صفائی کا نظم و ضبط',
    complianceTitle: 'تصدیق شدہ ضوابط اور دستاویزی ریکارڈ',
    docsTitle: 'سپلائی اور معیار کی دستاویزات',
    docsEmpty:
      'ایڈمن کی جانب سے اپ لوڈ کیے جانے کے بعد منظور شدہ سرٹیفکیٹس اور لیب رپورٹس یہاں ظاہر ہوں گی۔',
    faqsTitle: 'معیار اور صفائی سے متعلق سوالات',
  },
  infrastructure: {
    eyebrow: 'ہمارا انفراسٹرکچر',
    title: 'صفائی سے ہم آہنگ بوٹلنگ اور ڈسپیچ نظام',
  },
  whyChoose: {
    eyebrow: `${B_GALAXY_UR} کیوں؟`,
    title: 'اعتماد اور مستقل فراہمی کے لیے تیار کردہ',
  },
  branches: {
    eyebrow: 'شاخیں اور مقامات',
    title: `${B_GALAXY_UR} شاخیں اور مراکز`,
    subtitle: 'تصدیق شدہ شاخوں کے پتے، اوقاتِ کار اور نقشہ جاتی ہدایات۔',
    emptyTitle: 'شاخوں کی فہرست اپ ڈیٹ کی جا رہی ہے',
    emptyBody:
      'تصدیق شدہ شاخوں کے پتے شامل ہونے کے بعد یہاں ظاہر ہوں گے۔ اپنے شہر میں دستیابی جاننے کے لیے استفسار بھیجیں۔',
    hoursLabel: 'اوقات',
    phoneLabel: 'فون',
    emailLabel: 'ای میل',
  },
  faq: {
    eyebrow: 'عمومی سوالات',
    title: `${B_GALAXY_UR} کے بارے میں عام سوالات`,
    subtitle: 'پیکجنگ، معیار اور کاروباری استفسار کے بارے میں جوابات دیکھیں۔',
    searchPlaceholder: 'سوالات تلاش کریں...',
    allCategories: 'تمام موضوعات',
    categories: {
      products: 'مصنوعات اور پیکجنگ',
      quality: 'معیار اور صفائی',
      business: 'کاروبار اور سپلائی',
      orders: 'علاقہ اور استفسار',
    },
    noResults: 'کوئی متعلقہ سوال نہیں ملا۔',
  },
  contact: {
    eyebrow: 'رابطہ کریں',
    title: `${B_GALAXY_UR} سے رابطہ کریں`,
    subtitle:
      'ریٹیل تقسیم، ہاسپٹیلٹی سپلائی اور عمومی استفسارات کے لیے ہمارے بزنس ڈیسک سے رابطہ کریں۔',
    directDeskNote:
      'تصدیق شدہ فون، واٹس ایپ اور ای میل تفصیلات سیٹنگز میں شامل ہوتے ہی یہاں خودکار طور پر ظاہر ہوں گی۔',
  },
  enquiry: {
    eyebrow: 'کاروباری استفسار',
    title: 'پیکجڈ ڈرنکنگ واٹر کے لیے استفسار بھیجیں',
    subtitle:
      'کاروباری گفتگو شروع کرنے کے لیے اپنے ادارے، شہر اور متوقع مقدار کی تفصیل درج کریں۔',
    formTitle: 'کسٹمر اور کاروباری استفسار فارم',
    nameLabel: 'پورا نام',
    businessLabel: 'کاروبار / ادارے کا نام',
    phoneLabel: 'فون / موبائل نمبر',
    whatsappNumberLabel: 'WhatsApp نمبر (اختیاری)',
    emailLabel: 'ای میل ایڈریس',
    cityLabel: 'شہر',
    stateLabel: 'ریاست',
    categoryLabel: 'کاروباری قسم',
    productReqLabel: 'مطلوبہ پروڈکٹ',
    bottleSizeLabel: 'بوتل کا سائز',
    volumeLabel: 'مطلوبہ / متوقع مقدار',
    packagingLabel: 'پسندیدہ پیکجنگ',
    messageLabel: 'پیغام اور تفصیلات',
    submitBtn: 'استفسار جمع کریں',
    copyBtn: 'پیغام کاپی کریں',
    copiedBtn: 'کاپی ہوگیا',
    whatsappBtn: 'WhatsApp پر بھیجیں',
    emailBtn: 'ای میل پر بھیجیں',
    callBtn: 'فون پر رابطہ کریں',
  },
  footer: {
    brandSection: 'برانڈ اور معیار',
    supportSection: 'استفسار اور معلومات',
    deskSection: 'آفیشل بزنس ڈیسک',
    deskFallbackNote:
      'تجارتی یا ایونٹ سپلائی کے لیے ہمارا کاروباری استفسار صفحہ استعمال کریں۔',
    contentSettings: 'ایڈمن کنسول',
  },
  seo: {
    '/': {
      title: `${B_GALAXY_UR} — خالص پانی۔ قابلِ اعتماد معیار۔`,
      description: `${B_GALAXY_UR} پیکجڈ ڈرنکنگ واٹر کی آفیشل ویب سائٹ۔ مصنوعات، معیار اور کاروباری استفسار دیکھیں۔`,
    },
    '/about': {
      title: `ہمارے بارے میں — ${B_GALAXY_UR}`,
      description: `${B_GALAXY_UR} کے برانڈ فلسفے، وژن اور صفائی کے معیارات کے بارے میں جانیں۔`,
    },
    '/products': {
      title: `مصنوعات — ${B_GALAXY_UR}`,
      description: 'بلو اینڈ وائٹ اور بلیک اینڈ گولڈ پیکجڈ پینے کے پانی کی مصنوعات دیکھیں۔',
    },
    '/quality': {
      title: `معیار اور صفائی — ${B_GALAXY_UR}`,
      description: 'فلٹریشن، محفوظ بوٹلنگ اور معیار کے تصدیق شدہ دستاویزات۔',
    },
    '/infrastructure': {
      title: `انفراسٹرکچر — ${B_GALAXY_UR}`,
      description: 'پانی کی صفائی، بھرائی اور ترسیل کے نظام کا جائزہ۔',
    },
    '/why-choose-us': {
      title: `${B_GALAXY_UR} کیوں؟`,
      description: 'جانیں کہ ریٹیلرز اور ہوٹل 1000 GALAXY کا انتخاب کیوں کرتے ہیں۔',
    },
    '/branches': {
      title: `شاخیں — ${B_GALAXY_UR}`,
      description: 'تصدیق شدہ شاخوں کے پتے، اوقات اور نقشے کی ہدایات۔',
    },
    '/faq': {
      title: `عمومی سوالات — ${B_GALAXY_UR}`,
      description: 'مصنوعات اور کاروباری استفسار سے متعلق سوالات کے جوابات۔',
    },
    '/contact': {
      title: `رابطہ کریں — ${B_GALAXY_UR}`,
      description: 'تجارتی فراہمی اور معلومات کے لیے رابطہ ڈیسک۔',
    },
    '/enquiry': {
      title: `کاروباری استفسار — ${B_GALAXY_UR}`,
      description: 'پیکجڈ ڈرنکنگ واٹر کے لیے آن لائن کاروباری استفسار جمع کریں۔',
    },
    '/privacy-policy': {
      title: `رازداری کی پالیسی — ${B_GALAXY_UR}`,
      description: 'استفسار ڈیٹا اور رازداری کے اصولوں کی تفصیلات۔',
    },
    '/terms': {
      title: `شرائط و ضوابط — ${B_GALAXY_UR}`,
      description: 'ویب سائٹ کے استعمال کی عمومی شرائط و ضوابط۔',
    },
    '/admin': EN_DICT.seo['/admin'],
  },
};

const TE_DICT: UiDictionary = {
  nav: {
    home: 'హోమ్',
    about: 'మా గురించి',
    products: 'మా ఉత్పత్తులు',
    quality: 'నాణ్యత & పరిశుభ్రత',
    infrastructure: 'మౌలిక సదుపాయాలు',
    whyChoose: '1000 GALAXY ఎందుకు?',
    branches: 'శాఖలు',
    faq: 'ప్రశ్నలు',
    contact: 'సంప్రదించండి',
    enquiry: 'వ్యాపార విచారణ',
    privacy: 'గోప్యతా విధానం',
    terms: 'నిబంధనలు',
    businessEnquiryCta: 'వ్యాపార విచారణ',
  },
  common: {
    languageLabel: 'భాష',
    exploreProducts: 'ఉత్పత్తులు చూడండి',
    contactUs: 'సంప్రదించండి',
    requestEnquiry: 'విచారణ పంపండి',
    viewFaq: 'ప్రశ్నలు చూడండి',
    enquirePack: 'ఈ ప్యాక్ గురించి అడగండి',
    getDirections: 'దిశలు పొందండి',
    readStory: 'మా కథ చదవండి',
    viewAll: 'పూర్తి కేటలాగ్ చూడండి',
    installApp: 'యాప్ ఇన్‌స్టాల్ చేయండి',
    offlineNotice: 'ఆఫ్‌లైన్ మోడ్ — సేవ్ చేసిన పేజీలు చూపబడుతున్నాయి.',
    illustrativeNote:
      'ఉదాహరణ చిత్రం. ధృవీకరించిన సంస్థ వివరాలు సెట్టింగ్‌ల ద్వారా మాత్రమే ప్రచురించబడతాయి.',
    openInMaps: 'Google Maps లో తెరవండి',
  },
  home: {
    heroEyebrow: 'అధికారిక ప్యాకేజ్డ్ తాగునీరు',
    heroHeadline: 'స్వచ్ఛమైన నీరు. నమ్మకమైన నాణ్యత. 1000 GALAXY.',
    heroSubheadline:
      'రిటైల్, హాస్పిటాలిటీ మరియు వాణిజ్య సరఫరా కోసం క్రమశిక్షణతో కూడిన పరిశుభ్రత, బ్లూ-వైట్ సిగ్నేచర్ ప్యాక్‌లు మరియు బ్లాక్-గోల్డ్ ప్రీమియం శైలితో ప్యాకేజ్డ్ తాగునీరు.',
    pillarIdentityLabel: 'సిగ్నేచర్ శ్రేణి',
    pillarIdentityVal: 'బ్లూ & వైట్ సిరీస్',
    pillarReserveLabel: 'హాస్పిటాలిటీ శైలి',
    pillarReserveVal: 'బ్లాక్ & గోల్డ్ ఎడిషన్',
    pillarChannelsLabel: 'సరఫరా విభాగాలు',
    pillarChannelsVal: 'రిటైల్, ఈవెంట్స్ & బల్క్',
    pillarQualityLabel: 'నాణ్యతా దృష్టి',
    pillarQualityVal: 'పరిశుభ్రత & ధృవీకరణ',
    productsEyebrow: 'ఉత్పత్తుల జాబితా',
    productsTitle: 'ప్రధాన హైడ్రేషన్ ప్యాక్‌లు',
    aboutEyebrow: '1000 GALAXY పరిచయం',
    whyEyebrow: 'మౌలిక సదుపాయాలు & భాగస్వామ్యం',
    whyTitle: 'రిటైలర్లు మరియు వ్యాపారాలు 1000 GALAXY ని ఎందుకు ఎంచుకుంటాయి',
    card1Title: 'ప్రత్యేక బ్రాండ్ గుర్తింపు',
    card1Body:
      'రోజువారీ విక్రయాలకు బ్లూ-వైట్ ప్యాక్‌లు మరియు ప్రీమియం హాస్పిటాలిటీకి బ్లాక్ & గోల్డ్ ఎడిషన్.',
    card2Title: 'పరిశుభ్రత-మొదటి ప్రక్రియ',
    card2Body:
      'శుభ్రమైన నిర్వహణ, ట్యాంపర్-ఎవిడెంట్ సీలింగ్ మరియు పారదర్శక నాణ్యత రికార్డులు.',
    card3Title: 'వ్యవస్థీకృత బాట్లింగ్ విధానం',
    card3Body:
      'నిరంతర సరఫరా కోసం శుభ్రపరచడం, నింపడం, క్యాపింగ్ మరియు సురక్షిత నిల్వ దశలు.',
    card4Title: 'నేరుగా వ్యాపార విచారణలు',
    card4Body:
      'పంపిణీదారులు, రిటైల్ షాపులు, హోటళ్లు మరియు ఈవెంట్ల కోసం సులభమైన విచారణ డెస్క్.',
    galleryEyebrow: 'ఫ్యాక్టరీ & నాణ్యత గ్యాలరీ',
    galleryTitle: '1000 GALAXY ఉత్పత్తి మరియు నాణ్యత గ్యాలరీలు',
    locationEyebrow: 'ప్లాంట్ చిరునామా · కలబురగి',
    locationTitle: 'కప్నూర్ ఇండస్ట్రియల్ ఏరియాలోని మా ప్యాకేజింగ్ ప్లాంట్',
    ctaEyebrow: 'వ్యాపార & హోల్‌సేల్ విచారణలు',
    ctaTitle: '1000 GALAXY ప్యాకేజ్డ్ తాగునీటిని పొందడానికి సిద్ధంగా ఉన్నారా?',
    ctaBody: 'మీ నగరం, ప్యాక్ ప్రాధాన్యతలు మరియు అంచనా పరిమాణాన్ని మాతో పంచుకోండి.',
  },
  products: {
    eyebrow: 'మా ఉత్పత్తులు',
    title: '1000 GALAXY ఉత్పత్తుల కేటలాగ్',
    subtitle:
      'బ్లూ & వైట్ సిగ్నేచర్ సిరీస్, బ్లాక్ & గోల్డ్ ఎడిషన్ మరియు బల్క్ సరఫరా ఫార్మాట్లను చూడండి.',
    filterAll: 'అన్ని ప్యాక్‌లు',
    filterBlue: 'బ్లూ & వైట్',
    filterGold: 'బ్లాక్ & గోల్డ్',
    filterBulk: 'బల్క్ సరఫరా',
    packSizeLabel: 'ప్యాక్ పరిమాణం',
    packagingLabel: 'ప్యాకేజింగ్',
    availabilityLabel: 'లభ్యత',
    specPending: 'విచారణపై నిర్ధారణ',
    ctaTitle: 'మీ నగరానికి హోల్‌సేల్ ధరలు లేదా లభ్యత కావాలా?',
    ctaBody: 'మీ అంచనా ఆర్డర్ పరిమాణం మరియు ఇష్టమైన ప్యాక్‌ను విచారణ ఫారం ద్వారా పంపండి.',
    availabilityMap: {
      'available-on-enquiry': 'విచారణపై లభ్యం',
      'in-stock': 'స్టాక్‌లో ఉంది',
      seasonal: 'ఆర్డర్ ఆధారితం',
      'out-of-stock': 'ప్రస్తుతం అందుబాటులో లేదు',
    },
  },
  about: {
    eyebrow: 'మా గురించి',
    philosophyTitle: 'బ్రాండ్ తత్వం',
    visionTitle: 'మా దృష్టి',
    missionTitle: 'మా లక్ష్యం',
    valuesTitle: 'ప్రధాన సూత్రాలు',
  },
  quality: {
    eyebrow: 'నాణ్యత & పరిశుభ్రత',
    title: 'బాట్లింగ్ యొక్క ప్రతి దశలో క్రమశిక్షణతో కూడిన పరిశుభ్రత',
    complianceTitle: 'ధృవీకరించిన నియంత్రణ మరియు నాణ్యత రికార్డులు',
    docsTitle: 'సరఫరా & నాణ్యత పత్రాలు',
    docsEmpty:
      'అధీకృత సర్టిఫికెట్లు మరియు ల్యాబ్ నివేదికలు అడ్మిన్ అప్‌లోడ్ చేసిన తర్వాత ఇక్కడ కనిపిస్తాయి.',
    faqsTitle: 'నాణ్యత & పరిశుభ్రత ప్రశ్నలు',
  },
  infrastructure: {
    eyebrow: 'మా మౌలిక సదుపాయాలు',
    title: 'పరిశుభ్ర బాట్లింగ్ మరియు డిస్పాచ్ నిర్మాణం',
  },
  whyChoose: {
    eyebrow: '1000 GALAXY ఎందుకు?',
    title: 'నమ్మకం మరియు నిరంతర సరఫరా కోసం రూపొందించబడింది',
  },
  branches: {
    eyebrow: 'శాఖలు & ప్రదేశాలు',
    title: '1000 GALAXY శాఖలు మరియు సరఫరా కేంద్రాలు',
    subtitle: 'ధృవీకరించిన శాఖ చిరునామాలు, పని వేళలు మరియు దిశలు.',
    emptyTitle: 'శాఖల జాబితా నవీకరించబడుతోంది',
    emptyBody:
      'శాఖ వివరాలు జోడించబడిన తర్వాత ఇక్కడ చూపబడతాయి. మీ నగరంలో సరఫరా కోసం విచారణ పంపండి.',
    hoursLabel: 'వేళలు',
    phoneLabel: 'ఫోన్',
    emailLabel: 'ఇమెయిల్',
  },
  faq: {
    eyebrow: 'తరచుగా అడిగే ప్రశ్నలు',
    title: '1000 GALAXY గురించి సాధారణ ప్రశ్నలు',
    subtitle: 'ప్యాకేజింగ్, నాణ్యత మరియు వ్యాపార విచారణల గురించి సమాధానాలు చూడండి.',
    searchPlaceholder: 'ప్రశ్నలను వెతకండి...',
    allCategories: 'అన్ని అంశాలు',
    categories: {
      products: 'ఉత్పత్తులు & ప్యాకేజింగ్',
      quality: 'నాణ్యత & పరిశుభ్రత',
      business: 'వ్యాపారం & సరఫరా',
      orders: 'ప్రాంతం & విచారణలు',
    },
    noResults: 'సరిపోయే ప్రశ్నలు కనుగొనబడలేదు.',
  },
  contact: {
    eyebrow: 'సంప్రదించండి',
    title: '1000 GALAXY తో కనెక్ట్ అవ్వండి',
    subtitle: 'రిటైల్ పంపిణీ మరియు హాస్పిటాలిటీ సరఫరా కోసం మా వ్యాపార విభాగాన్ని సంప్రదించండి.',
    directDeskNote:
      'ధృవీకరించిన ఫోన్, WhatsApp మరియు ఇమెయిల్ వివరాలు సెట్టింగ్‌లలో సేవ్ చేసిన తర్వాత ఇక్కడ కనిపిస్తాయి.',
  },
  enquiry: {
    eyebrow: 'వ్యాపార విచారణ',
    title: 'మీ తాగునీటి విచారణను సమర్పించండి',
    subtitle: 'వ్యాపార చర్చను ప్రారంభించడానికి మీ సంస్థ, నగరం మరియు పరిమాణాన్ని పంచుకోండి.',
    formTitle: 'కస్టమర్ మరియు వ్యాపార విచారణ ఫారం',
    nameLabel: 'పూర్తి పేరు',
    businessLabel: 'వ్యాపారం / సంస్థ పేరు',
    phoneLabel: 'మొబైల్ నంబర్',
    whatsappNumberLabel: 'WhatsApp నంబర్ (ఐచ్ఛికం)',
    emailLabel: 'ఇమెయిల్ చిరునామా',
    cityLabel: 'నగరం',
    stateLabel: 'రాష్ట్రం',
    categoryLabel: 'వ్యాపార రకం',
    productReqLabel: 'ఆసక్తి గల ఉత్పత్తి',
    bottleSizeLabel: 'బాటిల్ సైజు',
    volumeLabel: 'కావలసిన పరిమాణం / అంచనా',
    packagingLabel: 'ఇష్టమైన ప్యాకేజింగ్',
    messageLabel: 'సందేశం',
    submitBtn: 'విచారణ పంపండి',
    copyBtn: 'సందేశం కాపీ చేయండి',
    copiedBtn: 'కాపీ అయింది',
    whatsappBtn: 'WhatsApp ద్వారా పంపండి',
    emailBtn: 'ఇమెయిల్ ద్వారా పంపండి',
    callBtn: 'కాల్ చేయండి',
  },
  footer: {
    brandSection: 'బ్రాండ్ & ప్రమాణాలు',
    supportSection: 'విచారణలు & సమాచారం',
    deskSection: 'అధికారిక వ్యాపార విభాగం',
    deskFallbackNote:
      'వ్యాపార, రిటైల్ లేదా ఈవెంట్ సరఫరా కోసం మా విచారణ పేజీని ఉపయోగించండి.',
    contentSettings: 'అడ్మిన్ కన్సోల్',
  },
  seo: {
    '/': {
      title: '1000 GALAXY — స్వచ్ఛమైన నీరు. నమ్మకమైన నాణ్యత.',
      description:
        '1000 GALAXY ప్యాకేజ్డ్ తాగునీటి అధికారిక వెబ్‌సైట్. ఉత్పత్తులు, నాణ్యత మరియు వ్యాపార విచారణలు చూడండి.',
    },
    '/about': {
      title: 'మా గురించి — 1000 GALAXY',
      description: '1000 GALAXY బ్రాండ్ దృష్టి, లక్ష్యం మరియు పరిశుభ్రత ప్రమాణాలు.',
    },
    '/products': {
      title: 'మా ఉత్పత్తులు — 1000 GALAXY',
      description: 'బ్లూ & వైట్ మరియు బ్లాక్ & గోల్డ్ ప్యాకేజ్డ్ తాగునీటి శ్రేణి.',
    },
    '/quality': {
      title: 'నాణ్యత & పరిశుభ్రత — 1000 GALAXY',
      description: 'శుద్ధీకరణ దశలు మరియు ధృవీకరించిన నాణ్యతా పత్రాలు.',
    },
    '/infrastructure': {
      title: 'మౌలిక సదుపాయాలు — 1000 GALAXY',
      description: 'బాట్లింగ్ మరియు డిస్పాచ్ వ్యవస్థల పూర్తి వివరాలు.',
    },
    '/why-choose-us': {
      title: '1000 GALAXY ఎందుకు?',
      description: 'రిటైలర్లు మరియు హోటళ్లు 1000 GALAXY ను ఎందుకు ఎంచుకుంటాయి.',
    },
    '/branches': {
      title: 'శాఖలు — 1000 GALAXY',
      description: 'ధృవీకరించిన శాఖల చిరునామాలు మరియు దిశలు.',
    },
    '/faq': {
      title: 'ప్రశ్నలు — 1000 GALAXY',
      description: 'ఉత్పత్తులు మరియు సరఫరా గురించి తరచుగా అడిగే ప్రశ్నలు.',
    },
    '/contact': {
      title: 'సంప్రదించండి — 1000 GALAXY',
      description: 'వ్యాపార విచారణల కోసం 1000 GALAXY ని సంప్రదించండి.',
    },
    '/enquiry': {
      title: 'వ్యాపార విచారణ — 1000 GALAXY',
      description: 'ప్యాకేజ్డ్ తాగునీటి సరఫరా కోసం ఆన్‌లైన్ విచారణ పంపండి.',
    },
    '/privacy-policy': {
      title: 'గోప్యతా విధానం — 1000 GALAXY',
      description: 'విచారణ డేటా మరియు గోప్యతా విధాన వివరాలు.',
    },
    '/terms': {
      title: 'నిబంధనలు — 1000 GALAXY',
      description: 'వెబ్‌సైట్ వినియోగ నిబంధనలు మరియు షరతులు.',
    },
    '/admin': EN_DICT.seo['/admin'],
  },
};

export const TRANSLATIONS: Record<LanguageCode, UiDictionary> = {
  en: EN_DICT,
  hi: HI_DICT,
  kn: KN_DICT,
  ur: UR_DICT,
  te: TE_DICT,
};
