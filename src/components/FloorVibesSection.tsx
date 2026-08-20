import React, { useState } from 'react';
import { BookOpen, Coffee, Volume2, Wifi, Zap, Sparkles, Users, Compass, CheckCircle2 } from 'lucide-react';
import { FLOORS_DATA } from '../data/contentData';
import { useApp } from '../context/AppContext';

export const FloorVibesSection: React.FC = () => {
  const { language, t, isRTL } = useApp();
  const [activeFloorIndex, setActiveFloorIndex] = useState<number>(0);
  const currentFloor = FLOORS_DATA[activeFloorIndex];

  return (
    <section id="floors" className="py-16 sm:py-24 bg-[#F5EFE6] dark:bg-[#160E0A] border-y border-[#E8DEC8] dark:border-[#2C1810] text-[#291811] dark:text-[#FAF7F2] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE0D2] dark:bg-[#25150E] text-[#8B5E3C] dark:text-[#E0A96D] text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-[#D97706]" />
            <span>{t('floors.badge')}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#291811] dark:text-[#FAF7F2]">
            {t('floors.title')}
          </h2>

          <p className="text-[#5A3825] dark:text-[#D8C7B5] text-base sm:text-lg leading-relaxed">
            {t('floors.subtitle')}
          </p>

          {/* Interactive Floor Tab Switcher */}
          <div className="inline-flex p-1.5 rounded-2xl bg-[#E8DEC8] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] shadow-xs mt-4">
            {FLOORS_DATA.map((floor, idx) => {
              const tabTitle = idx === 0 
                ? (language === 'ar' ? 'الطابق الأرضي (النشاط والقهوة)' : 'Ground Floor (Social Hub)')
                : (language === 'ar' ? 'الطابق الثاني (المكتبة الهادئة)' : '2nd Floor (Quiet Library)');

              return (
                <button
                  key={floor.id}
                  onClick={() => setActiveFloorIndex(idx)}
                  id={`floor-tab-${idx}`}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeFloorIndex === idx
                      ? 'bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] shadow-sm'
                      : 'text-[#5A3825] dark:text-[#D8C7B5] hover:text-[#291811] dark:hover:text-white'
                  }`}
                >
                  {idx === 0 ? <Coffee className="w-4 h-4 text-[#D97706]" /> : <BookOpen className="w-4 h-4 text-[#D97706]" />}
                  <span>{tabTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Floor Deep Dive Showcase */}
        <div className="bg-[#FAF7F2] dark:bg-[#180E09] rounded-3xl border border-[#E8DEC8] dark:border-[#2C1810] overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Rich Visual Image with Atmospheric Overlay */}
          <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto min-h-[340px] bg-[#291811]">
            <img
              src={currentFloor.heroImage}
              alt={language === 'ar' ? currentFloor.nameAr : currentFloor.name}
              className="w-full h-full object-cover transition-opacity duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C110B]/90 via-black/20 to-transparent" />
            
            {/* Quote on bottom of image */}
            <div className={`absolute bottom-6 ${isRTL ? 'right-6 left-6' : 'left-6 right-6'} text-white space-y-2`}>
              <p className="italic font-serif text-sm sm:text-base text-[#FAF7F2] leading-snug">
                {language === 'ar' ? currentFloor.quoteAr : currentFloor.quote}
              </p>
              <div className="flex items-center gap-2 text-xs text-[#D8C7B5]">
                <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                <span>
                  {language === 'ar' ? 'طبيعة الأجواء:' : 'Atmosphere:'}{' '}
                  <strong>{language === 'ar' ? currentFloor.atmosphereAr : currentFloor.atmosphere}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Key Details, Best-For, Amenities */}
          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#8B5E3C] dark:text-[#E0A96D]">
                  {language === 'ar' ? currentFloor.taglineAr : currentFloor.tagline}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#291811] dark:text-[#FAF7F2] mt-1">
                  {language === 'ar' ? currentFloor.nameAr : currentFloor.name}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#5A3825] dark:text-[#D8C7B5] leading-relaxed">
                {language === 'ar' ? currentFloor.shortDescAr : currentFloor.shortDesc}
              </p>

              {/* Best For Tags */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold uppercase text-[#8B5E3C] dark:text-[#E0A96D] tracking-wider">
                  {language === 'ar' ? 'مثالي لـ:' : 'Recommended For:'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(language === 'ar' ? currentFloor.bestForAr : currentFloor.bestFor).map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 bg-[#F3EDE2] dark:bg-[#25150E] border border-[#E8DEC8] dark:border-[#3E2418] px-3 py-2 rounded-xl text-xs font-semibold text-[#291811] dark:text-[#FAF7F2]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floor Amenities */}
              <div className="pt-3 border-t border-[#E8DEC8] dark:border-[#2C1810] grid grid-cols-2 gap-3 text-xs">
                {currentFloor.amenities.map((am, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <span className="font-bold text-[#8B5E3C] dark:text-[#E0A96D] block text-[11px]">
                      {language === 'ar' ? am.labelAr : am.label}:
                    </span>
                    <span className="text-[#5A3825] dark:text-[#D8C7B5] leading-tight block">
                      {language === 'ar' ? am.valueAr : am.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Note */}
            <div className="pt-2 flex items-center justify-between text-xs text-[#8B5E3C] dark:text-[#D4A373] bg-[#F5EFE6] dark:bg-[#25150E] p-3 rounded-2xl border border-[#E8DEC8] dark:border-[#3E2418]">
              <span className="font-medium flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#D97706]" />
                <span>{language === 'ar' ? 'خدمة الصينية وطلب الواتساب متاحة لكلا الطابقين' : 'Tray & WhatsApp ordering available on both floors'}</span>
              </span>
              <a href="#menu" className="font-bold underline text-[#291811] dark:text-white hover:text-[#D97706]">
                {language === 'ar' ? 'طلب فوري ←' : 'Order Now →'}
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
