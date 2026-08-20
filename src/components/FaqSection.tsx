import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, MessageSquare } from 'lucide-react';
import { FAQS } from '../data/contentData';
import { useApp } from '../context/AppContext';
import { getGeneralWhatsAppUrl } from '../utils/whatsapp';

export const FaqSection: React.FC = () => {
  const { language, t, isRTL } = useApp();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#FAF7F2] dark:bg-[#120B08] text-[#291811] dark:text-[#FAF7F2] transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE4D6] dark:bg-[#25150E] text-[#8B5E3C] dark:text-[#E0A96D] text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-[#D97706]" />
            <span>{t('faq.badge')}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#291811] dark:text-[#FAF7F2]">
            {t('faq.title')}
          </h2>

          <p className="text-[#5A3825] dark:text-[#D8C7B5] text-base sm:text-lg leading-relaxed">
            {t('faq.subtitle')}
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            const q = language === 'ar' && item.questionAr ? item.questionAr : item.question;
            const a = language === 'ar' && item.answerAr ? item.answerAr : item.answer;

            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className="bg-[#F5EFE6] dark:bg-[#180E09] rounded-2xl border border-[#E8DEC8] dark:border-[#2C1810] overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-start cursor-pointer hover:bg-[#EFE4D6] dark:hover:bg-[#25150E] transition-colors"
                >
                  <span className="font-serif font-bold text-sm sm:text-base text-[#291811] dark:text-[#FAF7F2]">
                    {q}
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#EAE0D2] dark:bg-[#25150E] flex items-center justify-center text-[#8B5E3C] dark:text-[#D4A373] shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-[#5A3825] dark:text-[#D8C7B5] leading-relaxed border-t border-[#E8DEC8]/50 dark:border-[#2C1810]">
                    {a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions WhatsApp prompt */}
        <div className="mt-10 p-5 rounded-3xl bg-[#EFE4D6] dark:bg-[#1E110B] border border-[#D8C7B5] dark:border-[#3E2418] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
          <div>
            <h4 className="font-serif font-bold text-sm text-[#291811] dark:text-[#FAF7F2]">
              {language === 'ar' ? 'هل لديك استفسار آخر لم تجده هنا؟' : 'Have a question not listed here?'}
            </h4>
            <p className="text-xs text-[#5A3825] dark:text-[#D8C7B5]">
              {language === 'ar' ? 'فريق الباريستا متاح للرد على أي استفسار عبر واتساب مباشرة.' : 'Our team in Zamalek is ready to assist you right now via WhatsApp.'}
            </p>
          </div>

          <a
            href={getGeneralWhatsAppUrl('Hello Holm Cafe, I have a quick question', language)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-xs transition-all whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-current" />
            <span>{language === 'ar' ? 'اسألنا عبر واتساب' : 'Ask on WhatsApp'}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
