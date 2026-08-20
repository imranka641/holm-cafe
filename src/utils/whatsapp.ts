import { MenuItem, TrayItem, CoffeeBean, CateringInquiry, Language } from '../types';
import { BUSINESS_INFO } from '../data/contentData';

const WHATSAPP_PHONE = '201021100462'; // Zamalek branch number without '+'

/**
 * Generate a WhatsApp URL with properly formatted and encoded pre-filled message
 */
export const createWhatsAppUrl = (text: string): string => {
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
};

/**
 * Single item direct WhatsApp order link
 */
export const getSingleItemWhatsAppUrl = (
  item: MenuItem,
  options?: {
    selectedOption?: string;
    selectedMilk?: string;
    quantity?: number;
    notes?: string;
    orderType?: 'dine-in' | 'takeaway' | 'delivery';
    locationOrTable?: string;
  },
  lang: Language = 'en'
): string => {
  const qty = options?.quantity || 1;
  const milk = options?.selectedMilk;
  const opt = options?.selectedOption;
  const notes = options?.notes;
  const orderType = options?.orderType || 'takeaway';
  const locationOrTable = options?.locationOrTable;

  const extraMilkPrice = milk && milk.includes('+55') ? 55 : 0;
  const unitPrice = item.price + extraMilkPrice;
  const totalPrice = unitPrice * qty;

  const isAr = lang === 'ar';
  const itemName = isAr ? (item.nameAr || item.name) : item.name;

  let message = '';
  if (isAr) {
    message = `👋 مرحباً هولم كافيه (فرع الزمالك)!

☕ *أود طلب الصنف التالي عبر واتساب:*
• *${qty}x ${itemName}*
${opt ? `  - الاختيار: ${opt}\n` : ''}${milk ? `  - نوع الحليب: ${milk}\n` : ''}  - السعر التقديري: ${totalPrice} جنيه (${unitPrice} جنيه لكل قطعة)

📍 *نوع الطلب:* ${
      orderType === 'dine-in'
        ? `تناول داخل الكافيه ${locationOrTable ? `(طاولة / مكان: ${locationOrTable})` : ''}`
        : orderType === 'delivery'
        ? `توصيل داخل الزمالك ${locationOrTable ? `(العنوان: ${locationOrTable})` : ''}`
        : 'استلام سفري (Takeaway)'
    }
${notes ? `📝 *ملاحظات خاصة:* ${notes}\n` : ''}
يرجى تأكيد استلام الطلب وتجهيزه. شكراً لكم!`;
  } else {
    message = `👋 Hi Holm Cafe (Zamalek)!

☕ *I would like to order the following via WhatsApp:*
• *${qty}x ${itemName}*
${opt ? `  - Option: ${opt}\n` : ''}${milk ? `  - Milk: ${milk}\n` : ''}  - Estimated Price: ${totalPrice} EGP (${unitPrice} EGP each)

📍 *Order Type:* ${
      orderType === 'dine-in'
        ? `Dine-In ${locationOrTable ? `(Table/Spot: ${locationOrTable})` : ''}`
        : orderType === 'delivery'
        ? `Zamalek Delivery ${locationOrTable ? `(Address: ${locationOrTable})` : ''}`
        : 'Takeaway / Pickup'
    }
${notes ? `📝 *Special Notes:* ${notes}\n` : ''}
Please confirm my order and let me know the preparation time. Thank you!`;
  }

  return createWhatsAppUrl(message);
};

/**
 * Full Tray WhatsApp order link
 */
