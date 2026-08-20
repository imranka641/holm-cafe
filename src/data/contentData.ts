export const BUSINESS_INFO = {
  name: 'Holm Cafe',
  nameAr: 'هولم كافيه',
  slogan: "Your neighborhood's potluck cafe.",
  sloganAr: 'كافيه البوتلاك الدافئ في حيكم بالزمالك.',
  address: '14 Al Sheikh Al Marsafi Street, Omar Al Khayam, Zamalek, Cairo Governorate, 4270151, Egypt.',
  addressAr: '١٤ شارع الشيخ المرصفي، عمر الخيام، جزيرة الزمالك، محافظة القاهرة، مصر.',
  shortAddress: '14 Al Sheikh Al Marsafi St, Zamalek, Cairo',
  shortAddressAr: '١٤ شارع الشيخ المرصفي، الزمالك، القاهرة',
  landmark: 'Located in central Zamalek, just steps from the Cairo Marriott Hotel.',
  landmarkAr: 'في قلب الزمالك، على بعد خطوات قليلة من فندق ماريوت القاهرة التاريخي.',
  phone: '+20 10 21100462',
  phoneRaw: '+201021100462',
  email: 'hello@holmcafe.com',
  hours: 'Open Daily from 8:00 AM to 11:00 PM',
  hoursAr: 'يومياً من الساعة ٨:٠٠ صباحاً حتى ١١:٠٠ مساءً',
  openHour: 8,
  closeHour: 23,
  wifiName: 'HOLMCAFE',
  wifiNote: 'High-speed fiber connection available on both floors. Ask your friendly Holmie for today’s password!',
  wifiNoteAr: 'إنترنت فايبر فائق السرعة متاح في الطابقين. اسأل الباريستا عن كلمة السر اليومية!',
  serviceCharge: 'All dine-in prices are subject to a 12% service charge.',
  serviceChargeAr: 'تخضع جميع طلبات الصالة لرسوم خدمة بنسبة ١٢٪.',
  instagramHandle: '@HOLM_CAFE',
  instagramUrl: 'https://instagram.com/HOLM_CAFE',
  mapCoordinates: {
    lat: 30.0587,
    lng: 31.2215,
  },
  googleMapsLink: 'https://maps.google.com/?q=14+Al+Sheikh+Al+Marsafi+Street+Zamalek+Cairo+Egypt',
};

