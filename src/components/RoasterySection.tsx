import React, { useState } from 'react';
import { Flame, Coffee, Package, Check, Sparkles, MessageSquare, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { COFFEE_BEANS, GRIND_PROFILES } from '../data/roasteryData';
import { CoffeeBean } from '../types';
import { useApp } from '../context/AppContext';
import { getBeansWhatsAppUrl } from '../utils/whatsapp';

export const RoasterySection: React.FC = () => {
  const { language, t, isRTL } = useApp();
  const [selectedBean, setSelectedBean] = useState<CoffeeBean>(COFFEE_BEANS[0]);
  const [selectedSize, setSelectedSize] = useState<'250g' | '500g' | '1kg'>('250g');
  const [selectedGrind, setSelectedGrind] = useState<string>('whole-bean');
  const [customerNotes, setCustomerNotes] = useState<string>('');

  // Calculate dynamic price based on size
  const currentPrice =
    selectedSize === '250g'
      ? selectedBean.price250g
      : selectedSize === '500g'
      ? selectedBean.price500g
      : selectedBean.price1kg;

  const currentGrindObj = GRIND_PROFILES.find((g) => g.id === selectedGrind) || GRIND_PROFILES[0];
  const currentGrindLabel = language === 'ar' ? currentGrindObj.nameAr : currentGrindObj.name;

  return (
    <section id="roastery" className="py-16 sm:py-24 bg-[#FAF7F2] dark:bg-[#120B08] text-[#291811] dark:text-[#FAF7F2] relative transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Roastery Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE4D6] dark:bg-[#25150E] text-[#8B5E3C] dark:text-[#E0A96D] text-xs font-semibold uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5 text-[#D97706]" />
            <span>{t('roastery.badge')}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#291811] dark:text-[#FAF7F2]">
            {t('roastery.title')}
          </h2>

          <p className="text-[#5A3825] dark:text-[#D8C7B5] text-base sm:text-lg leading-relaxed">
            {t('roastery.subtitle')}
          </p>
        </div>

        {/* Bean Showcase & Interactive Bag Configurator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Bean Selector Cards */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C] dark:text-[#E0A96D]">
                {language === 'ar' ? 'اختر محصول القهوة المختصة:' : 'Select Specialty Bean:'}
              </h3>
              <span className="text-xs text-[#5A3825] dark:text-[#D8C7B5]">
                {COFFEE_BEANS.length} {language === 'ar' ? 'محاصيل محروزة' : 'Origins & Blends'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COFFEE_BEANS.map((bean) => {
                const isSelected = selectedBean.id === bean.id;
                const beanName = language === 'ar' && bean.nameAr ? bean.nameAr : bean.name;
                const beanOrigin = language === 'ar' && bean.originAr ? bean.originAr : bean.origin;
                const tastingNotes = language === 'ar' && bean.tastingNotesAr ? bean.tastingNotesAr : bean.tastingNotes;

                return (
                  <div
                    key={bean.id}
                    onClick={() => setSelectedBean(bean)}
                    id={`bean-card-${bean.id}`}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] border-[#291811] dark:border-white shadow-md scale-[1.01]'
                        : 'bg-[#F3EDE2] dark:bg-[#1E110B] text-[#291811] dark:text-[#FAF7F2] border-[#E8DEC8] dark:border-[#3E2418] hover:border-[#D97706]'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-1">
                        <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                          isSelected 
                            ? 'bg-[#D97706] text-white' 
                            : 'bg-[#EAE0D2] dark:bg-[#25150E] text-[#8B5E3C] dark:text-[#D4A373]'
                        }`}>
                          {language === 'ar' && bean.roastLevelAr ? bean.roastLevelAr : bean.roastLevel}
                        </span>
                        <span className="text-xs font-bold">
                          {bean.price250g} {t('menu.egp')} / 250g
                        </span>
                      </div>

                      <h4 className="font-serif font-bold text-base leading-tight">
                        {beanName}
                      </h4>

                      <p className={`text-xs ${isSelected ? 'text-[#D8C7B5] dark:text-[#5A3825]' : 'text-[#5A3825] dark:text-[#D8C7B5]'}`}>
                        {beanOrigin}
                      </p>

                      {/* Tasting Notes */}
                      <div className="flex flex-wrap gap-1 pt-1">
                        {tastingNotes.map((note, i) => (
                          <span
                            key={i}
                            className={`text-[10px] px-2 py-0.5 rounded-md ${
                              isSelected
                                ? 'bg-white/15 dark:bg-black/10 text-[#FAF7F2] dark:text-[#291811]'
                                : 'bg-[#FAF7F2] dark:bg-[#25150E] text-[#6B4423] dark:text-[#D4A373] border border-[#E8DEC8] dark:border-[#3E2418]'
                            }`}
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Selected Bean Deep Description */}
            <div className="p-5 rounded-2xl bg-[#F5EFE6] dark:bg-[#180E09] border border-[#E8DEC8] dark:border-[#2C1810] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8B5E3C] dark:text-[#E0A96D]">
                <Sparkles className="w-4 h-4 text-[#D97706]" />
                <span>{language === 'ar' ? 'تفاصيل المحصول والتحميص:' : 'Roast Profile & Terroir Details:'}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#5A3825] dark:text-[#D8C7B5] leading-relaxed">
                {language === 'ar' && selectedBean.descriptionAr ? selectedBean.descriptionAr : selectedBean.description}
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs text-[#6B4423] dark:text-[#C5B3A1] pt-1">
                <div>
                  <strong>{language === 'ar' ? 'المعالجة:' : 'Process:'}</strong> {language === 'ar' && selectedBean.processAr ? selectedBean.processAr : selectedBean.process}
                </div>
                <div>
                  <strong>{language === 'ar' ? 'الارتفاع:' : 'Altitude:'}</strong> {selectedBean.altitude}
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Order Configurator & WhatsApp Order */}
          <div className="lg:col-span-5 bg-[#FAF7F2] dark:bg-[#180E09] p-6 sm:p-7 rounded-3xl border border-[#E8DEC8] dark:border-[#3E2418] shadow-lg space-y-5">
            <div className="flex items-center justify-between border-b border-[#E8DEC8] dark:border-[#3E2418] pb-4">
              <div>
                <span className="text-xs font-bold text-[#8B5E3C] dark:text-[#E0A96D] uppercase tracking-wider">
                  {language === 'ar' ? 'تجهيز طلب القهوة:' : 'Bag Customizer:'}
                </span>
                <h3 className="font-serif text-xl font-bold text-[#291811] dark:text-[#FAF7F2]">
                  {language === 'ar' && selectedBean.nameAr ? selectedBean.nameAr : selectedBean.name}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] flex items-center justify-center">
                <Package className="w-5 h-5 text-[#D97706]" />
              </div>
            </div>

            {/* Bag Size Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2]">
                {t('roastery.selectBag')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { size: '250g', price: selectedBean.price250g, desc: language === 'ar' ? 'كيس تجربة' : 'Standard Bag' },
                  { size: '500g', price: selectedBean.price500g, desc: language === 'ar' ? 'حجم عائلي' : 'Weekly Stock' },
                  { size: '1kg', price: selectedBean.price1kg, desc: language === 'ar' ? 'أوفر سعر' : 'Pro Barista' },
                ].map((s) => (
                  <button
                    key={s.size}
                    type="button"
                    onClick={() => setSelectedSize(s.size as any)}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedSize === s.size
                        ? 'bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] border-[#291811] dark:border-white shadow-xs'
                        : 'bg-[#F3EDE2] dark:bg-[#25150E] text-[#5A3825] dark:text-[#D8C7B5] border-[#E8DEC8] dark:border-[#3E2418]'
                    }`}
                  >
                    <div className="text-xs font-bold">{s.size}</div>
                    <div className="text-[11px] font-semibold text-[#D97706]">{s.price} {t('menu.egp')}</div>
                    <div className="text-[9px] opacity-80">{s.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Grind Profile Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2]">
                {t('roastery.selectGrind')}
              </label>
              <div className="grid grid-cols-1 gap-2">
                {GRIND_PROFILES.map((g) => {
                  const isSelected = selectedGrind === g.id;
                  const gName = language === 'ar' ? g.nameAr : g.name;
                  const gDesc = language === 'ar' ? g.descAr : g.desc;

                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setSelectedGrind(g.id)}
                      className={`p-2.5 rounded-xl border text-start flex items-center justify-between transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] border-[#291811] dark:border-white shadow-xs'
                          : 'bg-[#F3EDE2] dark:bg-[#25150E] text-[#5A3825] dark:text-[#D8C7B5] border-[#E8DEC8] dark:border-[#3E2418]'
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold block">{gName}</span>
                        <span className={`text-[10px] ${isSelected ? 'text-[#D8C7B5] dark:text-[#5A3825]' : 'text-[#8B5E3C] dark:text-[#A88B77]'}`}>
                          {gDesc}
                        </span>
                      </div>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-[#D97706] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Total Price & Order via WhatsApp Action */}
            <div className="pt-3 border-t border-[#E8DEC8] dark:border-[#3E2418] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#8B5E3C] dark:text-[#D4A373] block">
                    {language === 'ar' ? 'الإجمالي التقديري:' : 'Calculated Total:'}
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#291811] dark:text-[#FAF7F2]">
                    {currentPrice} {t('menu.egp')}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                  {t('roastery.inStock')}
                </span>
              </div>

              {/* Direct WhatsApp Order CTA */}
              <a
                href={getBeansWhatsAppUrl(
                  selectedBean,
                  selectedSize,
                  currentGrindLabel,
                  currentPrice,
                  language
                )}
                target="_blank"
                rel="noreferrer"
                id="roastery-order-whatsapp-btn"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white py-3.5 rounded-2xl text-xs font-bold shadow-md transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>{t('roastery.orderBeansWhatsApp')}</span>
              </a>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#8B5E3C] dark:text-[#A88B77]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D97706]" />
                <span>{language === 'ar' ? 'توصيل مجاني لطلبات البن داخل الزمالك' : 'Free delivery for beans in Zamalek'}</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
