import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, Copy, Check, ShoppingBag, MessageSquare, Coffee, Sparkles } from 'lucide-react';
import { TrayItem } from '../types';
import { BUSINESS_INFO } from '../data/contentData';
import { useApp } from '../context/AppContext';
import { getTrayWhatsAppUrl } from '../utils/whatsapp';

interface TrayDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  tray: TrayItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearTray: () => void;
}

export const TrayDrawer: React.FC<TrayDrawerProps> = ({
  isOpen,
  onClose,
  tray,
  onUpdateQuantity,
  onRemoveItem,
  onClearTray,
}) => {
  const { language, t, isRTL } = useApp();
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway' | 'delivery'>('dine-in');
  const [tableOrAddress, setTableOrAddress] = useState('');
  const [guestName, setGuestName] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [copiedSlip, setCopiedSlip] = useState(false);

  if (!isOpen) return null;

  const isDineIn = orderType === 'dine-in';

  // Calculations
  const subtotal = tray.reduce((acc, current) => {
    let itemPrice = current.item.price;
    if (current.selectedMilk && current.selectedMilk.includes('+55')) {
      itemPrice += 55;
    }
    return acc + itemPrice * current.quantity;
  }, 0);

  const serviceCharge = isDineIn ? Math.round(subtotal * 0.12) : 0;
  const grandTotal = subtotal + serviceCharge;

  // Copy plain text order slip
  const generateSlipText = () => {
    const isAr = language === 'ar';
    const lines = [
      isAr ? `🏛️ هولم كافيه — فاتورة طلب الزمالك` : `🏛️ HOLM CAFE — TABLE TRAY / ORDER SLIP`,
      `📍 14 Al Sheikh Al Marsafi St, Zamalek, Cairo`,
      `---------------------------------------`,
      `Order Type: ${isDineIn ? `Dine-In (${tableOrAddress || 'Inside'})` : orderType === 'delivery' ? `Delivery (${tableOrAddress})` : 'Takeaway / Pickup'}`,
      guestName ? `Guest Name: ${guestName}` : '',
      `Time: ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      `---------------------------------------`,
      ...tray.map(
        (t) =>
          `• ${t.quantity}x ${isAr && t.item.nameAr ? t.item.nameAr : t.item.name}${
            t.selectedOption ? ` (${t.selectedOption})` : ''
          }${t.selectedMilk ? ` [${t.selectedMilk}]` : ''} — ${(t.item.price + (t.selectedMilk?.includes('+55') ? 55 : 0)) * t.quantity} EGP`
      ),
      `---------------------------------------`,
      `Subtotal: ${subtotal} EGP`,
      isDineIn ? `Dine-In Service (12%): ${serviceCharge} EGP` : `Takeaway / Delivery: 0 EGP service`,
      `TOTAL: ${grandTotal} EGP`,
      orderNotes ? `Notes: ${orderNotes}` : '',
      `---------------------------------------`,
      `Wi-Fi: HOLMCAFE | Tel: ${BUSINESS_INFO.phone}`,
      `"Your neighborhood's potluck cafe."`
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleCopySlip = () => {
    navigator.clipboard.writeText(generateSlipText());
    setCopiedSlip(true);
    setTimeout(() => setCopiedSlip(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-[#FAF7F2] dark:bg-[#180E09] text-[#291811] dark:text-[#FAF7F2] h-full shadow-2xl flex flex-col justify-between border-l border-[#E8DEC8] dark:border-[#3E2418] animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-5 border-b border-[#E8DEC8] dark:border-[#3E2418] bg-[#F3EDE2] dark:bg-[#1E110B] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4 text-[#D97706]" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-[#291811] dark:text-[#FAF7F2]">{t('tray.title')}</h3>
              <p className="text-xs text-[#8B5E3C] dark:text-[#D4A373]">
                {tray.length} {language === 'ar' ? 'أصناف مختارة' : `item${tray.length === 1 ? '' : 's'} selected`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {tray.length > 0 && (
              <button
                onClick={onClearTray}
                className="text-xs text-rose-600 dark:text-rose-400 hover:text-rose-800 font-medium px-2 py-1 cursor-pointer"
                title="Clear all items"
              >
                {t('tray.clear')}
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-[#EAE0D2] dark:hover:bg-[#25150E] text-[#291811] dark:text-[#FAF7F2] transition-colors cursor-pointer"
              aria-label="Close tray"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tray Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {tray.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-16 h-16 rounded-full bg-[#F3EDE2] dark:bg-[#25150E] text-[#8B5E3C] dark:text-[#D4A373] flex items-center justify-center mx-auto">
                <Coffee className="w-8 h-8 opacity-60" />
              </div>
              <p className="font-serif text-lg font-bold text-[#291811] dark:text-[#FAF7F2]">{t('tray.emptyTitle')}</p>
              <p className="text-xs text-[#5A3825] dark:text-[#D8C7B5] max-w-xs mx-auto">
                {t('tray.emptyDesc')}
              </p>
              <button
                onClick={onClose}
                className="bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] px-5 py-2 rounded-full text-xs font-semibold hover:bg-[#3E2723] transition-all cursor-pointer"
              >
                {language === 'ar' ? 'تصفح المنيو الآن' : 'Explore Menu'}
              </button>
            </div>
          ) : (
            <>
              {/* Dine-In / Takeaway / Delivery Switcher */}
              <div className="bg-[#F3EDE2] dark:bg-[#25150E] p-1 rounded-xl flex items-center text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setOrderType('dine-in')}
                  className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                    orderType === 'dine-in' ? 'bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] shadow-xs' : 'text-[#5A3825] dark:text-[#D8C7B5]'
                  }`}
                >
                  {t('tray.dineIn')}
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType('takeaway')}
                  className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                    orderType === 'takeaway' ? 'bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] shadow-xs' : 'text-[#5A3825] dark:text-[#D8C7B5]'
                  }`}
                >
                  {t('tray.takeaway')}
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType('delivery')}
                  className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                    orderType === 'delivery' ? 'bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] shadow-xs' : 'text-[#5A3825] dark:text-[#D8C7B5]'
                  }`}
                >
                  {t('tray.delivery')}
                </button>
              </div>

              {/* Table / Address / Name Inputs */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="block text-[11px] font-bold text-[#8B5E3C] dark:text-[#D4A373] mb-1">
                    {orderType === 'dine-in' ? t('tray.tableSpot') : orderType === 'delivery' ? (language === 'ar' ? 'عنوان التوصيل:' : 'Delivery Address:') : (language === 'ar' ? 'اسم المستلم:' : 'Pickup Name:')}
                  </label>
                  <input
                    type="text"
                    value={tableOrAddress}
                    onChange={(e) => setTableOrAddress(e.target.value)}
                    placeholder={orderType === 'dine-in' ? t('tray.tablePlaceholder') : (language === 'ar' ? 'شارع المرصفي، الزمالك' : 'e.g. 14 Marsafi St')}
                    className="w-full bg-[#F3EDE2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-lg px-2.5 py-1.5 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#8B5E3C] dark:text-[#D4A373] mb-1">
                    {t('tray.guestName')}
                  </label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder={t('tray.namePlaceholder')}
                    className="w-full bg-[#F3EDE2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-lg px-2.5 py-1.5 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
                  />
                </div>
              </div>

              {/* Special Notes Input */}
              <div>
                <label className="block text-[11px] font-bold text-[#8B5E3C] dark:text-[#D4A373] mb-1">
                  {t('tray.orderNotes')}
                </label>
                <input
                  type="text"
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder={t('tray.notesPlaceholder')}
                  className="w-full bg-[#F3EDE2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-lg px-2.5 py-1.5 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
                />
              </div>

              {/* Item Rows */}
              <div className="space-y-3 pt-2">
                {tray.map((t, idx) => {
                  const milkExtra = t.selectedMilk?.includes('+55') ? 55 : 0;
                  const itemUnitPrice = t.item.price + milkExtra;
                  const itemRowTotal = itemUnitPrice * t.quantity;
                  const itemName = language === 'ar' && t.item.nameAr ? t.item.nameAr : t.item.name;

                  return (
                    <div
                      key={`${t.item.id}-${idx}`}
                      className="bg-white/80 dark:bg-[#25150E] p-3.5 rounded-xl border border-[#E8DEC8] dark:border-[#3E2418] flex items-start justify-between gap-3 shadow-2xs"
                    >
                      <div className="space-y-1 flex-1">
                        <h4 className="font-serif font-bold text-sm text-[#291811] dark:text-[#FAF7F2] leading-snug">
                          {itemName}
                        </h4>
                        {t.selectedOption && (
                          <span className="inline-block text-[11px] bg-[#F3EDE2] dark:bg-[#1E110B] text-[#8B5E3C] dark:text-[#D4A373] px-2 py-0.5 rounded-md font-medium">
                            {t.selectedOption}
                          </span>
                        )}
                        {t.selectedMilk && (
                          <p className="text-[11px] text-[#8B5E3C] dark:text-[#D4A373]">{t.selectedMilk}</p>
                        )}
                        <p className="text-xs font-bold text-[#291811] dark:text-[#FAF7F2] pt-1">
                          {itemRowTotal} {language === 'ar' ? 'جنيه' : 'EGP'}{' '}
                          <span className="text-[10px] font-normal text-[#8B5E3C] dark:text-[#D4A373]">
                            ({itemUnitPrice} each)
                          </span>
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex flex-col items-end gap-2">
                        <button
                          onClick={() => onRemoveItem(idx)}
                          className="text-[#8B5E3C] dark:text-[#D4A373] hover:text-rose-600 transition-colors p-1 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        <div className="flex items-center gap-2 bg-[#F3EDE2] dark:bg-[#1E110B] rounded-lg px-2 py-1 border border-[#D8C7B5] dark:border-[#3E2418]">
                          <button
                            onClick={() => onUpdateQuantity(idx, t.quantity - 1)}
                            className="text-[#291811] dark:text-[#FAF7F2] hover:text-[#D97706] p-0.5 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-[#291811] dark:text-[#FAF7F2] w-4 text-center">
                            {t.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(idx, t.quantity + 1)}
                            className="text-[#291811] dark:text-[#FAF7F2] hover:text-[#D97706] p-0.5 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer Summary & Direct WhatsApp Ordering */}
        {tray.length > 0 && (
          <div className="p-5 border-t border-[#E8DEC8] dark:border-[#3E2418] bg-[#F3EDE2] dark:bg-[#1E110B] space-y-3">
            <div className="space-y-1.5 text-xs text-[#5A3825] dark:text-[#D8C7B5]">
              <div className="flex justify-between">
                <span>{t('tray.subtotal')}</span>
                <span className="font-semibold text-[#291811] dark:text-[#FAF7F2]">{subtotal} {language === 'ar' ? 'جنيه' : 'EGP'}</span>
              </div>
              {isDineIn && (
                <div className="flex justify-between text-[#8B5E3C] dark:text-[#D4A373]">
                  <span>{t('tray.serviceCharge')}</span>
                  <span>+{serviceCharge} {language === 'ar' ? 'جنيه' : 'EGP'}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-[#291811] dark:text-[#FAF7F2] pt-1 border-t border-[#D8C7B5] dark:border-[#3E2418]">
                <span>{t('tray.estimatedTotal')}</span>
                <span className="text-[#D97706] font-extrabold">{grandTotal} {language === 'ar' ? 'جنيه' : 'EGP'}</span>
              </div>
            </div>

            {/* Primary Action: Order via WhatsApp */}
            <a
              href={getTrayWhatsAppUrl(
                tray,
                {
                  isDineIn,
                  orderType,
                  tableOrAddress: tableOrAddress || undefined,
                  guestName: guestName || undefined,
                  notes: orderNotes || undefined,
                },
                language
              )}
              target="_blank"
              rel="noreferrer"
              id="tray-send-whatsapp-order-btn"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white py-3.5 rounded-2xl text-sm font-bold shadow-md transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>{t('tray.sendWhatsApp')}</span>
            </a>

            {/* Secondary Action: Copy Slip for Barista */}
            <button
              type="button"
              onClick={handleCopySlip}
              id="copy-order-slip-btn"
              className="w-full flex items-center justify-center gap-1.5 bg-[#FAF7F2] dark:bg-[#25150E] hover:bg-[#EAE0D2] dark:hover:bg-[#3E2418] border border-[#D8C7B5] dark:border-[#3E2418] text-[#291811] dark:text-[#FAF7F2] py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer"
            >
              {copiedSlip ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#D97706]" />}
              <span>{copiedSlip ? t('tray.slipCopied') : t('tray.copySlip')}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