export const FLOORS_DATA = [
  {
    id: 'ground-floor',
    name: 'Ground Floor: The Social Hub',
    nameAr: 'الطابق الأرضي: ملتقى الأصدقاء والنشاط',
    tagline: 'Lively, aromatic & community-centered',
    taglineAr: 'أجواء حيوية، عبق القهوة، ومحادثات دافئة',
    shortDesc: 'The bustling heart of Holm Cafe. Watch our baristas pull single-origin shots on the custom La Marzocco, sample morning warm pastries, and enjoy lively conversations with friends under warm sculptural wooden ceiling baffles.',
    shortDescAr: 'القلب النابض لكافيه هولم. شاهد الباريستا أثناء استخلاص الإسبريسو على ماكينة لا مارزوكو الحرفية، وتذوق الكرواسون والمخبوزات الطازجة صباحاً مع إطلالة شارع المرصفي.',
    atmosphere: 'Active & Energizing',
    atmosphereAr: 'حيوي، مشرق ومليء بالطاقة',
    bestFor: ['Coffee Catch-ups with Friends', 'Quick Morning Espresso & Croissant', 'Casual Business Chats', 'Pastry Counter Tasting'],
    bestForAr: ['لقاءات القهوة مع الأصدقاء', 'إسبريسو وكرواسون الصباح السريع', 'جلسات العمل الودية', 'تذوق المخبوزات والحلويات'],
    amenities: [
      { label: 'Acoustics', labelAr: 'الأجواء الصوتية', value: 'Upbeat background vinyl & cafe buzz', valueAr: 'موسيقى فينيل خفيفة وهمسات الكافيه' },
      { label: 'Seating', labelAr: 'طبيعة الجلسات', value: 'Communal banquettes & sidewalk window perches', valueAr: 'طاولات خشبية ومقاعد مطلة على الشارع' },
      { label: 'Barista Counter', labelAr: 'ركن الباريستا', value: 'Open-concept La Marzocco espresso & V60 station', valueAr: 'بار مفتوح لماكينة لا مارزوكو والتقطير اليدوي' },
      { label: 'Accessibility', labelAr: 'سهولة الوصول', value: 'Direct street-level entrance on Al Sheikh Al Marsafi', valueAr: 'مدخل مباشر من مستوى الشارع' },
    ],
    heroImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop',
    accentColor: 'from-[#D97706]/10 to-[#FAF7F2]',
    quote: '"The street-facing window seats in the morning, watching Zamalek wake up with a flat white, are unbeatable."',
    quoteAr: '"الجلوس بجوار النافذة في الصباح الباكر ومشاهدة شوارع الزمالك تستيقظ مع كوب فلات وايت هو أفضل بداية لليوم."'
  },
  {
    id: 'second-floor',
    name: 'Second Floor: The Cozy Hideaway & Library',
    nameAr: 'الطابق الثاني: المكتبة وركن الدراسة الهادئ',
    tagline: 'Quiet residential retreat & study sanctuary',
    taglineAr: 'ملاذ سكني هادئ مخصص للدراسة والعمل العميق',
    shortDesc: 'Ascend the wooden stairs into our residential haven. Surrounded by floor-to-ceiling curated bookshelves, soft amber lighting, and deep plush sofas, this space is purpose-built for focus, deep reading, thesis writing, and quiet contemplation.',
    shortDescAr: 'اصعد الدرج الخشبي إلى واحة الهدوء في الطابق العلوي. محاطاً بمكتبات الكتب المنتقاة من الأرض للسقف، والإضاءة الدافئة والمقاعد المريحة المجهزة للتركيز والدراسة ومطالعة الكتب.',
    atmosphere: 'Calm, Studious & Residential',
    atmosphereAr: 'هادئ، دافئ ومناسب للتركيز التام',
    bestFor: ['Remote Freelance & Deep Work', 'University & Thesis Study', 'Avid Readers & Book Clubs', 'Quiet One-on-One Consultations'],
    bestForAr: ['العمل عن بُعد والتركيز العميق', 'المذاكرة وإعداد أبحاث الماجستير', 'عشاق القراءة ونوادي الكتب', 'الاجتماعات الفردية الهادئة'],
    amenities: [
      { label: 'Workstations', labelAr: 'محطات العمل', value: 'Abundant power outlets at every desk & booth', valueAr: 'منافذ كهرباء وفيرة عند كل طاولة ومقعد' },
      { label: 'Atmosphere', labelAr: 'الإضاءة', value: 'Soft Scandinavian warm amber pendant lights', valueAr: 'إضاءة كهرمانية اسكندنافية مريحة للعين' },
      { label: 'Curated Library', labelAr: 'المكتبة المنتقاة', value: 'Architecture, philosophy, art, and classic literature', valueAr: 'كتب معمارية، فلسفة، فنون وروايات عالمية' },
      { label: 'Seating', labelAr: 'المقاعد', value: 'Deep velvet armchairs, oak study desks, and quiet corners', valueAr: 'أرائك مخملية مريحة ومكاتب خشب بلوط' },
    ],
    heroImage: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1200&auto=format&fit=crop',
    accentColor: 'from-[#8B5E3C]/10 to-[#FAF7F2]',
    quote: '"Feels like the dream personal study room you always wished you had in Zamalek."',
    quoteAr: '"تشعر وكأنك في غرفة مكتبتك الشخصية التي لطالما تمنيتها في قلب الزمالك."'
  }
];

