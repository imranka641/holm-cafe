import React, { useState } from 'react';
import { Sparkles, Calendar, Users, MapPin, Check, Heart, Coffee, Send, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { ICE_CREAM_FLAVORS, BUSINESS_INFO } from '../data/contentData';
import { CateringInquiry } from '../types';
import { useApp } from '../context/AppContext';
import { getCateringWhatsAppUrl } from '../utils/whatsapp';

export const CateringCartSection: React.FC = () => {
  const { language, t, isRTL } = useApp();
  const [formData, setFormData] = useState<CateringInquiry>({
    fullName: '',
    email: '',
    phone: '',
    eventType: 'Private Party',
    eventDate: '',
    guestCount: 50,
    location: '',
    selectedFlavors: ['salted-caramel-date', 'espresso-crunch', 'pistachio-dream'],
    includeColdBrewBar: true,
    notes: '',
  });

  // Dynamic estimate calculation
  const baseRate = 4500;
  const guestRate = formData.guestCount * 85;
  const coldBrewAddon = formData.includeColdBrewBar ? 2200 : 0;
  const estimatedTotal = baseRate + guestRate + coldBrewAddon;

  const toggleFlavor = (flavorId: string) => {
    if (formData.selectedFlavors.includes(flavorId)) {
      if (formData.selectedFlavors.length > 2) {
        setFormData({
          ...formData,
          selectedFlavors: formData.selectedFlavors.filter((f) => f !== flavorId),
        });
      }
    } else {
      if (formData.selectedFlavors.length < 4) {
        setFormData({
          ...formData,
          selectedFlavors: [...formData.selectedFlavors, flavorId],
        });
      }
    }
  };

  const selectedFlavorNames = formData.selectedFlavors.map((fid) => {
    const f = ICE_CREAM_FLAVORS.find((fl) => fl.id === fid);
    return f ? (language === 'ar' ? f.nameAr : f.name) : fid;
  });

  return (
    <section id="catering" className="py-16 sm:py-24 bg-[#F5EFE6] dark:bg-[#160E0A] text-[#291811] dark:text-[#FAF7F2] border-y border-[#E8DEC8] dark:border-[#2C1810] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE0D2] dark:bg-[#25150E] text-[#8B5E3C] dark:text-[#E0A96D] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            <span>{t('catering.badge')}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#291811] dark:text-[#FAF7F2]">
            {t('catering.title')}
          </h2>

          <p className="text-[#5A3825] dark:text-[#D8C7B5] text-base sm:text-lg leading-relaxed">
            {t('catering.subtitle')}
          </p>
        </div>

        {/* Feature Grid & Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Visuals & What's Included */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative rounded-3xl overflow-hidden shadow-lg border border-[#E8DEC8] dark:border-[#3E2418] aspect-[16/10] bg-[#291811]">
              <img
                src="https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?q=80&w=1000&auto=format&fit=crop"
                alt="Holm Mobile Ice Cream and Coffee Cart service"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C110B]/85 via-transparent to-transparent" />
              <div className={`absolute bottom-4 ${isRTL ? 'right-4 left-4' : 'left-4 right-4'} text-white`}>
                <p className="font-serif text-lg font-bold">
                  {language === 'ar' ? 'جيلاتو يدوي الصنع وبار كولد برو فاخر' : 'Handcrafted Gelato & Cold Brew on Tap'}
                </p>
                <p className="text-xs text-[#D8C7B5]">
                  {language === 'ar' ? 'عربة خشبية اسكندنافية مجهزة مع باريستا متخصص' : 'Custom Scandinavian oak cart with parasol & dedicated barista'}
                </p>
              </div>
            </div>

            {/* Package Highlights */}
            <div className="bg-[#FAF7F2] dark:bg-[#180E09] p-6 rounded-3xl border border-[#E8DEC8] dark:border-[#2C1810] space-y-4 shadow-xs">
              <h3 className="font-serif text-xl font-bold text-[#291811] dark:text-[#FAF7F2]">
                {language === 'ar' ? 'ما يشمله حجز العربة في فعاليتك:' : "What's Included in Every Setup:"}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#5A3825] dark:text-[#D8C7B5]">
                {[
                  { en: 'Custom Scandinavian wooden cart & parasol', ar: 'عربة خشبية اسكندنافية ومظلة أنيقة' },
                  { en: 'Dedicated professional Holmie server/barista', ar: 'باريستا محترف مخصص طوال مدة الفعالية' },
                  { en: 'Up to 4 custom artisanal gelato flavors', ar: 'حتى ٤ نكهات جيلاتو طبيعي مختارة' },
                  { en: 'Artisanal waffle cones, paper cups & spoons', ar: 'أقماع وافل مقرمشة وأكواب وملاعق صديقة للبيئة' },
                  { en: 'Full setup, power management & cleanup', ar: 'التوصيل والتركيب والتنظيف الكامل' },
                  { en: 'Nitro cold brew & iced latte bar (optional)', ar: 'بار نيترو كولد برو ولاتيه مثلج (إضافي)' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                    <span>{language === 'ar' ? item.ar : item.en}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Flavor Showcase Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C] dark:text-[#E0A96D]">
                  {language === 'ar' ? 'اختر النكهات لعربتك (٢ إلى ٤ نكهات):' : 'Select Cart Flavors (2 to 4):'}
                </h4>
                <span className="text-xs text-[#5A3825] dark:text-[#D8C7B5]">
                  {formData.selectedFlavors.length} / 4 {language === 'ar' ? 'مختارة' : 'selected'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ICE_CREAM_FLAVORS.map((flavor) => {
                  const isSelected = formData.selectedFlavors.includes(flavor.id);
                  const fName = language === 'ar' ? flavor.nameAr : flavor.name;
                  const fDesc = language === 'ar' ? flavor.descAr : flavor.desc;

                  return (
                    <button
                      key={flavor.id}
                      type="button"
                      onClick={() => toggleFlavor(flavor.id)}
                      className={`p-3 rounded-2xl border text-start transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] border-[#291811] dark:border-white shadow-xs'
                          : 'bg-[#FAF7F2] dark:bg-[#180E09] text-[#291811] dark:text-[#FAF7F2] border-[#E8DEC8] dark:border-[#3E2418] hover:border-[#D97706]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold">{fName}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#D97706] shrink-0" />}
                      </div>
                      <p className={`text-[10px] mt-1 ${isSelected ? 'text-[#D8C7B5] dark:text-[#5A3825]' : 'text-[#8B5E3C] dark:text-[#A88B77]'}`}>
                        {fDesc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Event Calculator & WhatsApp Booking Form */}
          <div className="lg:col-span-6 bg-[#FAF7F2] dark:bg-[#180E09] p-6 sm:p-8 rounded-3xl border border-[#E8DEC8] dark:border-[#3E2418] shadow-lg space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C] dark:text-[#E0A96D]">
                {language === 'ar' ? 'حاسبة الفعاليات الفورية:' : 'Instant Event Calculator:'}
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#291811] dark:text-[#FAF7F2] mt-1">
                {language === 'ar' ? 'تخصيص باقة الحجز' : 'Customize Your Package'}
              </h3>
            </div>

            <div className="space-y-4">
              {/* Event Type & Guest Count */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2] mb-1">
                    {language === 'ar' ? 'نوع الفعالية:' : 'Event Type:'}
                  </label>
                  <select
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value as any })}
                    className="w-full bg-[#F3EDE2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-xl px-3 py-2 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none"
                  >
                    <option value="Private Party">{language === 'ar' ? 'حفل خاص / حديقة' : 'Private Party'}</option>
                    <option value="Wedding / Engagement">{language === 'ar' ? 'زفاف / خطوبة' : 'Wedding / Engagement'}</option>
                    <option value="Corporate Gathering">{language === 'ar' ? 'فعالية شركة / مؤتمر' : 'Corporate Gathering'}</option>
                    <option value="Birthday">{language === 'ar' ? 'عيد ميلاد' : 'Birthday Celebration'}</option>
                    <option value="Pop-Up / Brand Event">{language === 'ar' ? 'معرض / إطلاق علامة تجارية' : 'Pop-Up / Brand Event'}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2] mb-1">
                    {language === 'ar' ? 'عدد الضيوف:' : 'Guest Count:'} ({formData.guestCount} {t('catering.guests')})
                  </label>
                  <input
                    type="range"
                    min="30"
                    max="300"
                    step="10"
                    value={formData.guestCount}
                    onChange={(e) => setFormData({ ...formData, guestCount: parseInt(e.target.value, 10) })}
                    className="w-full accent-[#D97706] cursor-pointer mt-2"
                  />
                </div>
              </div>

              {/* Guest Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2] mb-1">
                    {language === 'ar' ? 'الاسم بالكامل:' : 'Full Name:'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder={language === 'ar' ? 'كريم الصاوي' : 'e.g. Karim El Sawy'}
                    className="w-full bg-[#F3EDE2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-xl px-3 py-2 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2] mb-1">
                    {language === 'ar' ? 'رقم الهاتف:' : 'Phone Number:'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+20 10 XXXX XXXX"
                    className="w-full bg-[#F3EDE2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-xl px-3 py-2 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
                  />
                </div>
              </div>

              {/* Date and Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2] mb-1">
                    {language === 'ar' ? 'تاريخ الفعالية:' : 'Event Date:'}
                  </label>
                  <input
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full bg-[#F3EDE2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-xl px-3 py-2 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2] mb-1">
                    {language === 'ar' ? 'الموقع / المنطقة:' : 'Location / Area:'}
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder={language === 'ar' ? 'الزمالك، التجمع، الشيخ زايد...' : 'Zamalek, New Cairo, 6th October...'}
                    className="w-full bg-[#F3EDE2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-xl px-3 py-2 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
                  />
                </div>
              </div>

              {/* Nitro Cold Brew Toggle Checkbox */}
              <div className="p-3 bg-[#F3EDE2] dark:bg-[#25150E] rounded-xl border border-[#D8C7B5] dark:border-[#3E2418] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Coffee className="w-4 h-4 text-[#D97706]" />
                  <span className="text-xs font-bold text-[#291811] dark:text-[#FAF7F2]">
                    {t('catering.includeColdBrew')}
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={formData.includeColdBrewBar}
                  onChange={(e) => setFormData({ ...formData, includeColdBrewBar: e.target.checked })}
                  className="w-4 h-4 accent-[#D97706] cursor-pointer"
                />
              </div>

              {/* Price Breakdown Banner */}
              <div className="p-4 rounded-2xl bg-[#EFE4D6] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] space-y-1.5 text-xs text-[#5A3825] dark:text-[#D8C7B5]">
                <div className="flex justify-between">
                  <span>{language === 'ar' ? 'باقة العربة الأساسية + الباريستا:' : 'Base Cart & Barista Package:'}</span>
                  <span className="font-semibold text-[#291811] dark:text-[#FAF7F2]">{baseRate.toLocaleString()} {t('menu.egp')}</span>
                </div>
                <div className="flex justify-between">
                  <span>{language === 'ar' ? `جيلاتو حرفي لـ (${formData.guestCount} ضيف):` : `Gelato for (${formData.guestCount} guests):`}</span>
                  <span className="font-semibold text-[#291811] dark:text-[#FAF7F2]">{guestRate.toLocaleString()} {t('menu.egp')}</span>
                </div>
                {formData.includeColdBrewBar && (
                  <div className="flex justify-between text-[#8B5E3C] dark:text-[#D4A373]">
                    <span>{language === 'ar' ? 'بار نيترو كولد برو على الصنبور:' : 'Nitro Cold Brew Tap Bar:'}</span>
                    <span>+2,200 {t('menu.egp')}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-[#291811] dark:text-[#FAF7F2] pt-2 border-t border-[#D8C7B5] dark:border-[#3E2418]">
                  <span>{t('catering.estimatedPackage')}</span>
                  <span className="text-[#D97706] font-extrabold">~{estimatedTotal.toLocaleString()} {t('menu.egp')}</span>
                </div>
              </div>

              {/* Action: Instant WhatsApp Booking Button */}
              <a
                href={getCateringWhatsAppUrl(
                  {
                    ...formData,
                    selectedFlavors: selectedFlavorNames,
                  },
                  estimatedTotal,
                  language
                )}
                target="_blank"
                rel="noreferrer"
                id="catering-book-whatsapp-btn"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white py-3.5 rounded-2xl text-sm font-bold shadow-md transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>{t('catering.bookOnWhatsApp')}</span>
              </a>

              <p className="text-center text-[11px] text-[#8B5E3C] dark:text-[#A88B77]">
                {language === 'ar' ? 'أو تواصل هاتفياً مباشرة: +20 10 21100462' : 'Or call our event concierge directly at +20 10 21100462'}
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
