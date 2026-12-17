import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  ExternalLink,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import type { ChatLanguageCode, PageRoute } from '../types/site';
import { useSite } from '../context/SiteContext';
import {
  buildFactoryMapsSearchUrl,
  buildWhatsAppEnquiryUrl,
  formatFactoryFullAddress,
  isConfiguredValue,
} from '../config/siteConfig';

interface BusinessChatbotProps {
  onNavigate: (route: PageRoute) => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actionType?: 'lead-complete' | 'contact-fallback';
  whatsappLink?: string | null;
}

type LeadStep = 'idle' | 'name' | 'phone' | 'city' | 'businessType' | 'product';

interface LeadDraft {
  customerName: string;
  phone: string;
  city: string;
  businessCategory: string;
  productRequirement: string;
}

const CHAT_LANG_META: Record<
  ChatLanguageCode,
  { label: string; dir: 'ltr' | 'rtl' }
> = {
  en: { label: 'English', dir: 'ltr' },
  hi: { label: 'हिन्दी', dir: 'ltr' },
  hinglish: { label: 'Hinglish', dir: 'ltr' },
  kn: { label: 'ಕನ್ನಡ', dir: 'ltr' },
  ur: { label: 'اردو', dir: 'rtl' },
  te: { label: 'తెలుగు', dir: 'ltr' },
};

const QUICK_PROMPTS: Record<
  ChatLanguageCode,
  {
    products: string;
    enquiry: string;
    location: string;
    faq: string;
    stepName: string;
    stepPhone: string;
    stepCity: string;
    stepBusiness: string;
    stepProduct: string;
    inputPlaceholder: string;
    sendLabel: string;
    continueWhatsapp: string;
    openEnquiryForm: string;
  }