export const ICE_CREAM_FLAVORS = [
  { id: 'salted-caramel-date', name: 'Siwa Salted Caramel & Date', nameAr: 'كراميل مملح مع تمر سيوة الطبيعي', desc: 'Creamy date nectar ripple with pink Himalayan rock salt', descAr: 'كريمة تمر طبيعية غنية مع رشة ملح الهيمالايا الوردي' },
  { id: 'espresso-crunch', name: 'Holm Single-Origin Espresso Crunch', nameAr: 'إسبريسو كرانش من قهوة هولم المحمصة', desc: 'Made with our Colombian Huila roast and caramelized cacao nibs', descAr: 'محضر من محصول كولومبيا هويلا مع رقائق الكاكاو المكرملة' },
  { id: 'pistachio-dream', name: 'Toasted Aleppo Pistachio Gelato', nameAr: 'جيلاتو الفستق الحلبي المحمص الفاخر', desc: '100% pure roasted pistachio butter & roasted crunchy kernels', descAr: 'زبدة فستق حلبي نقية ١٠٠٪ مع حبات الفستق المقرمشة' },
  { id: 'dark-choc-oat', name: 'Belgian Dark Chocolate Oat (Vegan)', nameAr: 'شوكولاتة بلجيكية داكنة بالشوفان (نباتي)', desc: 'Rich 70% dairy-free dark chocolate with smooth oat cream', descAr: 'شوكولاتة داكنة ٧٠٪ خالية من مشتقات الحليب مع حليب الشوفان' },
  { id: 'mango-passion', name: 'Fresh Egyptian Mango & Passionfruit Sorbet (Vegan)', nameAr: 'سوربيه المانجو المصرية مع الباشن فروت (نباتي)', desc: 'Bright, fruity, zesty, and 100% natural fruit puree', descAr: 'مزيج فاكهي منعش من هريس المانجو المصرية والباشن فروت الطبيعي' },
  { id: 'rose-cardamom', name: 'Damascene Rosewater & Cardamom Cream', nameAr: 'كريمة ماء الورد الدمشقي والهيل العربي', desc: 'Subtle botanical infusion inspired by Cairo heritage', descAr: 'نكهة شرقية تراثية خفيفة مستوحاة من عبق القاهرة القديمة' },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    user: '@nour_cairo',
    caption: 'Found my permanent remote working corner upstairs at @HOLM_CAFE ☕📚 Best flat white on Zamalek island!',
    captionAr: 'وجدت ركني المفضل للعمل عن بعد في الطابق الثاني بهولم كافيه ☕📚 أروع فلات وايت في الزمالك!',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600&auto=format&fit=crop',
    likes: '482',
    tag: '#HolmCafeZamalek'
  },
  {
    id: 'ig-2',
    user: '@tarek_explores',
    caption: 'Mandatory mirror check-in before heading to the second-floor library. That Scandinavian wooden ceiling is pure art.',
    captionAr: 'صورة المرآة الشهيرة عند المدخل قبل الصعود لمكتبة الطابق الثاني. السقف الخشبي المعماري تحفة فنية.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop',
    likes: '629',
    tag: '#PotluckCafe'
  },
  {
    id: 'ig-3',
    user: '@maya_eats_egypt',
    caption: 'The Super Avo on brown sourdough + Up-Date shake is the undisputed brunch champion of Cairo.',
    captionAr: 'تارتين الأفوكادو على خبز الساوردو وميلك شيك التمر الطبيعي.. ألذ فطور صباحي في القاهرة.',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=600&auto=format&fit=crop',
    likes: '891',
    tag: '#ArtisanalBrunch'
  },
  {
    id: 'ig-4',
    user: '@karim_roasts',
    caption: 'Taking home a fresh bag of the Ethiopian Guji single origin roasted in-house. Notes of peach & wild jasmine are wild!',
    captionAr: 'اشتريت كيس حبوب إثيوبيا قوجي المحمصة طازجة بمحمصتهم. نكهات الخوخ والياسمين ساحرة في الـ V60!',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=600&auto=format&fit=crop',
    likes: '512',
    tag: '#SingleOrigin'
  },
  {
    id: 'ig-5',
    user: '@salma_reads',
    caption: 'Quiet hours, an iced Spanish latte, and finishing my novel upstairs. Thank you Holm for this sanctuary in Cairo.',
    captionAr: 'ساعات من الهدوء مع سبانيش لاتيه بارد ومطالعة روايتي المفضلة في الطابق العلوي. واحة حقيقية للسكينة.',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop',
    likes: '744',
    tag: '#ZamalekSanctuary'
  },
  {
    id: 'ig-6',
    user: '@hassan_arch',
    caption: 'The way the light filters through the floor-to-ceiling windows on Marsafi street at 9 AM is magical.',
    captionAr: 'دخول ضوء الشمس الصباحي عبر النوافذ الزجاجية المطلة على شارع المرصفي يعطي طاقة لا توصف.',
    image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=600&auto=format&fit=crop',
    likes: '390',
    tag: '#MorningLight'
  }
];