export const getTrayWhatsAppUrl = (
  tray: TrayItem[],
  options: {
    isDineIn: boolean;
    orderType?: 'dine-in' | 'takeaway' | 'delivery';
    tableOrAddress?: string;
    guestName?: string;
    notes?: string;
  },
  lang: Language = 'en'
): string => {
  const isAr = lang === 'ar';
  const subtotal = tray.reduce((acc, current) => {
    let itemPrice = current.item.price;
    if (current.selectedMilk && current.selectedMilk.includes('+55')) {
      itemPrice += 55;
    }
    return acc + itemPrice * current.quantity;
  }, 0);

  const serviceCharge = options.isDineIn ? Math.round(subtotal * 0.12) : 0;
  const total = subtotal + serviceCharge;
  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  let message = '';
  if (isAr) {
    const itemsList = tray
      .map((t) => {
        const name = t.item.nameAr || t.item.name;
        const opt = t.selectedOptionAr || t.selectedOption;
        const milk = t.selectedMilkAr || t.selectedMilk;
        const extra = t.selectedMilk?.includes('+55') ? 55 : 0;
        const itemTotal = (t.item.price + extra) * t.quantity;
        return `• *${t.quantity}x ${name}*${opt ? ` (${opt})` : ''}${milk ? ` [${milk}]` : ''} — ${itemTotal} جنيه`;
      })
      .join('\n');

    message = `🏛️ *طلب جديد من صينية هولم كافيه — الزمالك*
⏰ *الوقت:* ${now}
👤 *اسم العميل:* ${options.guestName || 'عميل هولم'}
📍 *نوع الطلب:* ${
      options.isDineIn
        ? `تناول بالكافيه (طاولة: ${options.tableOrAddress || 'داخل الصالة'})`
        : options.orderType === 'delivery'
        ? `توصيل بالزمالك (العنوان: ${options.tableOrAddress || 'غير محدد'})`
        : `استلام سفري (${options.tableOrAddress || 'من البار'})`
    }
----------------------------------
🛒 *الأصناف المطلوبة:*
${itemsList}
----------------------------------
💰 *المجموع الفرعي:* ${subtotal} جنيه
${options.isDineIn ? `🧾 *خدمة الصالة (12%):* ${serviceCharge} جنيه\n` : ''}✨ *الإجمالي الكلي:* ${total} جنيه
${options.notes ? `\n📝 *ملاحظات إضافية:* ${options.notes}` : ''}

يرجى تأكيد استلام الطلب وبدء التحضير. شكراً لكم!`;
  } else {
    const itemsList = tray
      .map((t) => {
        const extra = t.selectedMilk?.includes('+55') ? 55 : 0;
        const itemTotal = (t.item.price + extra) * t.quantity;
        return `• *${t.quantity}x ${t.item.name}*${t.selectedOption ? ` (${t.selectedOption})` : ''}${
          t.selectedMilk ? ` [${t.selectedMilk}]` : ''
        } — ${itemTotal} EGP`;
      })
      .join('\n');

    message = `🏛️ *NEW ORDER SLIP — HOLM CAFE ZAMALEK*
⏰ *Time:* ${now}
👤 *Guest Name:* ${options.guestName || 'Holmie Guest'}
📍 *Order Type:* ${
      options.isDineIn
        ? `Dine-In (Table/Spot: ${options.tableOrAddress || 'Floor / Seating'})`
        : options.orderType === 'delivery'
        ? `Zamalek Delivery (Address: ${options.tableOrAddress || 'Not specified'})`
        : `Takeaway Pickup (${options.tableOrAddress || 'At Bar'})`
    }
----------------------------------
🛒 *Selected Items:*
${itemsList}
----------------------------------
💰 *Subtotal:* ${subtotal} EGP
${options.isDineIn ? `🧾 *Dine-In Service (12%):* ${serviceCharge} EGP\n` : ''}✨ *ESTIMATED TOTAL:* ${total} EGP
${options.notes ? `\n📝 *Special Notes:* ${options.notes}` : ''}

Please confirm my order and send payment/preparation details. Thank you!`;
  }

  return createWhatsAppUrl(message);
};

/**
 * Coffee Bean Roastery Order via WhatsApp
 */
