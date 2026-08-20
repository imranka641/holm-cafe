import React, { useState, useMemo } from 'react';
import { Search, Plus, Check, Sparkles, Filter, Leaf, ShieldAlert, Heart, Flame, Snowflake, Info, MessageSquare, ExternalLink, X } from 'lucide-react';
import { MENU_ITEMS, MENU_CATEGORIES } from '../data/menuData';
import { MenuItem, MenuCategory } from '../types';
import { useApp } from '../context/AppContext';
import { getSingleItemWhatsAppUrl, getGeneralWhatsAppUrl } from '../utils/whatsapp';

interface MenuSectionProps {
  onAddToTray: (item: MenuItem, option?: string, milk?: string) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAddToTray }) => {
  const { language, t, isRTL } = useApp();
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | 'vegan' | 'vegetarian' | 'protein' | 'signature' | 'iced'>('all');
  
  // Customization & Direct WhatsApp Order Modal
  const [selectedItemForModal, setSelectedItemForModal] = useState<MenuItem | null>(null);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [selectedMilk, setSelectedMilk] = useState<string>('Standard Whole Milk');
  const [orderQuantity, setOrderQuantity] = useState<number>(1);
  const [orderNotes, setOrderNotes] = useState<string>('');
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway' | 'delivery'>('takeaway');
  const [locationOrTable, setLocationOrTable] = useState<string>('');
  const [addedItemToast, setAddedItemToast] = useState<string | null>(null);

  // Filtered menu items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category check
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;

      // Search query check
      const query = searchQuery.toLowerCase().trim();
      const nameEn = item.name.toLowerCase();
      const nameAr = (item.nameAr || '').toLowerCase();
      const descEn = item.description.toLowerCase();
      const descAr = (item.descriptionAr || '').toLowerCase();

      const matchesSearch =
        !query ||
        nameEn.includes(query) ||
        nameAr.includes(query) ||
        descEn.includes(query) ||
        descAr.includes(query) ||
        (item.options && item.options.some((opt) => opt.toLowerCase().includes(query))) ||
        (item.optionsAr && item.optionsAr.some((opt) => opt.toLowerCase().includes(query)));

      // Dietary tag check
      let matchesDietary = true;
      if (dietaryFilter !== 'all') {
        if (dietaryFilter === 'vegan') matchesDietary = !!item.tags?.includes('vegan');
        if (dietaryFilter === 'vegetarian') matchesDietary = !!(item.tags?.includes('vegetarian') || item.tags?.includes('vegan'));
        if (dietaryFilter === 'protein') matchesDietary = !!item.tags?.includes('protein');
        if (dietaryFilter === 'signature') matchesDietary = !!item.tags?.includes('signature');
        if (dietaryFilter === 'iced') matchesDietary = !!(item.tags?.includes('iced') || item.options?.some(o => o.toLowerCase().includes('iced')));
      }

      return matchesCategory && matchesSearch && matchesDietary;
    });
  }, [activeCategory, searchQuery, dietaryFilter]);

  const openCustomizeModal = (item: MenuItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedItemForModal(item);
    setSelectedOption(item.options && item.options.length > 0 ? (language === 'ar' && item.optionsAr ? item.optionsAr[0] : item.options[0]) : '');
    setSelectedMilk(language === 'ar' ? 'حليب طبيعي كامل الدسم' : 'Standard Whole Milk');
    setOrderQuantity(1);
    setOrderNotes('');
    setLocationOrTable('');
  };

  const handleQuickAdd = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (item.options && item.options.length > 0) {
      openCustomizeModal(item);
      return;
    }
    onAddToTray(item);
    showToast(language === 'ar' && item.nameAr ? item.nameAr : item.name);
  };

  const handleModalAddToTray = () => {
    if (!selectedItemForModal) return;
    onAddToTray(
      selectedItemForModal,
      selectedOption || undefined,
      selectedMilk && !selectedMilk.includes('Standard') && !selectedMilk.includes('طبيعي') ? selectedMilk : undefined
    );
    showToast(language === 'ar' && selectedItemForModal.nameAr ? selectedItemForModal.nameAr : selectedItemForModal.name);
    setSelectedItemForModal(null);
  };

  const showToast = (name: string) => {
    setAddedItemToast(name);
    setTimeout(() => {
      setAddedItemToast(null);
    }, 2500);
  };

  return (
    <section id="menu" className="py-16 sm:py-24 bg-[#FAF7F2] dark:bg-[#120B08] text-[#291811] dark:text-[#FAF7F2] relative transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE4D6] dark:bg-[#25150E] text-[#8B5E3C] dark:text-[#E0A96D] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
            <span>{t('menu.badge')}</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#291811] dark:text-[#FAF7F2]">
            {t('menu.title')}
          </h2>
          
          <p className="text-[#5A3825] dark:text-[#D8C7B5] text-base sm:text-lg leading-relaxed">
            {t('menu.subtitle')}
          </p>

          {/* Dine In 12% Notice & WhatsApp ordering banner */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 bg-[#F3EDE2] dark:bg-[#1E110B] border border-[#E5DAC9] dark:border-[#3E2418] px-4 py-2 rounded-2xl text-xs text-[#6B4423] dark:text-[#D4A373]">
            <Info className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
            <span>{t('menu.serviceNotice')}</span>
          </div>
        </div>

        {/* Global WhatsApp Order Fast CTA Banner */}
        <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-900/10 via-emerald-600/15 to-emerald-900/10 dark:from-emerald-950/40 dark:via-emerald-900/30 dark:to-emerald-950/40 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-start">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <MessageSquare className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#1B4332] dark:text-emerald-300">
                {language === 'ar' ? 'الطلب السريع عبر واتساب متاح لجميع الأصناف' : 'Order Directly via WhatsApp in 1-Click'}
              </h4>
              <p className="text-xs text-[#2D6A4F] dark:text-emerald-400">
                {language === 'ar' ? 'توصيل داخل الزمالك، استلام سفري، أو توصيل لطاولتك في الطابقين' : 'Serving Zamalek delivery, takeaway pickup, or direct-to-table service'}
              </p>
            </div>
          </div>

          <a
            href={getGeneralWhatsAppUrl('Browse Full Menu & Order', language)}
            target="_blank"
            rel="noreferrer"
            id="menu-whatsapp-fast-order-btn"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white px-5 py-2.5 rounded-full text-xs font-bold tracking-wide shadow-sm transition-all whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>{language === 'ar' ? 'محادثة سريعة مع الباريستا' : 'Quick Chat with Barista'}</span>
          </a>
        </div>

        {/* Search Bar & Category Navigation Bar */}
        <div className="space-y-4 mb-8">
          
          {/* Search Input */}
          <div className="relative max-w-xl mx-auto">
            <Search className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? 'right-4' : 'left-4'} w-4 h-4 text-[#8B5E3C] dark:text-[#A88B77]`} />
            <input
              type="text"
              id="menu-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('menu.searchPlaceholder')}
              className={`w-full bg-[#FAF7F2] dark:bg-[#180E09] border border-[#D8C7B5] dark:border-[#3E2418] rounded-full py-3 ${isRTL ? 'pr-11 pl-4' : 'pl-11 pr-4'} text-sm text-[#291811] dark:text-[#FAF7F2] placeholder-[#8B5E3C]/70 dark:placeholder-[#A88B77] focus:outline-none focus:ring-2 focus:ring-[#D97706] shadow-2xs transition-all`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? 'left-4' : 'right-4'} text-xs text-[#8B5E3C] dark:text-[#A88B77] hover:text-[#291811] dark:hover:text-white`}
              >
                ✕
              </button>
            )}
          </div>

          {/* Horizontal Scrollable Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start lg:justify-center">
            {MENU_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              const label = language === 'ar' && cat.labelAr ? cat.labelAr : cat.label;
              return (
                <button
                  key={cat.id}
                  id={`cat-btn-${cat.id}`}
                  onClick={() => setActiveCategory(cat.id as MenuCategory)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] shadow-sm'
                      : 'bg-[#EFE4D6] dark:bg-[#1E110B] text-[#5A3825] dark:text-[#D8C7B5] hover:bg-[#E2D4C3] dark:hover:bg-[#2C1810] border border-[#D8C7B5]/60 dark:border-[#3E2418]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Dietary Tag Quick Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs">
            <span className="text-[#8B5E3C] dark:text-[#A88B77] font-medium flex items-center gap-1 text-[11px]">
              <Filter className="w-3 h-3" />
              <span>{language === 'ar' ? 'تصفية حسب:' : 'Filter by:'}</span>
            </span>

            {[
              { id: 'all', label: language === 'ar' ? 'الكل' : 'All Dietaries' },
              { id: 'signature', label: language === 'ar' ? '⭐ مميز لدى هولم' : '⭐ Holm Signature' },
              { id: 'protein', label: language === 'ar' ? '💪 غني بالبروتين' : '💪 High Protein' },
              { id: 'vegan', label: language === 'ar' ? '🌱 نباتي 100%' : '🌱 100% Vegan' },
              { id: 'vegetarian', label: language === 'ar' ? '🧀 نباتي ألبان' : '🧀 Vegetarian' },
              { id: 'iced', label: language === 'ar' ? '🧊 مشروبات باردة ومثلجة' : '🧊 Iced / Cold' },
            ].map((tag) => (
              <button
                key={tag.id}
                onClick={() => setDietaryFilter(tag.id as any)}
                className={`px-3 py-1 rounded-full transition-all cursor-pointer text-[11px] font-medium ${
                  dietaryFilter === tag.id
                    ? 'bg-[#8B5E3C] text-white'
                    : 'bg-transparent text-[#6B4423] dark:text-[#C5B3A1] hover:bg-[#EFE4D6] dark:hover:bg-[#25150E]'
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>

        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 space-y-3 bg-[#F5EFE6] dark:bg-[#180E09] rounded-2xl border border-[#E8DEC8] dark:border-[#2C1810]">
            <p className="font-serif text-xl font-bold text-[#291811] dark:text-[#FAF7F2]">
              {language === 'ar' ? 'لم يتم العثور على نتائج تطابق بحثك' : 'No items match your search'}
            </p>
            <p className="text-xs text-[#5A3825] dark:text-[#D8C7B5]">
              {language === 'ar' ? 'جرب البحث عن كلمة أخرى أو تصفح الأقسام أعلاه' : 'Try searching for coffee, avocado, or tartines.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setDietaryFilter('all');
              }}
              className="bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] px-5 py-2 rounded-full text-xs font-semibold hover:bg-[#3E2723] transition-all"
            >
              {language === 'ar' ? 'إعادة ضبط البحث' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const displayName = language === 'ar' && item.nameAr ? item.nameAr : item.name;
              const displayDesc = language === 'ar' && item.descriptionAr ? item.descriptionAr : item.description;
              const displayPriceLabel = language === 'ar' && item.priceLabelAr ? item.priceLabelAr : item.priceLabel;

              return (
                <div
                  key={item.id}
                  id={`menu-card-${item.id}`}
                  onClick={() => openCustomizeModal(item)}
                  className="group bg-[#FAF7F2] dark:bg-[#180E09] rounded-2xl border border-[#E8DEC8] dark:border-[#2C1810] hover:border-[#D97706]/60 dark:hover:border-[#D97706]/60 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
                >
                  <div>
                    {/* Item Photo */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE0D2] dark:bg-[#25150E]">
                      <img
                        src={item.image}
                        alt={displayName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                      {/* Tag badges */}
                      <div className={`absolute top-3 ${isRTL ? 'right-3' : 'left-3'} flex flex-wrap gap-1`}>
                        {item.tags?.includes('signature') && (
                          <span className="bg-[#D97706] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                            {language === 'ar' ? 'مميز' : 'Holm Pick'}
                          </span>
                        )}
                        {item.tags?.includes('bestseller') && (
                          <span className="bg-[#291811] text-[#FAF7F2] text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                            {language === 'ar' ? 'الأكثر طلباً' : 'Bestseller'}
                          </span>
                        )}
                        {item.tags?.includes('protein') && (
                          <span className="bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                            {language === 'ar' ? 'بروتين' : 'Protein'}
                          </span>
                        )}
                        {item.tags?.includes('vegan') && (
                          <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                            {language === 'ar' ? 'نباتي' : 'Vegan'}
                          </span>
                        )}
                      </div>

                      {/* Price Badge */}
                      <div className={`absolute bottom-3 ${isRTL ? 'right-3' : 'left-3'} bg-[#FAF7F2]/95 dark:bg-[#120B08]/95 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-[#E8DEC8] dark:border-[#3E2418] shadow-xs`}>
                        <span className="font-serif font-bold text-sm text-[#291811] dark:text-[#FAF7F2]">
                          {displayPriceLabel || `${item.price} ${t('menu.egp')}`}
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-4 sm:p-5 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif text-lg font-bold text-[#291811] dark:text-[#FAF7F2] group-hover:text-[#D97706] transition-colors leading-tight">
                          {displayName}
                        </h3>
                      </div>

                      <p className="text-xs text-[#5A3825] dark:text-[#C5B3A1] line-clamp-2 leading-relaxed">
                        {displayDesc}
                      </p>

                      {/* Options preview pills */}
                      {item.options && item.options.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {(language === 'ar' && item.optionsAr ? item.optionsAr : item.options).slice(0, 3).map((opt, i) => (
                            <span key={i} className="text-[10px] bg-[#EFE4D6] dark:bg-[#25150E] text-[#6B4423] dark:text-[#D4A373] px-2 py-0.5 rounded-md">
                              {opt}
                            </span>
                          ))}
                          {item.options.length > 3 && (
                            <span className="text-[10px] text-[#8B5E3C] dark:text-[#A88B77] px-1 py-0.5">
                              +{item.options.length - 3} {language === 'ar' ? 'خيارات أخرى' : 'more'}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Dual Action Buttons: WhatsApp Direct Order & Tray Add */}
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-1 grid grid-cols-2 gap-2 border-t border-[#E8DEC8]/60 dark:border-[#2C1810]">
                    {/* Direct WhatsApp Order */}
                    <a
                      href={getSingleItemWhatsAppUrl(item, { quantity: 1, orderType: 'takeaway' }, language)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      id={`whatsapp-btn-${item.id}`}
                      className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white py-2 px-2.5 rounded-xl text-xs font-bold transition-all shadow-2xs whitespace-nowrap"
                      title="Order this item immediately on WhatsApp"
                    >
                      <MessageSquare className="w-3.5 h-3.5 fill-current shrink-0" />
                      <span>{t('menu.orderViaWhatsApp')}</span>
                    </a>

                    {/* Add to Tray */}
                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(item, e)}
                      id={`tray-btn-${item.id}`}
                      className="flex items-center justify-center gap-1.5 bg-[#291811] dark:bg-[#FAF7F2] hover:bg-[#3E2723] dark:hover:bg-[#E8DEC8] active:scale-95 text-[#FAF7F2] dark:text-[#291811] py-2 px-2.5 rounded-xl text-xs font-bold transition-all shadow-2xs whitespace-nowrap cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 shrink-0" />
                      <span>{t('menu.addToTray')}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Item Customization & Direct WhatsApp Modal */}
      {selectedItemForModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div
            className="w-full max-w-lg bg-[#FAF7F2] dark:bg-[#180E09] rounded-3xl shadow-2xl border border-[#E8DEC8] dark:border-[#3E2418] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Image */}
            <div className="relative h-48 sm:h-56 bg-[#EAE0D2] dark:bg-[#25150E]">
              <img
                src={selectedItemForModal.image}
                alt={selectedItemForModal.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#180E09] via-black/30 to-transparent" />
              
              <button
                onClick={() => setSelectedItemForModal(null)}
                className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer`}
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-4 inset-x-6">
                <h3 className="font-serif text-2xl font-bold text-white">
                  {language === 'ar' && selectedItemForModal.nameAr ? selectedItemForModal.nameAr : selectedItemForModal.name}
                </h3>
                <p className="text-amber-300 text-sm font-semibold">
                  {selectedItemForModal.price} {t('menu.egp')}
                </p>
              </div>
            </div>

            {/* Modal Body & Customization Form */}
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              <p className="text-xs sm:text-sm text-[#5A3825] dark:text-[#D8C7B5] leading-relaxed">
                {language === 'ar' && selectedItemForModal.descriptionAr ? selectedItemForModal.descriptionAr : selectedItemForModal.description}
              </p>

              {/* Options selection if available */}
              {selectedItemForModal.options && selectedItemForModal.options.length > 0 && (
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2]">
                    {t('menu.selectOption')}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(language === 'ar' && selectedItemForModal.optionsAr ? selectedItemForModal.optionsAr : selectedItemForModal.options).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedOption(opt)}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold text-start transition-all cursor-pointer ${
                          selectedOption === opt
                            ? 'bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] shadow-xs'
                            : 'bg-[#EFE4D6] dark:bg-[#25150E] text-[#5A3825] dark:text-[#D8C7B5] hover:bg-[#E2D4C3] dark:hover:bg-[#3E2418]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Milk preference for coffee drinks */}
              {selectedItemForModal.category === 'coffee' && (
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2]">
                    {t('menu.selectMilk')}
                  </label>
                  <select
                    value={selectedMilk}
                    onChange={(e) => setSelectedMilk(e.target.value)}
                    className="w-full bg-[#FAF7F2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-xl px-3 py-2 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
                  >
                    <option value={language === 'ar' ? 'حليب طبيعي كامل الدسم' : 'Standard Whole Milk'}>
                      {language === 'ar' ? 'حليب طبيعي كامل الدسم (افتراضي)' : 'Standard Whole Milk (Default)'}
                    </option>
                    <option value={language === 'ar' ? 'حليب خالي الدسم' : 'Skimmed Milk'}>
                      {language === 'ar' ? 'حليب خالي الدسم (بدون تكلفة)' : 'Skimmed Light Milk'}
                    </option>
                    <option value={language === 'ar' ? 'حليب شوفان عضوي (+55 جنيه)' : 'Organic Oat Milk (+55 EGP)'}>
                      {language === 'ar' ? 'حليب شوفان باريستا عضوي (+55 جنيه)' : 'Organic Barista Oat Milk (+55 EGP)'}
                    </option>
                    <option value={language === 'ar' ? 'حليب لوز طبيعي (+55 جنيه)' : 'Almond Milk (+55 EGP)'}>
                      {language === 'ar' ? 'حليب لوز نقي (+55 جنيه)' : 'Pure Almond Milk (+55 EGP)'}
                    </option>
                    <option value={language === 'ar' ? 'حليب جوز هند (+55 جنيه)' : 'Coconut Milk (+55 EGP)'}>
                      {language === 'ar' ? 'حليب جوز هند استوائي (+55 جنيه)' : 'Coconut Milk (+55 EGP)'}
                    </option>
                  </select>
                </div>
              )}

              {/* Order Type & Quantity */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-bold text-[#8B5E3C] dark:text-[#D4A373] mb-1">
                    {language === 'ar' ? 'الكمية:' : 'Quantity:'}
                  </label>
                  <div className="flex items-center gap-3 bg-[#EFE4D6] dark:bg-[#25150E] rounded-xl px-3 py-1.5 border border-[#D8C7B5] dark:border-[#3E2418]">
                    <button
                      type="button"
                      onClick={() => setOrderQuantity(Math.max(1, orderQuantity - 1))}
                      className="text-[#291811] dark:text-[#FAF7F2] font-bold text-sm hover:text-[#D97706]"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-[#291811] dark:text-[#FAF7F2] flex-1 text-center">
                      {orderQuantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setOrderQuantity(orderQuantity + 1)}
                      className="text-[#291811] dark:text-[#FAF7F2] font-bold text-sm hover:text-[#D97706]"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#8B5E3C] dark:text-[#D4A373] mb-1">
                    {language === 'ar' ? 'طريقة الاستلام:' : 'Order Type:'}
                  </label>
                  <select
                    value={orderType}
                    onChange={(e) => setOrderType(e.target.value as any)}
                    className="w-full bg-[#EFE4D6] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-xl px-2.5 py-2 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none"
                  >
                    <option value="takeaway">{language === 'ar' ? 'استلام سفري (Takeaway)' : 'Takeaway / Pickup'}</option>
                    <option value="dine-in">{language === 'ar' ? 'تناول داخل الصالة' : 'Dine-In'}</option>
                    <option value="delivery">{language === 'ar' ? 'توصيل داخل الزمالك' : 'Zamalek Delivery'}</option>
                  </select>
                </div>
              </div>

              {/* Table number or delivery address */}
              <div>
                <label className="block text-[11px] font-bold text-[#8B5E3C] dark:text-[#D4A373] mb-1">
                  {orderType === 'dine-in'
                    ? (language === 'ar' ? 'رقم الطاولة / مكان الجلوس:' : 'Table / Spot (e.g. 2nd Floor Library):')
                    : orderType === 'delivery'
                    ? (language === 'ar' ? 'عنوان التوصيل بالزمالك:' : 'Delivery Address in Zamalek:')
                    : (language === 'ar' ? 'اسم المستلم (اختياري):' : 'Pickup Name (Optional):')}
                </label>
                <input
                  type="text"
                  value={locationOrTable}
                  onChange={(e) => setLocationOrTable(e.target.value)}
                  placeholder={orderType === 'dine-in' ? (language === 'ar' ? 'مثال: طاولة الطابق الثاني' : 'e.g. 2nd floor library') : (language === 'ar' ? 'مثال: شارع حسن صبري، عمارة 4' : 'e.g. 14 Marsafi St')}
                  className="w-full bg-[#FAF7F2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-xl px-3 py-2 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-[11px] font-bold text-[#8B5E3C] dark:text-[#D4A373] mb-1">
                  {language === 'ar' ? 'ملاحظات خاصة للباريستا:' : 'Special Barista Notes (Optional):'}
                </label>
                <input
                  type="text"
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder={language === 'ar' ? 'مثال: ساخن جداً، سكر خارجي...' : 'e.g. Extra hot, oat milk, sugar on side'}
                  className="w-full bg-[#FAF7F2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-xl px-3 py-2 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
                />
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-6 border-t border-[#E8DEC8] dark:border-[#3E2418] bg-[#F3EDE2] dark:bg-[#1E110B] space-y-2.5">
              
              {/* Primary Direct WhatsApp Order Link */}
              <a
                href={getSingleItemWhatsAppUrl(
                  selectedItemForModal,
                  {
                    selectedOption: selectedOption || undefined,
                    selectedMilk: selectedMilk !== 'Standard Whole Milk' && selectedMilk !== 'حليب طبيعي كامل الدسم' ? selectedMilk : undefined,
                    quantity: orderQuantity,
                    notes: orderNotes || undefined,
                    orderType,
                    locationOrTable: locationOrTable || undefined,
                  },
                  language
                )}
                target="_blank"
                rel="noreferrer"
                id="modal-direct-whatsapp-order-btn"
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white py-3 rounded-2xl text-xs font-bold shadow-md transition-all"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>{t('menu.customizeAndOrder')}</span>
              </a>

              {/* Add to Table Tray */}
              <button
                type="button"
                onClick={handleModalAddToTray}
                id="modal-add-to-tray-btn"
                className="w-full flex items-center justify-center gap-2 bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] hover:bg-[#3E2723] dark:hover:bg-[#E8DEC8] active:scale-95 py-2.5 rounded-2xl text-xs font-bold shadow-xs transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t('menu.addToTray')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Add-to-Tray Toast */}
      {addedItemToast && (
        <div className={`fixed bottom-6 ${isRTL ? 'left-6' : 'right-6'} z-50 bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 border border-[#D97706]/40 animate-in slide-in-from-bottom duration-300`}>
          <Check className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
          <span className="text-xs font-semibold">
            {language === 'ar' ? `تمت إضافة "${addedItemToast}" إلى الصينية` : `Added "${addedItemToast}" to Tray`}
          </span>
        </div>
      )}

    </section>
  );
};