export const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Dina Mansour',
    authorAr: 'دينا منصور',
    role: 'Zamalek Resident & Architect',
    roleAr: 'مهندسة معمارية ومن سكان الزمالك',
    rating: 5,
    text: 'Holm is genuinely my second home on the island. The Scandinavian aesthetic, the smell of freshly roasted Colombian beans, and the absolute tranquility of the second floor library make it irreplaceable.',
    textAr: 'هولم كافيه هو بيتي الثاني بالمعنى الحرفي في الزمالك. التصميم الاسكندنافي البسيط، رائحة القهوة الكولومبية المحمصة، والهدوء التام في مكتبة الطابق الثاني تجعله مكاناً لا مثيل له.',
    date: 'February 2026',
    dateAr: 'فبراير ٢٠٢٦'
  },
  {
    id: 'rev-2',
    author: 'Youssef El-Kassas',
    authorAr: 'يوسف القصاص',
    role: 'Tech Lead & Remote Worker',
    roleAr: 'مبرمج ومؤسس تقني',
    rating: 5,
    text: 'As a remote developer, finding reliable fiber Wi-Fi and ample power sockets in Cairo is tough. The upstairs lounge at Holm has both, plus incredible single-origin flat whites that keep me coding all afternoon.',
    textAr: 'كمبرمج يعمل عن بُعد، من الصعب إيجاد إنترنت فايبر سريع ومقابس كهرباء متوفرة في القاهرة. الطابق العلوي في هولم يوفر كل ذلك مع أفضل فلات وايت في المدينة.',
    date: 'January 2026',
    dateAr: 'يناير ٢٠٢٦'
  },
  {
    id: 'rev-3',
    author: 'Farida Hegazy',
    authorAr: 'فريدة حجازي',
    role: 'Food & Lifestyle Writer',
    roleAr: 'كاتبة في مجال الطهي وأسلوب الحياة',
    rating: 5,
    text: 'We booked the Holm Ice Cream & Cold Brew Cart for our outdoor engagement garden party in Zamalek. Our guests are still raving about the Siwa Date Gelato and the draft cold brew. Outstanding service!',
    textAr: 'حجزنا عربة آيس كريم وكولد برو هولم لحفل خطوبتنا بالحديقة في الزمالك. ما زال الضيوف يتحدثون عن جيلاتو تمر سيوة والقهوة الباردة المنعشة. خدمة راقية للغاية!',
    date: 'December 2025',
    dateAr: 'ديسمبر ٢٠٢٥'
  }
];