export const getBeansWhatsAppUrl = (
  bean: CoffeeBean,
  weight: '250g' | '500g' | '1kg',
  grind: string,
  price: number,
  lang: Language = 'en'
): string => {
  const isAr = lang === 'ar';
  const beanName = isAr ? (bean.nameAr || bean.name) : bean.name;

  let message = '';
  if (isAr) {
    message = `👋 مرحباً محمصة هولم كافيه (الزمالك)!

☕ *أود طلب حبوب قهوة مختصة محمصة طازجة:*
• *النوع:* ${beanName}
• *الوزن:* ${weight}
• *نوع الطحن:* ${grind}
• *السعر:* ${price} جنيه

يرجى إفادتي بتوفر الكمية وموعد الاستلام أو التوصيل بالزمالك. شكراً!`;
  } else {
    message = `👋 Hi Holm Cafe Roastery (Zamalek)!

☕ *I would like to order fresh specialty roasted coffee beans:*
• *Bean:* ${bean.name} (${bean.origin})
• *Bag Size:* ${weight}
• *Grind Profile:* ${grind}
• *Total:* ${price} EGP

Please confirm availability and pickup / delivery in Zamalek. Thank you!`;
  }

  return createWhatsAppUrl(message);
};

/**
 * Ice Cream & Cold Brew Cart Catering Inquiry via WhatsApp
 */
export const getCateringWhatsAppUrl = (
  data: CateringInquiry,
  estimatedTotal: number,
  lang: Language = 'en'
): string => {
  const isAr = lang === 'ar';

  let message = '';
  if (isAr) {
    message = `🍦 *استفسار حجز عربة آيس كريم وكولد برو هولم كافيه المتنقلة*

👤 *الاسم:* ${data.fullName}
📞 *الهاتف:* ${data.phone}
🎉 *نوع الفعالية:* ${data.eventType}
📅 *تاريخ الفعالية المرغوب:* ${data.eventDate || 'قريباً'}
👥 *عدد الضيوف التقديري:* ${data.guestCount} فرد
📍 *الموقع / المنطقة:* ${data.location || 'القاهرة الكبرى'}
🍨 *نكهات الجيلاتو المختارة:* ${data.selectedFlavors.join('، ')}
☕ *إضافة بار نيترو كولد برو:* ${data.includeColdBrewBar ? 'نعم (+2,200 جنيه)' : 'لا'}
💰 *التكلفة التقديرية:* ~${estimatedTotal.toLocaleString()} جنيه
${data.notes ? `📝 *ملاحظات خاصة:* ${data.notes}\n` : ''}
يرجى التواصل معي لتأكيد التوافر وتفاصيل الحجز. شكراً لكم!`;
  } else {
    message = `🍦 *INQUIRY: THE HOLM MOBILE ICE CREAM & COLD BREW CART*

👤 *Name:* ${data.fullName}
📞 *Phone:* ${data.phone}
🎉 *Event Type:* ${data.eventType}
📅 *Desired Date:* ${data.eventDate || 'Upcoming'}
👥 *Guest Count:* ${data.guestCount} guests
📍 *Location/Area:* ${data.location || 'Greater Cairo'}
🍨 *Selected Gelato Flavors:* ${data.selectedFlavors.join(', ')}
☕ *Nitro Cold Brew Bar Add-On:* ${data.includeColdBrewBar ? 'Yes (+2,200 EGP)' : 'No'}
💰 *Estimated Package Total:* ~${estimatedTotal.toLocaleString()} EGP
${data.notes ? `📝 *Special Notes:* ${data.notes}\n` : ''}
Please contact me to confirm availability and discuss booking details. Thank you!`;
  }

  return createWhatsAppUrl(message);
};

/**
 * Quick General WhatsApp Chat
 */
export const getGeneralWhatsAppUrl = (topic?: string, lang: Language = 'en'): string => {
  const isAr = lang === 'ar';
  const text = isAr
    ? `مرحباً هولم كافيه الزمالك! ${topic ? `أود الاستفسار بخصوص: ${topic}` : 'أود التحدث مع فريق العمل بخصوص المنيو والخدمات.'}`
    : `Hi Holm Cafe Zamalek! ${topic ? `I would like to inquire about: ${topic}` : 'I would like to speak with your team about the menu and services.'}`;
  return createWhatsAppUrl(text);
};