> = {
  en: {
    products: 'Products & Collections',
    enquiry: 'Start Business Enquiry',
    location: 'Factory Address & Phone',
    faq: 'Quality & FAQ',
    stepName: 'Let us prepare your 1000 GALAXY enquiry. Step 1 of 5: Please enter your Full Name.',
    stepPhone: 'Step 2 of 5: Please enter your 10-digit Mobile Phone Number.',
    stepCity: 'Step 3 of 5: Which City or Town is this enquiry for?',
    stepBusiness:
      'Step 4 of 5: Choose or type your Business Type (Distributor, Wholesaler, Retailer, Hotel / Restaurant, Corporate, Event / Catering).',
    stepProduct:
      'Step 5 of 5: Choose the collection and bottle format you need (Blue & White or Black Collection: 250 ml / 500 ml / 1000 ml).',
    inputPlaceholder: 'Ask about products, address, or type an answer...',
    sendLabel: 'Send message',
    continueWhatsapp: 'Continue on WhatsApp',
    openEnquiryForm: 'Open Full Enquiry Form',
  },
  hinglish: {
    products: 'Products & Collections',
    enquiry: 'Business Enquiry Start Karein',
    location: 'Factory Location & Phone',
    faq: 'Quality & FAQ',
    stepName:
      'Aapki 1000 GALAXY enquiry note karte hain. Step 1/5: Apna Full Name likhein.',
    stepPhone: 'Step 2/5: Apna 10-digit Mobile Number likhein.',
    stepCity: 'Step 3/5: Aap kis City / Shehar se hain?',
    stepBusiness:
      'Step 4/5: Apna Business Type chunein ya likhein (Distributor, Wholesaler, Retailer, Hotel, Corporate, Event).',
    stepProduct:
      'Step 5/5: Kaunsi collection aur bottle size chahiye? (Blue & White ya Black Collection: 250 ml / 500 ml / 1000 ml)',
    inputPlaceholder: 'Apna sawal ya jawab yahan likhein...',
    sendLabel: 'Send',
    continueWhatsapp: 'WhatsApp par bhejein',
    openEnquiryForm: 'Full Enquiry Form Kholein',
  },
  hi: {
    products: 'कलेक्शन और आकार',
    enquiry: 'व्यापार पूछताछ शुरू करें',
    location: 'फैक्टरी पता और नंबर',
    faq: 'गुणवत्ता और प्रश्न',
    stepName: 'आइए आपकी पूछताछ दर्ज करें। चरण 1/5: कृपया अपना पूरा नाम लिखें।',
    stepPhone: 'चरण 2/5: कृपया अपना 10 अंकों का मोबाइल नंबर दर्ज करें।',
    stepCity: 'चरण 3/5: आप किस शहर के लिए पूछताछ कर रहे हैं?',
    stepBusiness:
      'चरण 4/5: अपना व्यवसाय प्रकार चुनें (Distributor, Wholesaler, Retailer, Hotel / Restaurant, Corporate, Event / Catering)।',
    stepProduct:
      'चरण 5/5: आपको कौन-सा कलेक्शन और बोतल आकार चाहिए? (Blue & White या Black Collection: 250 ml / 500 ml / 1000 ml)',
    inputPlaceholder: 'अपना प्रश्न या उत्तर लिखें...',
    sendLabel: 'भेजें',
    continueWhatsapp: 'WhatsApp पर आगे बढ़ें',
    openEnquiryForm: 'पूरा पूछताछ फ़ॉर्म खोलें',
  },
  kn: {
    products: 'ಸಂಗ್ರಹಗಳು & ಗಾತ್ರ',
    enquiry: 'ವ್ಯಾಪಾರ ವಿಚಾರಣೆ ಆರಂಭಿಸಿ',
    location: 'ಕಾರ್ಖಾನೆ ವಿಳಾಸ & ಫೋನ್',
    faq: 'ಗುಣಮಟ್ಟ & ಪ್ರಶ್ನೆಗಳು',
    stepName: 'ನಿಮ್ಮ ವಿಚಾರಣೆ ದಾಖಲಿಸೋಣ. ಹಂತ 1/5: ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
    stepPhone: 'ಹಂತ 2/5: ದಯವಿಟ್ಟು ನಿಮ್ಮ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
    stepCity: 'ಹಂತ 3/5: ಯಾವ ನಗರಕ್ಕೆ ಪೂರೈಕೆ ಬೇಕಾಗಿದೆ?',
    stepBusiness:
      'ಹಂತ 4/5: ವ್ಯಾಪಾರದ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ (Distributor, Wholesaler, Retailer, Hotel, Corporate, Event).',
    stepProduct:
      'ಹಂತ 5/5: ಯಾವ ಸಂಗ್ರಹ ಮತ್ತು ಬಾಟಲ್ ಗಾತ್ರ ಬೇಕಾಗಿದೆ? (Blue & White ಅಥವಾ Black Collection: 250 ml / 500 ml / 1000 ml)',
    inputPlaceholder: 'ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಅಥವಾ ಉತ್ತರವನ್ನು ಟೈಪ್ ಮಾಡಿ...',
    sendLabel: 'ಕಳುಹಿಸಿ',
    continueWhatsapp: 'WhatsApp ನಲ್ಲಿ ಮುಂದುವರಿಸಿ',
    openEnquiryForm: 'ಪೂರ್ಣ ಫಾರ್ಮ್ ತೆರೆಯಿರಿ',
  },
  ur: {
    products: 'کلیکشنز اور سائز',
    enquiry: 'کاروباری استفسار شروع کریں',
    location: 'فیکٹری پتہ اور نمبر',
    faq: 'معیار اور سوالات',
    stepName: 'آئیے آپ کا استفسار درج کریں۔ مرحلہ 1/5: براہِ کرم اپنا پورا نام لکھیں۔',
    stepPhone: 'مرحلہ 2/5: براہِ کرم اپنا 10 ہندسوں کا موبائل نمبر درج کریں۔',
    stepCity: 'مرحلہ 3/5: یہ استفسار کس شہر کے لیے ہے؟',
    stepBusiness:
      'مرحلہ 4/5: کاروبار کی قسم منتخب کریں (Distributor, Wholesaler, Retailer, Hotel, Corporate, Event)۔',
    stepProduct:
      'مرحلہ 5/5: آپ کو کون سا کلیکشن اور بوتل سائز چاہیے؟ (Blue & White یا Black Collection: 250 ml / 500 ml / 1000 ml)',
    inputPlaceholder: 'اپنا سوال یا جواب یہاں لکھیں...',
    sendLabel: 'بھیجیں',
    continueWhatsapp: 'WhatsApp پر جاری رکھیں',
    openEnquiryForm: 'مکمل فارم کھولیں',
  },
  te: {
    products: 'కలెక్షన్లు & సైజులు',
    enquiry: 'వ్యాపార విచారణ ప్రారంభించండి',
    location: 'ఫ్యాక్టరీ చిరునామా & ఫోన్',
    faq: 'నాణ్యత & ప్రశ్నలు',
    stepName: 'మీ విచారణను నమోదు చేద్దాం. దశ 1/5: దయచేసి మీ పూర్తి పేరును వ్రాయండి.',
    stepPhone: 'దశ 2/5: మీ 10 అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి.',
    stepCity: 'దశ 3/5: ఏ నగరానికి సరఫరా అవసరం?',
    stepBusiness:
      'దశ 4/5: వ్యాపార రకాన్ని ఎంచుకోండి (Distributor, Wholesaler, Retailer, Hotel, Corporate, Event).',
    stepProduct:
      'దశ 5/5: మీకు ఏ కలెక్షన్ మరియు బాటిల్ సైజు కావాలి? (Blue & White లేదా Black Collection: 250 ml / 500 ml / 1000 ml)',
    inputPlaceholder: 'మీ ప్రశ్న లేదా సమాధానం టైప్ చేయండి...',
    sendLabel: 'పంపండి',
    continueWhatsapp: 'WhatsApp లో కొనసాగండి',
    openEnquiryForm: 'పూర్తి ఫారం తెరవండి',
  },
};

