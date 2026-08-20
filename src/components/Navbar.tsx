import React, { useState, useEffect } from 'react';
import { Coffee, Phone, Wifi, MapPin, ShoppingBag, Menu as MenuIcon, X, Check, MessageSquare, Globe } from 'lucide-react';
import { BUSINESS_INFO } from '../data/contentData';
import { useApp } from '../context/AppContext';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  trayCount: number;
  onOpenTray: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ trayCount, onOpenTray }) => {
  const { language, toggleLanguage, setLanguage, theme, toggleTheme, t, isRTL } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [wifiCopied, setWifiCopied] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(true);
  const [cairoTime, setCairoTime] = useState('');

  useEffect(() => {
    const updateCairoStatus = () => {
      try {
        const now = new Date();
        const options: Intl.DateTimeFormatOptions = {
          timeZone: 'Africa/Cairo',
          hour: 'numeric',
          minute: 'numeric',
          hour12: true,
        };
        const formatter = new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-US', options);
        setCairoTime(formatter.format(now));

        // Get 24-hour hour in Cairo
        const hourOptions: Intl.DateTimeFormatOptions = {
          timeZone: 'Africa/Cairo',
          hour: 'numeric',
          hour12: false,
        };
        const currentHour = parseInt(new Intl.DateTimeFormat('en-US', hourOptions).format(now), 10);
        setIsOpenNow(currentHour >= BUSINESS_INFO.openHour && currentHour < BUSINESS_INFO.closeHour);
      } catch (e) {
        setIsOpenNow(true);
      }
    };

    updateCairoStatus();
    const interval = setInterval(updateCairoStatus, 60000);
    return () => clearInterval(interval);
  }, [language]);

  const handleCopyWifi = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.wifiName);
    setWifiCopied(true);
    setTimeout(() => setWifiCopied(false), 2500);
  };

  const navLinks = [
    { label: t('nav.menu'), href: '#menu' },
    { label: t('nav.floors'), href: '#floors' },
    { label: t('nav.roastery'), href: '#roastery' },
    { label: t('nav.catering'), href: '#catering' },
    { label: t('nav.community'), href: '#community' },
    { label: t('nav.location'), href: '#location' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div id="top-announcement" className="bg-[#291811] dark:bg-[#180E09] text-[#FAF7F2] text-xs py-2 px-4 border-b border-[#3E2723] dark:border-[#2A160F] transition-colors">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="flex items-center gap-1.5 font-medium">
              <span className={`inline-block w-2 h-2 rounded-full ${isOpenNow ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              {isOpenNow ? t('nav.openNow') : t('nav.opensAt')}
            </span>
            <span className="text-[#C5B3A1] hidden sm:inline">•</span>
            <span className="text-[#D8C7B5] hidden sm:inline">
              {t('nav.hoursShort')} {cairoTime ? `(${cairoTime})` : ''}
            </span>
          </div>

          {/* Quick Utility Controls */}
          <div className="flex items-center gap-2.5 sm:gap-4 text-[#E6DACD]">
            {/* Wi-Fi Pill */}
            <button
              onClick={handleCopyWifi}
              id="copy-wifi-btn"
              className="flex items-center gap-1.5 hover:text-white transition-colors bg-[#3E2723] dark:bg-[#2A160F] px-2.5 py-0.5 rounded-full text-[11px] cursor-pointer"
              title="Click to copy guest Wi-Fi"
            >
              <Wifi className="w-3 h-3 text-[#D97706]" />
              <span>{t('nav.wifi')}: <strong className="font-semibold text-white">{BUSINESS_INFO.wifiName}</strong></span>
              {wifiCopied ? <Check className="w-3 h-3 text-emerald-400" /> : null}
            </button>

            {/* Direct WhatsApp Quick Chat */}
            <a
              href={getGeneralWhatsAppUrl('Cafe Menu & Table Inquiry', language)}
              target="_blank"
              rel="noreferrer"
              id="header-whatsapp-chat-link"
              className="hidden md:flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors font-medium text-[11px]"
            >
              <MessageSquare className="w-3 h-3" />
              <span>{t('nav.orderWhatsApp')}</span>
            </a>

            {/* Direct Phone */}
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              id="header-phone-link"
              className="hidden lg:flex items-center gap-1 hover:text-white transition-colors text-[11px]"
            >
              <Phone className="w-3 h-3 text-[#D97706]" />
              <span dir="ltr">{BUSINESS_INFO.phone}</span>
            </a>
          </div>

        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 dark:bg-[#120B08]/95 backdrop-blur-md border-b border-[#E8DEC8] dark:border-[#2C1810] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Brand Identity */}
          <a href="#" className="flex items-center gap-3 group" id="brand-logo">
            <div className="w-11 h-11 rounded-full bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] flex items-center justify-center shadow-sm group-hover:bg-[#D97706] dark:group-hover:bg-[#D97706] dark:group-hover:text-white transition-colors duration-300">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-tight text-[#291811] dark:text-[#FAF7F2] block leading-none">
                {language === 'ar' ? 'هولم كافيه' : 'HOLM'}
              </span>
              <span className="text-[11px] tracking-widest uppercase font-medium text-[#8B5E3C] dark:text-[#D4A373] block mt-1">
                {language === 'ar' ? 'الزمالك • القاهرة' : 'Zamalek • Cairo'}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#5A3825] dark:text-[#E8DEC8] hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#D97706] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions & Toggles: Language, Dark Mode, Tray, WhatsApp */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Language Switcher Button (English | العربية) */}
            <div className="inline-flex items-center bg-[#EFE4D6] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-full p-0.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                id="lang-en-btn"
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#291811] text-[#FAF7F2] dark:bg-[#FAF7F2] dark:text-[#291811] shadow-xs'
                    : 'text-[#6B4423] dark:text-[#C5B3A1] hover:text-[#291811] dark:hover:text-white'
                }`}
                title="Switch to English"
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ar')}
                id="lang-ar-btn"
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  language === 'ar'
                    ? 'bg-[#291811] text-[#FAF7F2] dark:bg-[#FAF7F2] dark:text-[#291811] shadow-xs'
                    : 'text-[#6B4423] dark:text-[#C5B3A1] hover:text-[#291811] dark:hover:text-white'
                }`}
                title="التحويل إلى اللغة العربية"
              >
                عربي
              </button>
            </div>

            {/* Compact Dark / Light Mode Toggle */}
            <ThemeToggle />

            {/* Direct WhatsApp Order Link (Prominent Pill) */}
            <a
              href={getGeneralWhatsAppUrl('Order via WhatsApp from Website', language)}
              target="_blank"
              rel="noreferrer"
              id="navbar-whatsapp-cta-btn"
              className="hidden sm:inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white px-3.5 py-2 rounded-full text-xs font-semibold transition-all shadow-xs"
              title="Order directly with our Barista on WhatsApp"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
              <span>{t('nav.orderWhatsApp')}</span>
            </a>

            {/* Table Tray Drawer Trigger */}
            <button
              onClick={onOpenTray}
              id="header-tray-btn"
              className="relative flex items-center gap-1.5 sm:gap-2 bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] px-3 sm:px-4 py-2 rounded-full text-xs font-semibold hover:bg-[#3E2723] dark:hover:bg-[#E8DEC8] active:scale-95 transition-all shadow-sm cursor-pointer"
              aria-label="View Table Tray / Order Slip"
            >
              <ShoppingBag className="w-4 h-4 text-[#D97706]" />
              <span className="hidden md:inline">{t('nav.tray')}</span>
              {trayCount > 0 && (
                <span className="bg-[#D97706] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                  {trayCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              className="xl:hidden p-2 rounded-lg text-[#291811] dark:text-[#FAF7F2] hover:bg-[#EFE8DD] dark:hover:bg-[#25150E] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>

          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div id="mobile-nav-panel" className="xl:hidden bg-[#FAF7F2] dark:bg-[#180E09] border-b border-[#E8DEC8] dark:border-[#2C1810] px-6 py-6 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
            
            {/* Status & Appearance Card */}
            <div className="p-3 bg-[#F3EDE2] dark:bg-[#25150E] rounded-xl text-xs space-y-2 mb-2 border border-[#E8DEC8] dark:border-[#3E2418]">
              <div className="flex items-center justify-between text-[#5A3825] dark:text-[#D8C7B5]">
                <span>{language === 'ar' ? 'حالة العمل:' : 'Status:'}</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  {t('nav.hoursShort')}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#5A3825] dark:text-[#D8C7B5]">
                <span>{language === 'ar' ? 'العنوان:' : 'Address:'}</span>
                <span className="font-medium text-[#291811] dark:text-[#FAF7F2]">
                  {language === 'ar' ? BUSINESS_INFO.shortAddressAr : BUSINESS_INFO.shortAddress}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-[#E8DEC8] dark:border-[#3E2418] text-[#5A3825] dark:text-[#D8C7B5]">
                <span>{language === 'ar' ? 'مظهر الموقع (المظهر):' : 'Appearance / Mode:'}</span>
                <ThemeToggle showLabels />
              </div>
            </div>

            {/* Navigation links */}
            <div className="grid gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-[#291811] dark:text-[#FAF7F2] hover:text-[#D97706] py-2 border-b border-[#EFE8DD] dark:border-[#2C1810] flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#8B5E3C]">{isRTL ? '←' : '→'}</span>
                </a>
              ))}
            </div>

            {/* Mobile CTAs */}
            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href={getGeneralWhatsAppUrl('Order via WhatsApp Mobile Menu', language)}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl text-sm font-semibold shadow-xs"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>{t('nav.orderWhatsApp')} (+20 10 21100462)</span>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] py-2.5 rounded-xl text-sm font-medium"
              >
                <Phone className="w-4 h-4 text-[#D97706]" />
                <span dir="ltr">{BUSINESS_INFO.phone}</span>
              </a>

              <a
                href={BUSINESS_INFO.googleMapsLink}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2 border border-[#8B5E3C]/30 dark:border-[#5A3825] text-[#291811] dark:text-[#FAF7F2] py-2.5 rounded-xl text-sm font-medium hover:bg-[#F3EDE2] dark:hover:bg-[#25150E]"
              >
                <MapPin className="w-4 h-4 text-[#D97706]" />
                <span>{t('location.getDirections')}</span>
              </a>
            </div>

          </div>
        )}
      </header>
    </>
  );
};
