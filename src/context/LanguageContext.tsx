import React, { createContext, useContext, useState } from 'react';

export type LanguageCode = 'en' | 'zh' | 'fil';

const FIL_MAP: Record<string, string> = {
  // Navigation & Global UI
  Home: 'Tahanan',
  Product: 'Produkto',
  'AI Plan': 'Planong AI',
  FAQ: 'Mga Tanong',
  'Important Notice': 'Mahalagang Paalala',
  Contact: 'Makipag-ugnayan',
  'Contact Us': 'Makipag-ugnayan sa Amin',
  'Log In': 'Mag-log In',
  'Sign Out': 'Mag-log Out',
  'Sign out': 'Mag-log out',
  'Follow Us': 'Sundan Kami',
  Resources: 'Mga Sanggunian',
  'Patch Notes': 'Mga Update (Patch Notes)',
  'Cryptiva Bits User Manual': 'Manwal ng Cryptiva Bits',
  'Launch Overview': 'Pangkalahatang-ideya at Paalala',
  'Legacy Product': 'Lumang Modelo',
  Policies: 'Mga Patakaran',
  'Terms & Conditions': 'Mga Tuntunin at Kundisyon',
  'Privacy Policy': 'Patakaran sa Privacy',
  'Shipping Policy': 'Patakaran sa Pagpapadala',
  'Return, Refund & Warranty': 'Pagbabalik, Refund at Warranty',
  Support: 'Suporta',
  'WhatsApp Chat: +63 948 146 6045': 'WhatsApp Chat: +63 948 146 6045',
  'Email: support@cryptivabits.com · 11:00–20:00 HKT':
    'Email: support@cryptivabits.com · 11:00–20:00 HKT',
  'The 1st AI calculator with camera since 2025':
    'Ang unang AI calculator na may camera mula 2025',
  'All rights reserved.': 'Nakalaan ang lahat ng karapatan.',

  // Modals & Chatbot
  'Access your Cryptiva Bits Backend Panel, Credits & Orders':
    'Buksan ang iyong Cryptiva Bits Backend Panel, Mga Credit at Order',
  Email: 'Email',
  'Notify when available': 'Abisuhan kapag available na',
  'Enter your email address and you’ll be notified when this product is back in stock.':
    'Ilagay ang iyong email address at aabisuhan ka namin kapag may stock na muli.',
  "You're on the list!": 'Nasa listahan ka na!',

  // Homepage
  'Your Personal AI Companion': 'Ang Iyong Personal na AI Kasama',
  'Reimagine a Calculator.': 'Baguhin ang Pananaw sa Calculator.',
  'Shop Now': 'Bumili Ngayon',
  'Powerful AI': 'Makapangyarihang AI',
  'and more': 'at iba pa',
  'AI Camera': 'AI Camera',
  'Click. Ask. Solved.': 'Pindutin. Magtanong. Lutasin.',
  'Wi-Fi & 4G Built-in': 'Built-in na Wi-Fi at 4G',
  'Connect Anytime, Anywhere': 'Kumonekta Kahit Saan, Kahit Kailan',
  'Seamless collaboration': 'Walang-patid na pakikipagtulungan',
  'Instant sync between Web & Calculator.':
    'Agarang pag-sync sa pagitan ng Web at Calculator.',
  'AI That Actually Gets You.': 'AI na Talagang Nakakaintindi sa Iyo.',
  "This isn't some gimmicky chatbot. We're talking about real AI performances: GPT6.2 Astra, Gemini 4 Neon, Claude Fable 5.2":
    'Hindi ito basta-bastang chatbot. Totoong lakas ng AI: GPT6.2 Astra, Gemini 4 Neon, at Claude Fable 5.2.',
  'Ask in 50+ languages with symbols, get LaTeX-supported explanations. Personalize your AI with Custom Prompts, with the built-in AI system ready to use.':
    'Magtanong sa 50+ wika gamit ang mga simbolo at makakuha ng paliwanag na may suportang LaTeX. I-personalize gamit ang Custom Prompts.',
  'AI Calculator that Sees What You See.':
    'AI Calculator na Nakikita ang Nakikita Mo.',
  'Capture questions clearly with the 4K camera and autofocus':
    'Kunan nang malinaw ang mga tanong gamit ang 4K camera at autofocus',
  'Preview your photo before sending with Photo & Live Preview':
    'I-preview muna ang larawan bago ipadala gamit ang Photo at Live Preview',
  'Chatroom Keeps Everyone Connected.':
    'Pinananatili ng Chatroom na Konektado ang Lahat.',
  'Instant sharing photos, questions, ideas across devices.':
    'Agarang pagbabahagi ng mga larawan, tanong, at ideya sa bawat device.',
  'Study Files, Always Within Reach.':
    'Mga File sa Pag-aaral, Laging Abot-Kamay.',
  'Keep notes, formulas, and references on Cryptiva Bits.':
    'Itabi ang mga tala, pormula, at sanggunian sa Cryptiva Bits.',
  'Online Files · LaTeX-supported file viewing':
    'Online Files · Pagtingin ng file na may suporta sa LaTeX',
  'Offline Files · Fast on-device storage':
    'Offline Files · Mabilis na storage sa mismong device',
  'Privacy Protection': 'Proteksyon sa Privacy',
  'Password-lock your AI mode': 'I-lock gamit ang password ang iyong AI mode',
  'One tap to switch back': 'Isang pindot lang para bumalik sa normal',
  'Instant Calculator Mode': 'Agarang Standard Calculator Mode',
  'The Classic Feel You Love.': 'Ang Klasikong Pakiramdam na Gusto Mo.',
  'All 240 functions of the legendary 82 MS':
    'Lahat ng 240 function ng klasikong 82 MS',
  'The pixel display, Real clicky buttons, Satisfying slide cover':
    'Pixel display, totoong mapindot na mga key, at maayos na slide cover',
  'We kept everything that mattered': 'Pinanatili namin ang lahat ng mahalaga',
  'Why Choose Cryptiva Bits': 'Bakit Piliin ang Cryptiva Bits',
  'Firmware updates': 'Mga Update sa Firmware',
  'Continuously adding new features': 'Patuloy na nagdadagdag ng bagong feature',
  'AI Chats': 'Mga AI Chat',
  'Questions answered by our AI': 'Mga tanong na sinagot ng aming AI',
  'Happy Customers': 'Masayang Customer',
  'Trusted worldwide by our customers':
    'Pinagkakatiwalaan ng mga customer sa buong mundo',
  'Familiar Outside. Smarter Inside.':
    'Pamilyar sa Labas. Mas Matalino sa Loob.',
  'See Cryptiva Bits in Action': 'Panoorin ang Cryptiva Bits sa Aksyon',
  'Special Offer Now': 'Espesyal na Alok Ngayon',
  'Buy a Cryptiva Bits+ and get a Free 365-Day AI Plan':
    'Bumili ng Cryptiva Bits+ at makakuha ng Libreng 365-Araw na Planong AI',
  'Just enter your device ID in the backend panel to claim. Plan starts immediately after purchase.':
    'Ilagay lang ang device ID sa backend panel para kunin. Magsisimula ang plano pagkatapos bumili.',

  // Product Pages
  'Looking for Cryptiva Bits (Legacy Product)?':
    'Naghahanap ng Cryptiva Bits (Lumang Modelo)?',
  'Explore New Cryptiva Bits+ →': 'Tuklasin ang Bagong Cryptiva Bits+ →',
  Model: 'Modelo',
  Quantity: 'Dami',
  'Add to Cart': 'Idagdag sa Cart',
  'Notify When Available': 'Abisuhan Kapag May Stock',
  'WiFi (Built-in Battery)': 'WiFi (May Built-in na Baterya)',
  'WiFi+4G (IoT SIM Card Required)': 'WiFi+4G (Kailangan ng IoT SIM Card)',
  Reviews: 'Mga Review',
  'Leave a Review': 'Mag-iwan ng Review',

  // AI Plan Page
  'Choose your plan': 'Piliin ang iyong plano',
  'Flexible AI access for Cryptiva Bits & Cryptiva Bits+ devices.':
    'Madaling gamitin na AI plan para sa mga device na Cryptiva Bits at Cryptiva Bits+.',
  '365-Day AI Plan': '365-Araw na Planong AI',
  '500 AI Credits': '500 AI Credits',
  '2,200 AI Credits': '2,200 AI Credits',
  'Buy Now': 'Bumili Ngayon',

  // FAQ
  'Frequently Asked Questions': 'Mga Madalas Itanong',
  'Search for a question...': 'Maghanap ng tanong...',
  'Browse All 49 FAQ Topics': 'Tingnan Lahat ng 49 na FAQ',
  'Back to Cryptiva Bits+': 'Bumalik sa Cryptiva Bits+',

  // Cart
  'My Cart': 'Aking Cart',
  'Cart is empty': 'Walang laman ang Cart',
  'Browse Cryptiva Bits+ or AI Plans to add items to your cart.':
    'Tingnan ang Cryptiva Bits+ o mga Planong AI upang idagdag sa iyong cart.',
  'Continue Browsing': 'Magpatuloy sa Pagtingin',
  'View Calculator': 'Tingnan ang Calculator',
  'Order Summary': 'Buod ng Order',
  Checkout: 'Mag-checkout',
  'Back to Home': 'Bumalik sa Tahanan',

  // User Manual / 404
  'Guest Area': 'Lugar para sa Bisita',
  'Please enter the password included with your Cryptiva Bits package to view the User Manual.':
    'Ilagay ang password na kasama sa iyong Cryptiva Bits package upang makita ang Manwal.',
  'Return Home': 'Bumalik sa Tahanan',
  'Patch Note': 'Mga Tala ng Update',
  'View Full Patch Notes Archive →': 'Tingnan ang Buong Archive ng Update →',
  'Full Patch Notes': 'Buong Mga Tala ng Update',

  // Contact Page
  'Customer Care & Direct Channels': 'Suporta sa Customer at Direktang Pakikipag-ugnayan',
  'Contact Cryptiva Bits': 'Makipag-ugnayan sa Cryptiva Bits',
  'Support Hours': 'Oras ng Suporta',
  'Phone & WhatsApp': 'Telepono at WhatsApp',
  Call: 'Tumawag',
  'Open Instagram': 'Buksan ang Instagram',
  'Email Support': 'Suporta sa Email',
  'Send Email': 'Magpadala ng Email',
  'Send Us a Message': 'Magpadala ng Mensahe',
  'Inquiry Topic': 'Paksa ng Tanong',
  'Full Name': 'Buong Pangalan',
  'Email Address': 'Email Address',
  'Phone / WhatsApp (optional)': 'Telepono / WhatsApp (opsyonal)',
  'Order Number (optional)': 'Numero ng Order (opsyonal)',
  'Message / Issue Summary': 'Mensahe / Buod ng Isyu',
  'Submit Ticket': 'Isumite ang Ticket',
  'Support Ticket Created': 'Nagawa na ang Support Ticket',
  'Self-Service Quick Links': 'Mabilisang Gabay at Impormasyon',
  'Official Contact & Disclosures': 'Opisyal na Detalye at Abiso',
};

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: (enText: string, zhText: string, filText?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem('cb_lang');
    if (saved === 'zh' || saved === 'fil') return saved;
    return 'en';
  });

  const setLang = (next: LanguageCode) => {
    setLangState(next);
    localStorage.setItem('cb_lang', next);
  };

  const t = (enText: string, zhText: string, filText?: string) => {
    if (lang === 'zh') return zhText;
    if (lang === 'fil') return filText ?? FIL_MAP[enText] ?? enText;
    return enText;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};