const BUSINESS_TYPE_CHIPS = [
  'Distributor',
  'Wholesaler',
  'Retailer',
  'Hotel / Restaurant',
  'Corporate',
  'Event / Catering',
];

const PRODUCT_SIZE_CHIPS = [
  'Blue & White — 250 ml',
  'Blue & White — 500 ml',
  'Blue & White — 1000 ml',
  'Black Collection — 250 ml',
  'Black Collection — 500 ml',
  'Black Collection — 1000 ml',
  'Both Collections (Mixed)',
];

export function BusinessChatbot({ onNavigate }: BusinessChatbotProps) {
  const { config, addEnquiry } = useSite();
  const [open, setOpen] = useState(false);

  const availableLangs = (
    config.chatbot.supportedLanguages.length > 0
      ? config.chatbot.supportedLanguages
      : (['en', 'hi', 'hinglish', 'kn', 'ur', 'te'] as ChatLanguageCode[])
  ) as ChatLanguageCode[];

  const [chatLang, setChatLang] = useState<ChatLanguageCode>(
    availableLangs[0] || 'en'
  );
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'bot',
      text:
        config.chatbot.welcomeMessage ||
        'Hello! Welcome to 1000 GALAXY. How can we help you today?',
    },
  ]);
  const [input, setInput] = useState('');
  const [leadStep, setLeadStep] = useState<LeadStep>('idle');
  const [leadDraft, setLeadDraft] = useState<LeadDraft>({
    customerName: '',
    phone: '',
    city: '',
    businessCategory: '',
    productRequirement: '',
  });
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome-msg') {
        return [
          {
            id: 'welcome-msg',
            sender: 'bot',
            text:
              config.chatbot.welcomeMessage ||
              'Hello! Welcome to 1000 GALAXY. How can we help you today?',
          },
        ];
      }
      return prev;
    });
  }, [config.chatbot.welcomeMessage]);

  useEffect(() => {
    if (open && scrollEndRef.current) {
      scrollEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  if (!config.chatbot.enabled) {
    return null;
  }

  const locale = QUICK_PROMPTS[chatLang] || QUICK_PROMPTS.en;
  const chatDir = CHAT_LANG_META[chatLang]?.dir || 'ltr';
  const fullAddress = formatFactoryFullAddress(config.business);
  const mapsUrl = buildFactoryMapsSearchUrl(config.business);
  const officialPhones = [config.contact.phone, config.contact.secondaryPhone]
    .filter(isConfiguredValue)
    .join(' / ');

  const pushBotMessage = (
    text: string,
    extra?: Partial<Omit<ChatMessage, 'id' | 'sender' | 'text'>>
  ) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: 'bot',
        text,
        ...extra,
      },
    ]);
  };

  const buildRuleBasedReply = (queryRaw: string): Omit<ChatMessage, 'id' | 'sender'> => {
    const q = queryRaw.toLowerCase();

    // Check Admin Custom Chatbot FAQs first
    for (const cfaq of config.chatbot.customFaqs) {
      const kws = cfaq.keywords
        .split(/[\s,]+/)
        .map((k) => k.trim().toLowerCase())
        .filter(Boolean);
      if (kws.some((kw) => kw.length >= 2 && q.includes(kw))) {
        return { text: cfaq.answer };
      }
    }

    // Location / Address / Map / Phone
    if (
      /location|address|map|where|plant|factory|kapnoor|kalaburagi|gulbarga|direction|phone|call|number|contact|mobile|पता|कहाँ|फ़ोन|ವಿಳಾಸ|ಫೋನ್|پتہ|فون|చిరునామా|ఫోన్/.test(
        q
      )
    ) {
      const hoursNote = isConfiguredValue(config.business.businessHours)
        ? `\nBusiness Hours: ${config.business.businessHours}`
        : '';
      if (chatLang === 'hi') {
        return {
          text: `1000 GALAXY पैकेज्ड ड्रिंकिंग वॉटर प्लांट: ${fullAddress}। आधिकारिक फ़ोन: ${officialPhones}।${hoursNote}\nGoogle Maps: ${mapsUrl}`,
          actionType: 'contact-fallback',
        };
      }
      if (chatLang === 'hinglish') {
        return {
          text: `Hamara 1000 GALAXY plant ${fullAddress} par sthit hai. Official Phone: ${officialPhones}.${hoursNote}\nDirect Google Maps link aur WhatsApp desk niche diya gaya hai.`,
          actionType: 'contact-fallback',
        };
      }
      if (chatLang === 'kn') {
        return {
          text: `1000 GALAXY ಪ್ಯಾಕೇಜ್ಡ್ ಕುಡಿಯುವ ನೀರಿನ ಘಟಕ: ${fullAddress}. ಅಧಿಕೃತ ಫೋನ್: ${officialPhones}.${hoursNote}`,
          actionType: 'contact-fallback',
        };
      }
      if (chatLang === 'ur') {
        return {
          text: `1000 GALAXY پلانٹ کا پتہ: ${fullAddress}۔ آفیشل نمبر: ${officialPhones}۔${hoursNote}`,
          actionType: 'contact-fallback',
        };
      }
      if (chatLang === 'te') {
        return {
          text: `1000 GALAXY ప్యాకేజ్డ్ తాగునీటి ప్లాంట్ చిరునామా: ${fullAddress}. అధికారిక ఫోన్: ${officialPhones}.${hoursNote}`,
          actionType: 'contact-fallback',
        };
      }
      return {
        text: `1000 GALAXY Packaged Drinking Water is located at ${fullAddress}.\nOfficial Phone Desk: ${officialPhones}${hoursNote}`,
        actionType: 'contact-fallback',
      };
    }

    // Products / Collections / Sizes
    if (
      /product|bottle|size|ml|250|500|1000|black|gold|standard|blue|bulk|water|collection|pack|बोतल|उत्पाद|कलेक्शन|ಬಾಟಲ್|ಸಂಗ್ರಹ|بوتل|کلیکشن|బాటిల్|కలెక్షన్/.test(
        q
      )
    ) {
      const bwSizes =
        config.collections.blueWhite.sizes.length > 0
          ? config.collections.blueWhite.sizes.join(', ')
          : '250 ml, 500 ml, 1000 ml';
      const bgSizes =
        config.collections.blackGold.sizes.length > 0
          ? config.collections.blackGold.sizes.join(', ')
          : '250 ml, 500 ml, 1000 ml';

      if (chatLang === 'hi') {
        return {
          text: `1000 GALAXY के दो मुख्य कलेक्शन हैं:\n1) ${config.collections.blueWhite.name}: ${bwSizes}\n2) ${config.collections.blackGold.name}: ${bgSizes}\nथोक मूल्य या व्यापारिक ऑर्डर के लिए "व्यापार पूछताछ शुरू करें" चुनें।`,
        };
      }
      if (chatLang === 'hinglish') {
        return {
          text: `1000 GALAXY ke do main collections hain:\n1) ${config.collections.blueWhite.name}: ${bwSizes}\n2) ${config.collections.blackGold.name}: ${bgSizes}\nTrade quote ke liye "Business Enquiry Start Karein" par click karein.`,
        };
      }
      if (chatLang === 'kn') {
        return {
          text: `1000 GALAXY ಎರಡು ಪ್ರಮುಖ ಸಂಗ್ರಹಗಳನ್ನು ಹೊಂದಿದೆ:\n1) ${config.collections.blueWhite.name}: ${bwSizes}\n2) ${config.collections.blackGold.name}: ${bgSizes}`,
        };
      }
      if (chatLang === 'ur') {
        return {
          text: `1000 GALAXY کے دو مرکزی کلیکشن ہیں:\n1) ${config.collections.blueWhite.name}: ${bwSizes}\n2) ${config.collections.blackGold.name}: ${bgSizes}\nنرخوں کی تصدیق استفسار پر کی جاتی ہے۔`,
        };
      }
      if (chatLang === 'te') {
        return {
          text: `1000 GALAXY లో రెండు ప్రధాన కలెక్షన్లు ఉన్నాయి:\n1) ${config.collections.blueWhite.name}: ${bwSizes}\n2) ${config.collections.blackGold.name}: ${bgSizes}`,
        };
      }
      return {
        text: `1000 GALAXY offers two signature product collections:\n1) ${config.collections.blueWhite.name} — ${bwSizes}\n2) ${config.collections.blackGold.name} — ${bgSizes}\nSelect "Start Business Enquiry" below or visit /products to request supply availability.`,
      };
    }

    // Quality / Hygiene / Compliance / FAQs
    if (
      /quality|hygiene|ro|filter|purif|lab|fssai|bis|isi|test|faq|clean|स्वास्थ्य|गुणवत्ता|ಗುಣಮಟ್ಟ|معیار|నాణ్యత/.test(
        q
      )
    ) {
      const fssaiInfo = isConfiguredValue(config.compliance.fssaiNumber)
        ? ` Verified FSSAI: ${config.compliance.fssaiNumber}.`
        : '';
      return {
        text: `Our Kapnoor Industrial Area bottling architecture follows multi-stage filtration, RO purification, sanitary bottle rinsing, enclosed filling, and tamper-evident sealing.${fssaiInfo} You can also inspect the Quality & Hygiene page for uploaded lab & compliance documents.`,
      };
    }

    // Search Website FAQs dynamically
    const faqMatch = config.faqs.find(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        q
          .split(/\s+/)
          .some((w) => w.length >= 4 && f.question.toLowerCase().includes(w))
    );
    if (faqMatch) {
      return { text: faqMatch.answer };
    }

    // Fallback when unknown
    if (chatLang === 'hi') {
      return {
        text: `इस प्रश्न की सटीक जानकारी के लिए कृपया WhatsApp पर चैट करें या ${officialPhones} पर कॉल करें। आप हमारा बिजनेस पूछताछ फ़ॉर्म भी भर सकते हैं।`,
        actionType: 'contact-fallback',
      };
    }
    if (chatLang === 'hinglish') {
      return {
        text: `Is sawal ki exact detail ke liye aap seedha WhatsApp par chat kar sakte hain ya ${officialPhones} par call karein. Aap niche diya enquiry option bhi use kar sakte hain.`,
        actionType: 'contact-fallback',
      };
    }
    return {
      text: `For exact commercial confirmation or specific product queries, please connect with our official desk on WhatsApp, call ${officialPhones}, or complete our Business Enquiry form below.`,
      actionType: 'contact-fallback',
    };
  };

  const startLeadCapture = () => {
    if (!config.chatbot.leadCaptureEnabled) {
      onNavigate('/enquiry');
      setOpen(false);
      return;
    }
    setLeadStep('name');
    setLeadDraft({
      customerName: '',
      phone: '',
      city: '',
      businessCategory: '',
      productRequirement: '',
    });
    pushBotMessage(locale.stepName);
  };

  const processUserTurn = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, sender: 'user', text: trimmed },
    ]);
    setInput('');

    // Lead capture state machine
    if (leadStep === 'name') {
      if (trimmed.length < 2) {
        pushBotMessage('Please enter at least 2 characters for your full name.');
        return;
      }
      setLeadDraft((d) => ({ ...d, customerName: trimmed }));
      setLeadStep('phone');
      pushBotMessage(locale.stepPhone);
      return;
    }

    if (leadStep === 'phone') {
      const digits = trimmed.replace(/[^\d]/g, '');
      if (digits.length < 10 || digits.length > 15) {
        pushBotMessage('Please enter a valid 10 to 15 digit mobile number.');
        return;
      }
      setLeadDraft((d) => ({ ...d, phone: trimmed }));
      setLeadStep('city');
      pushBotMessage(locale.stepCity);
      return;
    }

    if (leadStep === 'city') {
      if (trimmed.length < 2) {
        pushBotMessage('Please enter a valid city or town name.');
        return;
      }
      setLeadDraft((d) => ({ ...d, city: trimmed }));
      setLeadStep('businessType');
      pushBotMessage(locale.stepBusiness);
      return;
    }

    if (leadStep === 'businessType') {
      setLeadDraft((d) => ({ ...d, businessCategory: trimmed }));
      setLeadStep('product');
      pushBotMessage(locale.stepProduct);
      return;
    }

    if (leadStep === 'product') {
      const finalLead: LeadDraft = {
        ...leadDraft,
        productRequirement: trimmed,
      };
      addEnquiry({
        id: `chat-enq-${Date.now()}`,
        createdAt: new Date().toISOString(),
        source: 'chatbot',
        customerName: finalLead.customerName,
        businessName: '',
        phone: finalLead.phone,
        whatsappNumber: finalLead.phone,
        email: '',
        city: finalLead.city,
        state: '',
        businessCategory: finalLead.businessCategory,
        productRequirement: finalLead.productRequirement,
        bottleSize: finalLead.productRequirement,
        estimatedVolume: 'Captured via Virtual Assistant',
        preferredPackaging: finalLead.productRequirement.toLowerCase().includes('black')
          ? 'Black & Gold Reserve Label'
          : 'Blue & White Signature Series',
        message: `Virtual Assistant Enquiry (${chatLang}): ${finalLead.businessCategory} in ${finalLead.city} interested in ${finalLead.productRequirement}.`,
        deliveryChannel: 'local-draft',
        status: 'New',
        notes: `Submitted via ${chatLang.toUpperCase()} Virtual Business Assistant.`,
      });

      const waSummary = [
        `Hello ${config.business.brandName}!`,
        `New Business Enquiry from Virtual Assistant:`,
        `Name: ${finalLead.customerName}`,
        `Phone: ${finalLead.phone}`,
        `City: ${finalLead.city}`,
        `Business Type: ${finalLead.businessCategory}`,
        `Product Requirement: ${finalLead.productRequirement}`,
      ].join('\n');

      const waHref = buildWhatsAppEnquiryUrl(
        config.contact.whatsappNumber,
        waSummary
      );

      setLeadStep('idle');
      pushBotMessage(
        `Thank you, ${finalLead.customerName}! Your enquiry for ${finalLead.productRequirement} (${finalLead.businessCategory}, ${finalLead.city}) has been saved to our business enquiry log. Click Continue on WhatsApp to send this immediately.`,
        {
          actionType: 'lead-complete',
          whatsappLink: waHref,
        }
      );
      return;
    }

    // Standard rule-based question routing
    if (
      /start enquiry|business enquiry|wholesale|dealership|distributor|enquire|order|quote|व्यापार पूछताछ|ವಿಚಾರಣೆ|استفسار|విచారణ/.test(
        trimmed.toLowerCase()
      )
    ) {
      if (config.chatbot.leadCaptureEnabled) {
        setLeadStep('name');
        pushBotMessage(locale.stepName);
        return;
      }
    }

    const reply = buildRuleBasedReply(trimmed);
    pushBotMessage(reply.text, {
      actionType: reply.actionType,
      whatsappLink: buildWhatsAppEnquiryUrl(
        config.contact.whatsappNumber,
        config.contact.whatsappPrefillMessage
      ),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processUserTurn(input);
  };

  const fallbackWaUrl = buildWhatsAppEnquiryUrl(
    config.contact.whatsappNumber,
    config.contact.whatsappPrefillMessage
  );

  return (
    <div className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] end-4 sm:end-5 z-40">
      {/* Assistant Launcher Button */}
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open 1000 GALAXY Virtual Business Assistant"
          className="inline-flex items-center gap-2 px-4 py-3 min-h-[48px] rounded-full bg-[#081529] text-white text-xs font-bold shadow-xl border border-slate-700 hover:bg-[#0F2342] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D4A]"
        >
          <Bot className="w-4 h-4 text-[#DBB76C]" aria-hidden="true" />
          <span className="hidden sm:inline whitespace-nowrap">
            Business Assistant
          </span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label={config.chatbot.assistantTitle}
          dir={chatDir}
          className="w-[min(92vw,380px)] h-[min(74vh,540px)] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#081529] text-white px-4 py-3.5 border-b border-slate-800 space-y-2.5 shrink-0">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#0F2342] border border-slate-700 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-[#DBB76C]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 dir="auto" className="font-display text-xs sm:text-[13px] font-bold text-white leading-snug">
                    {config.chatbot.assistantTitle}
                  </h2>
                  <p className="text-[11px] text-slate-300 leading-snug">
                    Rule-based product &amp; trade helper
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Virtual Business Assistant"
                className="w-8 h-8 rounded-lg hover:bg-slate-800 inline-flex items-center justify-center text-slate-300 hover:text-white cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 6-Language Switcher Bar */}
            <div
              className="flex flex-wrap gap-1"
              role="group"
              aria-label="Assistant language selector"
            >
              {availableLangs.map((code) => {
                const active = chatLang === code;
                const label = CHAT_LANG_META[code]?.label || code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setChatLang(code)}
                    aria-pressed={active}
                    className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C89D4A] text-[#081529]'
                        : 'bg-slate-800 text-slate-300 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Conversation Messages */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#F8FAFC]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-[#081529] text-white rounded-be-sm'
                      : 'bg-white border border-slate-200 text-[#081529] rounded-bs-sm shadow-2xs'
                  }`}
                >
                  {msg.text}
                </div>

                {(msg.actionType === 'lead-complete' ||
                  msg.actionType === 'contact-fallback') && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(msg.whatsappLink || fallbackWaUrl) && (
                      <a
                        href={msg.whatsappLink || fallbackWaUrl || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] text-[#052E16] text-[11px] font-bold hover:bg-[#22C55E]"
                      >
                        <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{locale.continueWhatsapp}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate('/enquiry');
                        setOpen(false);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#081529] text-white text-[11px] font-semibold hover:bg-[#0F2342] cursor-pointer"
                    >
                      <span>{locale.openEnquiryForm}</span>
                    </button>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-[#081529] text-[11px] font-semibold hover:bg-slate-50"
                    >
                      <MapPin className="w-3 h-3 text-[#0284C7]" aria-hidden="true" />
                      <span>Map</span>
                    </a>
                    {isConfiguredValue(config.contact.phone) && (
                      <a
                        href={`tel:${config.contact.phone.replace(/[^\d+]/g, '')}`}
                        dir="ltr"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-[#081529] text-[11px] font-semibold hover:bg-slate-50 tabular-nums"
                      >
                        <Phone className="w-3 h-3 text-[#0284C7]" aria-hidden="true" />
                        <span>{config.contact.phone}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* Contextual Guided Chips for Step 4 or Step 5 */}
            {leadStep === 'businessType' && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {BUSINESS_TYPE_CHIPS.map((bt) => (
                  <button
                    key={bt}
                    type="button"
                    onClick={() => processUserTurn(bt)}
                    className="px-2.5 py-1.5 rounded-lg border border-[#0284C7]/40 bg-white text-[#081529] text-[11px] font-semibold hover:bg-[#F0F7FF] cursor-pointer"
                  >
                    {bt}
                  </button>
                ))}
              </div>
            )}

            {leadStep === 'product' && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {PRODUCT_SIZE_CHIPS.map((prod) => (
                  <button
                    key={prod}
                    type="button"
                    onClick={() => processUserTurn(prod)}
                    className="px-2.5 py-1.5 rounded-lg border border-[#0284C7]/40 bg-white text-[#081529] text-[11px] font-semibold hover:bg-[#F0F7FF] cursor-pointer"
                  >
                    {prod}
                  </button>
                ))}
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Quick Suggestion Actions */}
          {leadStep === 'idle' && (
            <div className="px-3 py-2 bg-white border-t border-slate-200 flex flex-wrap gap-1.5 shrink-0">
              <button
                type="button"
                onClick={startLeadCapture}
                className="px-2.5 py-1 rounded-lg bg-[#081529] text-white text-[11px] font-semibold hover:bg-[#0F2342] cursor-pointer"
              >
                {locale.enquiry}
              </button>
              <button
                type="button"
                onClick={() => processUserTurn(locale.products)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 text-[#081529] text-[11px] font-semibold hover:bg-slate-200 cursor-pointer"
              >
                {locale.products}
              </button>
              <button
                type="button"
                onClick={() => processUserTurn(locale.location)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 text-[#081529] text-[11px] font-semibold hover:bg-slate-200 cursor-pointer"
              >
                {locale.location}
              </button>
              <button
                type="button"
                onClick={() => processUserTurn(locale.faq)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 text-[#081529] text-[11px] font-semibold hover:bg-slate-200 cursor-pointer"
              >
                {locale.faq}
              </button>
            </div>
          )}

          {/* Message Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={locale.inputPlaceholder}
              aria-label={locale.inputPlaceholder}
              className="flex-1 px-3 py-2 min-h-[40px] rounded-lg border border-slate-300 text-xs text-[#081529] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            />
            <button
              type="submit"
              aria-label={locale.sendLabel}
              className="w-10 h-10 rounded-lg bg-[#081529] text-white inline-flex items-center justify-center hover:bg-[#0F2342] cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
