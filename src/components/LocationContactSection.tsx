import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare, Compass, ExternalLink, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/contentData';
import { useApp } from '../context/AppContext';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export const LocationContactSection: React.FC = () => {
  const { language, t, isRTL } = useApp();
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryTopic, setInquiryTopic] = useState('Table Booking Inquiry');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setInquiryName('');
      setInquiryEmail('');
      setInquiryMessage('');
    }, 4000);
  };

  return (
    <section id="location" className="py-16 sm:py-24 bg-[#F5EFE6] dark:bg-[#160E0A] text-[#291811] dark:text-[#FAF7F2] border-t border-[#E8DEC8] dark:border-[#2C1810] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE0D2] dark:bg-[#25150E] text-[#8B5E3C] dark:text-[#E0A96D] text-xs font-semibold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-[#D97706]" />
            <span>{t('location.badge')}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#291811] dark:text-[#FAF7F2]">
            {t('location.title')}
          </h2>

          <p className="text-[#5A3825] dark:text-[#D8C7B5] text-base sm:text-lg leading-relaxed">
            {t('location.subtitle')}
          </p>
        </div>

        {/* Location & Map & Contact Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Cafe Address, Map Embed, Directions */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Interactive Map Visual */}
            <div className="rounded-3xl overflow-hidden shadow-lg border border-[#E8DEC8] dark:border-[#3E2418] bg-[#FAF7F2] dark:bg-[#180E09]">
              <div className="relative aspect-[16/9] w-full bg-[#EAE0D2] dark:bg-[#25150E]">
                <iframe
                  title="Holm Cafe Zamalek Cairo Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.13788755673!2d31.2185217!3d30.0615484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14584102914ba6cf%3A0xe54e3860bb47c617!2sHolm%20Cafe!5e0!3m2!1sen!2seg!4v1700000000000!5m2!1sen!2seg"
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Map Footer Action */}
              <div className="p-4 bg-[#FAF7F2] dark:bg-[#180E09] border-t border-[#E8DEC8] dark:border-[#3E2418] flex flex-wrap items-center justify-between gap-3 text-xs">
                <div>
                  <p className="font-bold text-[#291811] dark:text-[#FAF7F2]">
                    {language === 'ar' ? BUSINESS_INFO.shortAddressAr : BUSINESS_INFO.shortAddress}
                  </p>
                  <p className="text-[#8B5E3C] dark:text-[#D4A373]">
                    {language === 'ar' ? BUSINESS_INFO.landmarkAr : BUSINESS_INFO.landmark}
                  </p>
                </div>

                <a
                  href={BUSINESS_INFO.googleMapsLink}
                  target="_blank"
                  rel="noreferrer"
                  id="open-google-maps-btn"
                  className="inline-flex items-center gap-1.5 bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] hover:bg-[#3E2723] dark:hover:bg-[#E8DEC8] px-4 py-2 rounded-xl text-xs font-semibold shadow-xs transition-all"
                >
                  <span>{t('location.openMaps')}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#D97706]" />
                </a>
              </div>
            </div>

            {/* Quick Contact & WhatsApp Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* WhatsApp Tap Card */}
              <a
                href={getGeneralWhatsAppUrl('Hello Holm Cafe, inquiring about visiting Zamalek branch', language)}
                target="_blank"
                rel="noreferrer"
                id="contact-whatsapp-quick-card"
                className="bg-emerald-600 hover:bg-emerald-700 text-white p-5 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-3 cursor-pointer"
              >
                <div className="w-9 h-9 rounded-2xl bg-white/20 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">
                    {language === 'ar' ? 'محادثة فورية عبر واتساب' : 'WhatsApp Concierge'}
                  </h4>
                  <p className="text-xs text-emerald-100 mt-0.5">
                    {BUSINESS_INFO.phone}
                  </p>
                </div>
              </a>

              {/* Direct Tap to Call */}
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                id="contact-phone-quick-card"
                className="bg-[#FAF7F2] dark:bg-[#180E09] hover:bg-[#EFE4D6] dark:hover:bg-[#25150E] border border-[#E8DEC8] dark:border-[#3E2418] p-5 rounded-3xl shadow-xs transition-all flex flex-col justify-between space-y-3 cursor-pointer"
              >
                <div className="w-9 h-9 rounded-2xl bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] flex items-center justify-center">
                  <Phone className="w-4 h-4 text-[#D97706]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#291811] dark:text-[#FAF7F2]">
                    {language === 'ar' ? 'اتصال هاتفي مباشر' : 'Tap-to-Call Cafe'}
                  </h4>
                  <p className="text-xs text-[#8B5E3C] dark:text-[#D4A373] mt-0.5">
                    {BUSINESS_INFO.phone}
                  </p>
                </div>
              </a>

            </div>

          </div>

          {/* Right Column: Operating Hours, Parking Details & Direct Message Form */}
          <div className="lg:col-span-6 bg-[#FAF7F2] dark:bg-[#180E09] p-6 sm:p-8 rounded-3xl border border-[#E8DEC8] dark:border-[#3E2418] shadow-lg space-y-6">
            
            {/* Hours Block */}
            <div className="p-4 rounded-2xl bg-[#F3EDE2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8B5E3C] dark:text-[#E0A96D] uppercase tracking-wider">
                <Clock className="w-4 h-4 text-[#D97706]" />
                <span>{t('location.hoursTitle')}</span>
              </div>
              <p className="font-serif text-lg font-bold text-[#291811] dark:text-[#FAF7F2]">
                {language === 'ar' ? BUSINESS_INFO.hoursAr : BUSINESS_INFO.hours}
              </p>
              <p className="text-xs text-[#5A3825] dark:text-[#D8C7B5]">
                {language === 'ar' 
                  ? 'يتم تقديم قائمة الإفطار والمخبوزات الطازجة والقهوة من الساعة ٨ صباحاً حتى ١١ مساءً طوال أيام الأسبوع.'
                  : 'Full specialty coffee and bakery kitchen service available every day of the week.'}
              </p>
            </div>

            {/* Direct Message Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-[#291811] dark:text-[#FAF7F2]">
                {language === 'ar' ? 'أرسل لنا استفساراً أو رسالة' : 'Send an Email Inquiry'}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2] mb-1">
                    {language === 'ar' ? 'الاسم:' : 'Your Name:'}
                  </label>
                  <input
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder={language === 'ar' ? 'سارة المنشاوي' : 'e.g. Sarah Mansour'}
                    className="w-full bg-[#F3EDE2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-xl px-3 py-2 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2] mb-1">
                    {language === 'ar' ? 'البريد الإلكتروني:' : 'Email Address:'}
                  </label>
                  <input
                    type="email"
                    required
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    placeholder="hello@domain.com"
                    className="w-full bg-[#F3EDE2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-xl px-3 py-2 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2] mb-1">
                  {language === 'ar' ? 'موضوع الاستفسار:' : 'Topic:'}
                </label>
                <select
                  value={inquiryTopic}
                  onChange={(e) => setInquiryTopic(e.target.value)}
                  className="w-full bg-[#F3EDE2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-xl px-3 py-2 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none"
                >
                  <option value="Table Booking Inquiry">{language === 'ar' ? 'استفسار عن حجز طاولة أو جلسة' : 'Table / Study Spot Inquiry'}</option>
                  <option value="Micro-Roastery & Bean Supply">{language === 'ar' ? 'طلب حبوب بن بالجملة أو استفسار محامص' : 'Micro-Roastery & Bean Wholesale'}</option>
                  <option value="Events & Pop-up Cart">{language === 'ar' ? 'عربة الفعاليات والآيس كريم' : 'Events & Pop-Up Cart'}</option>
                  <option value="Career at Holm">{language === 'ar' ? 'الانضمام لفريق هولم (وظائف)' : 'Join the Holm Team'}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#291811] dark:text-[#FAF7F2] mb-1">
                  {language === 'ar' ? 'الرسالة:' : 'Message:'}
                </label>
                <textarea
                  rows={3}
                  required
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder={language === 'ar' ? 'اكتب استفسارك هنا...' : 'How can we help make your Holm visit seamless?'}
                  className="w-full bg-[#F3EDE2] dark:bg-[#25150E] border border-[#D8C7B5] dark:border-[#3E2418] rounded-xl px-3 py-2 text-xs text-[#291811] dark:text-[#FAF7F2] focus:outline-none focus:ring-1 focus:ring-[#D97706]"
                />
              </div>

              {submitted ? (
                <div className="p-3.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 rounded-2xl border border-emerald-300 dark:border-emerald-800 flex items-center gap-2 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    {language === 'ar' ? 'شكراً لك! تم استلام رسالتك وسيرد فريق هولم قريباً.' : 'Thank you! Your message has been sent to hello@holmcafe.com'}
                  </span>
                </div>
              ) : (
                <button
                  type="submit"
                  id="contact-form-submit-btn"
                  className="w-full flex items-center justify-center gap-2 bg-[#291811] dark:bg-[#FAF7F2] text-[#FAF7F2] dark:text-[#291811] hover:bg-[#3E2723] dark:hover:bg-[#E8DEC8] active:scale-95 py-3 rounded-2xl text-xs font-bold shadow-sm transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>{language === 'ar' ? 'إرسال الرسالة' : 'Send Message'}</span>
                </button>
              )}
            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
