import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, Theme } from '../types';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  dir: 'ltr' | 'rtl';
  isRTL: boolean;
  t: (key: string, fallback?: string) => string;
}

const translations: Record<string, { en: string; ar: string }> = {
  // Navigation & Top Bar
  'nav.menu': { en: 'Menu', ar: 'قائمة الطعام والقهوة' },
  'nav.floors': { en: 'Two Floors & Vibes', ar: 'طابقان وأجواء مميزة' },
  'nav.roastery': { en: 'In-House Roastery', ar: 'المحمصة الحرفية' },
  'nav.catering': { en: 'Ice Cream Cart', ar: 'عربة الآيس كريم' },
  'nav.community': { en: 'Community', ar: 'مجتمع هولم' },
  'nav.location': { en: 'Location & Map', ar: 'الموقع والخريطة' },
  'nav.openNow': { en: 'Open Now in Zamalek', ar: 'مفتوح الآن في الزمالك' },
  'nav.opensAt': { en: 'Opens at 8:00 AM', ar: 'يفتح في 8:00 صباحاً' },
  'nav.hoursShort': { en: 'Daily 8:00 AM – 11:00 PM', ar: 'يومياً 8:00 ص – 11:00 م' },
  'nav.wifi': { en: 'Wi-Fi', ar: 'واي فاي' },
  'nav.wifiCopied': { en: 'Wi-Fi Copied!', ar: 'تم نسخ الواي فاي!' },
  'nav.tray': { en: 'Table Tray', ar: 'الصينية' },
  'nav.orderWhatsApp': { en: 'Order via WhatsApp', ar: 'اطلب عبر واتساب' },

  // Hero Section
  'hero.badge': { en: "Zamalek's Potluck Cafe", ar: 'كافيه البوتلاك في قلب الزمالك' },
  'hero.landmark': { en: 'Next to Cairo Marriott', ar: 'بجوار فندق ماريوت القاهرة' },
  'hero.title1': { en: 'Specialty Coffee &', ar: 'قهوة مختصة و' },
  'hero.titleHighlight': { en: 'Fresh Bites', ar: 'مخبوزات طازجة' },
  'hero.title2': { en: 'in the Heart of Zamalek.', ar: 'في قلب جزيرة الزمالك.' },
  'hero.subtitle': { 
    en: "Welcome to your neighborhood's potluck cafe. Grab a freshly roasted brew, head upstairs to unwind, or set up your remote workspace in our quiet library.",
    ar: 'مرحباً بكم في كافيه حيكم الدافئ. استمتع بقهوة محمصة طازجة، واصعد للطابق الثاني للاسترخاء أو إنجاز عملك في مكتبتنا الهادئة.'
  },
  'hero.viewMenu': { en: 'View Our Menu', ar: 'استعرض القائمة' },
  'hero.findUs': { en: 'Find Us / Directions', ar: 'كيف تصل إلينا / الخريطة' },
  'hero.orderWhatsApp': { en: 'Quick WhatsApp Order', ar: 'طلب سريع عبر واتساب' },
  'hero.roasteryTitle': { en: 'In-House Roastery', ar: 'محمصة داخلية' },
  'hero.roasteryDesc': { en: 'Columbian & Guji single-origin beans', ar: 'حبوب كولومبية وإثيوبية محمصة طازجة' },
  'hero.twoFloorsTitle': { en: 'Two Floors, Two Vibes', ar: 'طابقان بأجواء مختلفة' },
  'hero.twoFloorsDesc': { en: 'Lively coffee bar downstairs, quiet library up', ar: 'بار حيوي بالأسفل، ومكتبة هادئة بالأعلى' },
  'hero.allDayTitle': { en: 'All-Day Welcome', ar: 'نستقبلكم طوال اليوم' },
  'hero.allDayDesc': { en: 'Open 8:00 AM – 11:00 PM Daily', ar: 'يومياً من 8:00 صباحاً حتى 11:00 مساءً' },

  // Menu Section
  'menu.badge': { en: 'Interactive Dine-In & Takeaway Menu', ar: 'قائمة الصالة والطلبات الخارجية التفاعلية' },
  'menu.title': { en: 'Artisanal Bites & Specialty Brews', ar: 'أطباق طازجة ومشروبات مختصة' },
  'menu.subtitle': { 
    en: 'Freshly prepared all day on Zamalek island. From our signature single-origin flat whites and cold-brew date shakes to artisanal brown sourdough tartines.',
    ar: 'محضرة طازجة طوال اليوم في جزيرة الزمالك. من الفلات وايت المحمص محلياً وميلك شيك التمر إلى التارتين على خبز الساوردو الحرفي.'
  },
  'menu.serviceNotice': { en: 'All dine-in orders are subject to a 12% service charge • Tap to order directly via WhatsApp or add to your digital tray', ar: 'تخضع طلبات الصالة لرسوم خدمة 12% • اضغط للطلب الفوري عبر واتساب أو أضف إلى صينيتك' },
  'menu.searchPlaceholder': { en: 'Search coffee, breakfast, tartines, matcha...', ar: 'ابحث عن قهوة، فطور، تارتين، ماتشا...' },
  'menu.all': { en: 'All Menu', ar: 'الكل' },
  'menu.coffee': { en: 'Specialty Coffee', ar: 'القهوة المختصة' },
  'menu.hotDrinks': { en: 'Hot Drinks & Chai', ar: 'مشروبات ساخنة وشاي' },
  'menu.keepCool': { en: 'Keep Cool Drinks', ar: 'مشروبات باردة منعشة' },
  'menu.freshJuice': { en: 'Fresh Juices', ar: 'عصائر طازجة' },
  'menu.smoothies': { en: 'Shakes & Smoothies', ar: 'سموذي وميلك شيك' },
  'menu.breakfast': { en: 'All-Day Breakfast', ar: 'فطور طوال اليوم' },
  'menu.croissants': { en: 'Croissants', ar: 'كرواسون طازج' },
  'menu.tartines': { en: 'Sourdough Tartines', ar: 'تارتين ساوردو' },
  'menu.melts': { en: 'Artisanal Melts', ar: 'ميلت وتوست محمص' },
  'menu.salads': { en: 'Salads & Bowls', ar: 'سلطات وأطباق صحية' },
  'menu.extras': { en: 'Bakery & Extras', ar: 'مخبوزات وإضافات' },
  'menu.orderViaWhatsApp': { en: 'Order via WhatsApp', ar: 'اطلب عبر واتساب' },
  'menu.addToTray': { en: 'Add to Tray', ar: 'أضف للصينية' },
  'menu.egp': { en: 'EGP', ar: 'جنيه' },
  'menu.customizeAndOrder': { en: 'Customize & Order on WhatsApp', ar: 'تخصيص وطلب عبر واتساب' },
  'menu.selectOption': { en: 'Select Option:', ar: 'اختر الصنف / النكهة:' },
  'menu.selectMilk': { en: 'Milk Preference:', ar: 'نوع الحليب المفضل:' },
  'menu.directWhatsApp': { en: 'Direct WhatsApp Order', ar: 'طلب مباشر عبر واتساب' },

  // Two Floors Section
  'floors.badge': { en: 'Architectural Layout & Vibes', ar: 'التصميم المعماري والأجواء' },
  'floors.title': { en: 'Two Floors, Two Distinct Vibes', ar: 'طابقان.. تجربتان استثنائيتان' },
  'floors.subtitle': {
    en: 'Designed with Scandinavian warmth and residential comfort, Holm offers the perfect corner whether you crave morning coffee chats or silent focus with books.',
    ar: 'صُمم الكافيه بلمسات اسكندنافية دافئة وراحة منزلية ليوفر لك الركن المثالي سواء لحديث الصباح مع الأصدقاء أو التركيز التام مع الكتب.'
  },
  'floors.groundTitle': { en: 'Ground Floor: The Social Hub', ar: 'الطابق الأرضي: ملتقى الأصدقاء والنشاط' },
  'floors.groundSubtitle': { en: 'Lively, aromatic & community-centered', ar: 'أجواء مفعمة بالحيوية وعبق القهوة المحمصة' },
  'floors.secondTitle': { en: 'Second Floor: The Cozy Library & Study', ar: 'الطابق الثاني: المكتبة وركن الدراسة الهادئ' },
  'floors.secondSubtitle': { en: 'Quiet residential retreat & study sanctuary', ar: 'ملاذ هادئ للعمل والدراسة وقراءة الكتب' },

  // Roastery Section
  'roastery.badge': { en: 'Direct Micro-Roasting in Zamalek', ar: 'محمصة صغيرة متخصصة بالزمالك' },
  'roastery.title': { en: 'In-House Specialty Roastery', ar: 'محمصتنا المختصة داخل الكافيه' },
  'roastery.subtitle': {
    en: 'Slow-roasted in small batches right here on Al Sheikh Al Marsafi street to showcase single-origin terroir, vibrant sweetness, and delicate floral notes.',
    ar: 'تُحمص حبوب القهوة ببطء في دفعات صغيرة بشارع الشيخ المرصفي لتبرز نكهات المنشأ الطبيعية والحلاوة المميزة والنوتات العطرية.'
  },
  'roastery.selectBag': { en: 'Select Bag Size:', ar: 'اختر حجم العبوة:' },
  'roastery.selectGrind': { en: 'Select Grind Profile:', ar: 'اختر نوع الطحن:' },
  'roastery.orderBeansWhatsApp': { en: 'Order Beans via WhatsApp', ar: 'اطلب حبوب القهوة عبر واتساب' },
  'roastery.inStock': { en: 'Freshly Roasted • In Stock', ar: 'محمص طازجاً • متوفر حالياً' },

  // Catering Section
  'catering.badge': { en: 'Off-Site Event Pop-Up', ar: 'خدمة الفعاليات والمناسبات الخارجية' },
  'catering.title': { en: 'The Holm Ice Cream & Cold Brew Cart', ar: 'عربة آيس كريم وكولد برو هولم المتنقلة' },
  'catering.subtitle': {
    en: 'Bring the Scandinavian aesthetic and artisanal flavors of Holm Cafe directly to your wedding, private garden birthday, or corporate pop-up in Cairo.',
    ar: 'انقل سحر هولم كافيه ونكهات الجيلاتو والكولد برو الفاخرة مباشرة إلى حفل زفافك، عيد ميلادك في الحديقة، أو فعالية شركتك في القاهرة.'
  },
  'catering.bookOnWhatsApp': { en: 'Book Cart via WhatsApp', ar: 'احجز العربة عبر واتساب' },
  'catering.estimatedPackage': { en: 'Estimated Package', ar: 'التكلفة التقديرية' },
  'catering.guests': { en: 'Guests', ar: 'ضيوف' },
  'catering.includeColdBrew': { en: 'Include Nitro Cold Brew Tap Bar (+2,200 EGP)', ar: 'إضافة بار نيترو كولد برو على الصنبور (+2,200 جنيه)' },

  // Community & Reviews
  'community.badge': { en: 'Tag @HOLM_CAFE', ar: 'شارك صورك وتابعنا @HOLM_CAFE' },
  'community.title': { en: 'The Holmie Community', ar: 'عائلة ومجتمع هولم كافيه' },
  'community.subtitle': {
    en: 'From our iconic round mirrors to quiet thesis-writing afternoons upstairs, here is how Zamalek lives at Holm.',
    ar: 'من المرايا الدائرية الشهيرة إلى جلسات العمل والدراسة في الطابق العلوي، هكذا يعيش أهل الزمالك أوقاتهم في هولم.'
  },

  // Location & Contact
  'location.badge': { en: 'Zamalek Island, Cairo', ar: 'جزيرة الزمالك، القاهرة' },
  'location.title': { en: 'Find Us in Central Zamalek', ar: 'موقعنا في قلب الزمالك' },
  'location.subtitle': {
    en: 'Steps away from the historic Cairo Marriott Hotel. Stop by for an espresso, settle into our quiet library, or reach out to the Holmie team.',
    ar: 'على بعد خطوات من فندق ماريوت القاهرة التاريخي. تفضل بزيارتنا لتناول الإسبريسو أو العمل في المكتبة الهادئة.'
  },
  'location.getDirections': { en: 'Get Driving Directions', ar: 'الاتجاهات عبر خرائط جوجل' },
  'location.copyAddress': { en: 'Copy Full Address', ar: 'نسخ العنوان بالكامل' },
  'location.addressCopied': { en: 'Address Copied!', ar: 'تم نسخ العنوان!' },
  'location.sendMessage': { en: 'Send Message via WhatsApp', ar: 'تواصل معنا عبر واتساب' },
  'location.tapToCall': { en: 'Call Cafe (+20 10 21100462)', ar: 'اتصل بالكافيه (+20 10 21100462)' },

  // FAQ
  'faq.badge': { en: 'Frequently Asked Questions', ar: 'الأسئلة الشائعة' },
  'faq.title': { en: 'Everything You Need to Know', ar: 'كل ما تود معرفته عن هولم' },

  // Footer
  'footer.slogan': { en: "Your neighborhood's potluck cafe.", ar: 'كافيه البوتلاك الدافئ في حيكم.' },
  'footer.description': {
    en: 'Scandinavian minimalist design meets warm residential comfort. Two floors dedicated to single-origin specialty coffee, artisanal sourdough brunch, and quiet remote workspaces.',
    ar: 'تصميم اسكندنافي بسيط يلتقي بالراحة المنزلية. طابقان مخصصان للقهوة المختصة المحمصة طازجة، الفطور الحرفي، ومساحات العمل الهادئة.'
  },
  'footer.backToTop': { en: 'Back to top', ar: 'العودة للأعلى' },
  'footer.rights': { en: 'All rights reserved. Zamalek, Cairo, Egypt.', ar: 'جميع الحقوق محفوظة. الزمالك، القاهرة، مصر.' },

  // Tray Drawer
  'tray.title': { en: 'Your Table Tray', ar: 'صينية طلباتك' },
  'tray.emptyTitle': { en: 'Your tray is empty', ar: 'صينيتك فارغة حالياً' },
  'tray.emptyDesc': { en: 'Browse our menu to add specialty coffees, all-day brunch, and fresh shakes.', ar: 'استعرض القائمة لإضافة قهوة مختصة، أطباق فطور ساوردو، ومشروبات منعشة.' },
  'tray.dineIn': { en: 'Dine-In (12% service)', ar: 'تناول بالصالة (+12% خدمة)' },
  'tray.takeaway': { en: 'Takeaway / To-Go', ar: 'طلب خارجي (سفري)' },
  'tray.delivery': { en: 'Zamalek Delivery', ar: 'توصيل داخل الزمالك' },
  'tray.tableSpot': { en: 'Table / Seating Spot:', ar: 'رقم الطاولة / المكان:' },
  'tray.tablePlaceholder': { en: 'e.g. 2nd floor window', ar: 'مثال: بجوار نافذة الطابق الثاني' },
  'tray.guestName': { en: 'Guest Name (Optional):', ar: 'اسم العميل (اختياري):' },
  'tray.namePlaceholder': { en: 'e.g. Karim', ar: 'مثال: كريم' },
  'tray.orderNotes': { en: 'Special Instructions / Notes:', ar: 'تعليمات أو ملاحظات خاصة:' },
  'tray.notesPlaceholder': { en: 'e.g. Extra hot, oat milk, sugar on side', ar: 'مثال: حار جداً، سكر خارجي...' },
  'tray.subtotal': { en: 'Items Subtotal:', ar: 'المجموع الفرعي:' },
  'tray.serviceCharge': { en: 'Dine-In Service (12%):', ar: 'خدمة الصالة (12%):' },
  'tray.estimatedTotal': { en: 'Estimated Total:', ar: 'الإجمالي التقديري:' },
  'tray.sendWhatsApp': { en: 'Order via WhatsApp Now', ar: 'إرسال الطلب عبر واتساب الآن' },
  'tray.copySlip': { en: 'Copy Order Slip', ar: 'نسخ فاتورة الطلب' },
  'tray.slipCopied': { en: 'Slip Copied!', ar: 'تم نسخ الفاتورة!' },
  'tray.clear': { en: 'Clear', ar: 'مسح الكل' },
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('holm_language');
      return saved === 'ar' || saved === 'en' ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('holm_theme');
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch {
      return 'light';
    }
  });

  // Apply language, RTL/LTR attributes
  useEffect(() => {
    try {
      localStorage.setItem('holm_language', language);
    } catch {
      // ignore
    }
    const root = document.documentElement;
    root.setAttribute('lang', language);
    root.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
  }, [language]);

  // Apply dark mode classes
  useEffect(() => {
    try {
      localStorage.setItem('holm_theme', theme);
    } catch {
      // ignore
    }
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const setTheme = (t: Theme) => {
    setThemeState(t);
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const t = (key: string, fallback?: string): string => {
    const entry = translations[key];
    if (!entry) return fallback || key;
    return entry[language] || fallback || key;
  };

  const dir: 'ltr' | 'rtl' = language === 'ar' ? 'rtl' : 'ltr';
  const isRTL = language === 'ar';

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        theme,
        setTheme,
        toggleTheme,
        dir,
        isRTL,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