export const FAQS = [
  {
    question: 'Where is Holm Cafe located in Zamalek?',
    questionAr: 'أين يقع هولم كافيه بالضبط في الزمالك؟',
    answer: 'We are situated at 14 Al Sheikh Al Marsafi Street, Omar Al Khayam, Zamalek — just steps away from the historic Cairo Marriott Hotel. Street parking and walking access are easy.',
    answerAr: 'يقع هولم كافيه في ١٤ شارع الشيخ المرصفي، عمر الخيام، جزيرة الزمالك — على بعد خطوات قليلة من فندق ماريوت القاهرة. يسهل الوصول إلينا سيراً على الأقدام أو بالسيارة.'
  },
  {
    question: 'How do I place an order via WhatsApp?',
    questionAr: 'كيف يمكنني الطلب عبر واتساب؟',
    answer: 'Simply tap the "Order via WhatsApp" button on any menu item, coffee beans, or catering package, or add items to your Table Tray and hit "Order via WhatsApp". It will instantly open WhatsApp with your pre-filled order details ready to send to our Zamalek barista team (+20 10 21100462).',
    answerAr: 'بكل سهولة، اضغط على زر "اطلب عبر واتساب" عند أي صنف في القائمة أو حبوب القهوة أو عربة الآيس كريم، أو أضف طلباتك لصينيتك واضغط "إرسال عبر واتساب". سيتم فتح تطبيق واتساب فوراً برسالة مجهزة بكل تفاصيل طلبك لإرسالها لفريق العمل (+20 10 21100462).'
  },
  {
    question: 'What are your operating hours?',
    questionAr: 'ما هي مواعيد العمل الرسمية؟',
    answer: 'Holm Cafe is open 7 days a week from 8:00 AM until 11:00 PM. Our full breakfast and brunch menu is served all day.',
    answerAr: 'نستقبلكم يومياً طوال أيام الأسبوع من الساعة ٨:٠٠ صباحاً حتى ١١:٠٠ مساءً، وتتوفر قائمة الفطور والمخبوزات طوال اليوم.'
  },
  {
    question: 'Is there fast Wi-Fi and power outlets for working/studying?',
    questionAr: 'هل يتوفر إنترنت فايبر سريع ومقابس كهرباء للعمل والمذاكرة؟',
    answer: 'Yes! High-speed dedicated fiber Wi-Fi is available across both floors (network: HOLMCAFE). Our second-floor library study lounge is specifically tailored for laptops, with power outlets at nearly every desk and booth.',
    answerAr: 'نعم بالتأكيد! يتوفر إنترنت فايبر عالي السرعة في كلا الطابقين (شبكة: HOLMCAFE). الطابق الثاني مجهز بالكامل للمذاكرة والعمل بأجهزة اللابتوب مع مقابس كهرباء عند كل طاولة ومقعد.'
  },
  {
    question: 'Do you offer non-dairy milk and vegan options?',
    questionAr: 'هل تتوفر بدائل حليب نباتية وخيارات للأشخاص النباتيين؟',
    answer: 'Absolutely. We offer premium Oat Milk, Almond Milk, and Coconut Milk. Our menu features clearly labeled vegan and vegetarian dishes, including sourdough tartines, smoothies, bowls, and dairy-free ice creams.',
    answerAr: 'نعم بكل تأكيد. نوفر حليب الشوفان، حليب اللوز، وحليب جوز الهند. كما تضم قائمتنا أطباقاً نباتية مميزة مثل تارتين الساوردو، السموذي، والجيلاتو الخالي من مشتقات الحليب.'
  },
  {
    question: 'How do I book the Mobile Ice Cream & Cold Brew Cart for events?',
    questionAr: 'كيف يمكنني حجز عربة الآيس كريم والقهوة المتنقلة للفعاليات؟',
    answer: 'You can use our interactive Catering Calculator on this page to select your guest count, gelato flavors, and cold brew options, then click "Book Cart via WhatsApp" to instantly connect with our event manager.',
    answerAr: 'يمكنك استخدام حاسبة الفعاليات التفاعلية في قسم الحفلات لاختيار عدد الضيوف ونكهات الجيلاتو والقهوة، ثم الضغط على "احجز العربة عبر واتساب" للتواصل المباشر مع مسؤول الفعاليات.'
  }
];
