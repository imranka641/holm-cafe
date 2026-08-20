import React from 'react';
import { Phone, BookOpen, ShoppingBag, MapPin, Coffee, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../data/contentData';
import { useApp } from '../context/AppContext';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

interface QuickActionPillProps {
  trayCount: number;
  onOpenTray: () => void;
}

export const QuickActionPill: React.FC<QuickActionPillProps> = ({ trayCount, onOpenTray }) => {
  const { language, t } = useApp();

  return (
    <aside aria-label="Mobile quick actions" className="sm:hidden fixed bottom-3 inset-x-3 z-40">
      <div className="bg-[#1C110B]/95 dark:bg-[#120B08]/95 backdrop-blur-md text-[#FAF7F2] p-1.5 rounded-2xl shadow-2xl border border-[#3E2723] flex items-center justify-around">
        
        {/* WhatsApp Direct */}
        <a
          href={getGeneralWhatsAppUrl('Order via WhatsApp from Mobile Bar', language)}
          target="_blank"
          rel="noreferrer"
          id="mobile-pill-whatsapp"
          className="flex flex-col items-center gap-0.5 text-[10px] text-emerald-400 font-bold px-2 py-1"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          <span>{language === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
        </a>

        {/* View Menu */}
        <a
          href="#menu"
          id="mobile-pill-menu"
          className="flex flex-col items-center gap-0.5 text-[10px] text-[#D8C7B5] hover:text-white px-2 py-1"
        >
          <Coffee className="w-4 h-4 text-[#D97706]" />
          <span>{language === 'ar' ? 'المنيو' : 'Menu'}</span>
        </a>

        {/* Two Floors */}
        <a
          href="#floors"
          id="mobile-pill-floors"
          className="flex flex-col items-center gap-0.5 text-[10px] text-[#D8C7B5] hover:text-white px-2 py-1"
        >
          <BookOpen className="w-4 h-4 text-[#D97706]" />
          <span>{language === 'ar' ? 'الطابقين' : 'Floors'}</span>
        </a>

        {/* Directions / Map */}
        <a
          href="#location"
          id="mobile-pill-location"
          className="flex flex-col items-center gap-0.5 text-[10px] text-[#D8C7B5] hover:text-white px-2 py-1"
        >
          <MapPin className="w-4 h-4 text-[#D97706]" />
          <span>{language === 'ar' ? 'الموقع' : 'Map'}</span>
        </a>

        {/* Table Tray Button */}
        <button
          type="button"
          onClick={onOpenTray}
          id="mobile-pill-tray"
          className="relative flex items-center gap-1 text-[10px] bg-[#D97706] text-white px-3 py-2 rounded-xl font-bold active:scale-95 transition-transform cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>{language === 'ar' ? 'الصينية' : 'Tray'}</span>
          {trayCount > 0 && (
            <span className="bg-[#1C110B] text-white px-1.5 py-0.2 rounded-full text-[9px] font-extrabold">
              {trayCount}
            </span>
          )}
        </button>

      </div>
    </aside>
  );
};
