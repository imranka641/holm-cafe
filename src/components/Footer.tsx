import React from 'react';
import { Coffee, MapPin, Phone, Mail, Instagram, MessageSquare, Clock, Heart, ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data/contentData';
import { useApp } from '../context/AppContext';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const { language, t, isRTL } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1C110B] text-[#FAF7F2] border-t border-[#3E2418] pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#3E2418]">
          
          {/* Brand & Slogan Column */}
          <div className="lg:col-span-4 space-y-4 text-start">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#FAF7F2] text-[#1C110B] flex items-center justify-center font-serif font-bold text-lg shadow-sm">
                H
              </div>
              <div>
                <span className="font-serif font-bold text-xl tracking-tight block">
                  {language === 'ar' ? BUSINESS_INFO.nameAr : BUSINESS_INFO.name}
                </span>
                <span className="text-[10px] text-[#D97706] uppercase tracking-widest block font-sans font-semibold">
                  ZAMALEK • CAIRO
                </span>
              </div>
            </div>

            <p className="text-sm italic font-serif text-[#D8C7B5] leading-relaxed">
              {t('footer.slogan')}
            </p>

            <p className="text-xs text-[#A88B77] leading-relaxed">
              {t('footer.about')}
            </p>

            {/* Direct WhatsApp Ordering Fast Button */}
            <div className="pt-2">
              <a
                href={getGeneralWhatsAppUrl('Order via WhatsApp from Website Footer', language)}
                target="_blank"
                rel="noreferrer"
                id="footer-whatsapp-order-btn"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
                <span>{language === 'ar' ? 'طلب فوري عبر واتساب' : `Order on WhatsApp: ${BUSINESS_INFO.phone}`}</span>
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-2 space-y-3 text-start">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2 text-xs text-[#D8C7B5]">
              <li>
                <a href="#menu" className="hover:text-white transition-colors">{t('nav.menu')}</a>
              </li>
              <li>
                <a href="#floors" className="hover:text-white transition-colors">{t('nav.floors')}</a>
              </li>
              <li>
                <a href="#roastery" className="hover:text-white transition-colors">{t('nav.roastery')}</a>
              </li>
              <li>
                <a href="#catering" className="hover:text-white transition-colors">{t('nav.catering')}</a>
              </li>
              <li>
                <a href="#community" className="hover:text-white transition-colors">{t('nav.community')}</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">{t('nav.faq')}</a>
              </li>
            </ul>
          </div>

          {/* Official Hours & In-House Services */}
          <div className="lg:col-span-3 space-y-3 text-start">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
              {t('footer.hours')}
            </h4>
            <div className="space-y-1.5 text-xs text-[#D8C7B5]">
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                <span className="font-semibold text-white">{language === 'ar' ? BUSINESS_INFO.hoursAr : BUSINESS_INFO.hours}</span>
              </div>
              <p className="text-[11px] text-[#A88B77]">
                {language === 'ar' ? 'مفتوح يومياً لخدمة الإفطار، القهوة، وجلسات العمل' : 'Open daily for breakfast, specialty coffee, and study sessions.'}
              </p>
            </div>

            <div className="pt-2 text-xs space-y-1">
              <span className="text-[11px] text-[#A88B77] block uppercase font-bold">{t('footer.serviceCharges')}</span>
              <p className="text-[11px] text-[#D8C7B5]">{t('footer.serviceChargesDesc')}</p>
            </div>
          </div>

          {/* Contact & Location Metadata */}
          <div className="lg:col-span-3 space-y-3 text-start">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
              {t('footer.contactInfo')}
            </h4>
            
            <div className="space-y-2 text-xs text-[#D8C7B5]">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
                <span>
                  {language === 'ar' ? BUSINESS_INFO.addressAr : BUSINESS_INFO.address}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs text-[#D97706] hover:underline"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A88B77]">
          <div>
            © {new Date().getFullYear()} {language === 'ar' ? BUSINESS_INFO.nameAr : BUSINESS_INFO.name}. {t('footer.rights')}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#D97706] hover:text-amber-400 font-semibold cursor-pointer"
            >
              <span>{t('footer.backToTop')}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
