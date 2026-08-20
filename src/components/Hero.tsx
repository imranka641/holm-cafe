import React from 'react';
import { ArrowRight, MapPin, Coffee, BookOpen, Sparkles, Clock, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data/contentData';
import { useApp } from '../context/AppContext';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export const Hero: React.FC = () => {
  const { language, t, isRTL } = useApp();

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 bg-gradient-to-b from-[#FAF7F2] via-[#F5EFE6] to-[#FAF7F2] dark:from-[#120B08] dark:via-[#1A0F0A] dark:to-[#120B08] border-b border-[#E8DEC8] dark:border-[#2C1810] transition-colors">
      {/* Decorative Ambient Glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-[#D97706]/15 via-[#8B5E3C]/10 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#C47022]/10 dark:bg-[#C47022]/5 rounded-full blur-2xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Core Narrative & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-start">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-[#EFE4D6] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] px-3.5 py-1.5 rounded-full shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              <span className="text-xs font-semibold text-[#5A3825] dark:text-[#E8DEC8] tracking-wide uppercase">
                {t('hero.badge')}
              </span>
              <span className="text-[#8B5E3C] text-xs font-normal">|</span>
              <span className="text-xs text-[#6B4423] dark:text-[#D4A373]">
                {t('hero.landmark')}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#291811] dark:text-[#FAF7F2] leading-[1.15]">
              {t('hero.title1')}{' '}
              <span className="italic font-normal text-[#8B5E3C] dark:text-[#E0A96D]">
                {t('hero.titleHighlight')}
              </span>{' '}
              <br className="hidden sm:inline" />
              {t('hero.title2')}
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-[#5A3825] dark:text-[#D8C7B5] font-normal leading-relaxed max-w-2xl">
              {t('hero.subtitle')}
            </p>

            {/* Main Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5 sm:gap-4">
              
              {/* WhatsApp Primary Order CTA */}
              <a
                href={getGeneralWhatsAppUrl('Order via WhatsApp from Hero', language)}
                target="_blank"
                rel="noreferrer"
                id="hero-order-whatsapp-btn"
                className="inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-wide shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>{t('hero.orderWhatsApp')}</span>
              </a>

              {/* View Menu */}
              <a
                href="#menu"
                id="hero-view-menu-btn"
                className="inline-flex items-center justify-center gap-2.5 bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] hover:bg-[#3E2723] dark:hover:bg-[#E8DEC8] active:scale-95 px-6 py-3.5 rounded-full text-sm font-semibold tracking-wide shadow-sm hover:shadow-md transition-all"
              >
                <span>{t('hero.viewMenu')}</span>
                <ArrowRight className={`w-4 h-4 text-[#D97706] ${isRTL ? 'rotate-180' : ''}`} />
              </a>

              {/* Location & Directions */}
              <a
                href="#location"
                id="hero-find-us-btn"
                className="inline-flex items-center justify-center gap-2 border border-[#8B5E3C]/40 dark:border-[#5A3825] text-[#291811] dark:text-[#FAF7F2] hover:bg-[#EFE4D6] dark:hover:bg-[#25150E] active:scale-95 px-5 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all"
              >
                <MapPin className="w-4 h-4 text-[#D97706]" />
                <span>{t('hero.findUs')}</span>
              </a>
            </div>

            {/* Quick Feature Metric Ribbon */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-[#E8DEC8]/80 dark:border-[#2C1810] text-[#5A3825] dark:text-[#D8C7B5]">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-[#8B5E3C] dark:text-[#E0A96D] tracking-wider">
                  <Coffee className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>{t('hero.roasteryTitle')}</span>
                </div>
                <p className="text-sm font-medium text-[#291811] dark:text-[#FAF7F2]">{t('hero.roasteryDesc')}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-[#8B5E3C] dark:text-[#E0A96D] tracking-wider">
                  <BookOpen className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>{t('hero.twoFloorsTitle')}</span>
                </div>
                <p className="text-sm font-medium text-[#291811] dark:text-[#FAF7F2]">{t('hero.twoFloorsDesc')}</p>
              </div>

              <div className="space-y-1 col-span-2 sm:col-span-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-[#8B5E3C] dark:text-[#E0A96D] tracking-wider">
                  <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>{t('hero.allDayTitle')}</span>
                </div>
                <p className="text-sm font-medium text-[#291811] dark:text-[#FAF7F2]">{t('hero.allDayDesc')}</p>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Mosaic */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Feature Photo */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-[#FAF7F2] dark:border-[#25150E] aspect-[4/5] group">
                <img
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1000&auto=format&fit=crop"
                  alt="Holm Cafe Scandinavian aesthetic and specialty coffee"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C110B]/85 via-transparent to-transparent" />

                {/* Floating Bottom Card */}
                <div className="absolute bottom-4 inset-x-4 p-4 rounded-xl bg-[#FAF7F2]/95 dark:bg-[#180E09]/95 backdrop-blur-md border border-[#E8DEC8] dark:border-[#3E2418] shadow-lg flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-[#291811] dark:text-[#FAF7F2]">
                      {language === 'ar' ? 'شارع الشيخ المرصفي' : '14 Al Sheikh Al Marsafi'}
                    </p>
                    <p className="text-[11px] text-[#8B5E3C] dark:text-[#D4A373]">
                      {language === 'ar' ? 'الزمالك، القاهرة (بجوار الماريوت)' : 'Zamalek, Cairo (Next to Marriott)'}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-1 bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] px-2.5 py-1.5 rounded-lg text-xs font-semibold">
                    <Clock className="w-3 h-3 text-[#D97706]" />
                    <span>8 AM – 11 PM</span>
                  </div>
                </div>
              </div>

              {/* Floating Accent Badge: WhatsApp Ready */}
              <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-emerald-600 text-white px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2 border-2 border-[#FAF7F2] dark:border-[#120B08]">
                <MessageSquare className="w-4 h-4 fill-current" />
                <span className="text-xs font-bold">
                  {language === 'ar' ? 'طلب فوري عبر واتساب' : 'WhatsApp Ordering Live'}
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
