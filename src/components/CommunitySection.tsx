import React from 'react';
import { Instagram, Star, Heart, MessageCircle, Sparkles } from 'lucide-react';
import { INSTAGRAM_POSTS, REVIEWS, BUSINESS_INFO } from '../data/contentData';
import { useApp } from '../context/AppContext';

export const CommunitySection: React.FC = () => {
  const { language, t, isRTL } = useApp();

  return (
    <section id="community" className="py-16 sm:py-24 bg-[#FAF7F2] dark:bg-[#120B08] text-[#291811] dark:text-[#FAF7F2] relative transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE4D6] dark:bg-[#25150E] text-[#8B5E3C] dark:text-[#E0A96D] text-xs font-semibold uppercase tracking-wider">
            <Instagram className="w-3.5 h-3.5 text-[#D97706]" />
            <span>{t('community.badge')}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#291811] dark:text-[#FAF7F2]">
            {t('community.title')}
          </h2>

          <p className="text-[#5A3825] dark:text-[#D8C7B5] text-base sm:text-lg leading-relaxed">
            {t('community.subtitle')}
          </p>
        </div>

        {/* Instagram Visual Mosaic Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-16">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              id={`ig-tile-${post.id}`}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 bg-[#291811]"
            >
              <img
                src={post.image}
                alt={post.user}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#291811]/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3 text-white">
                <span className="text-[10px] font-bold text-amber-300">{post.user}</span>
                <p className="text-[10px] line-clamp-3 text-[#FAF7F2]">
                  {language === 'ar' && post.captionAr ? post.captionAr : post.caption}
                </p>
                <div className="flex items-center justify-between text-[10px] text-amber-200">
                  <span className="flex items-center gap-1">
                    <Heart className="w-3 h-3 fill-current text-rose-400" />
                    {post.likes}
                  </span>
                  <Instagram className="w-3 h-3" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Verified Community Testimonials */}
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="font-serif text-2xl font-bold text-[#291811] dark:text-[#FAF7F2]">
              {language === 'ar' ? 'كلمات من زوار وأهل الزمالك' : 'Words from Zamalek Neighbors & Regulars'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="bg-[#F5EFE6] dark:bg-[#180E09] p-6 rounded-3xl border border-[#E8DEC8] dark:border-[#2C1810] shadow-xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[#D97706]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-[#5A3825] dark:text-[#D8C7B5] italic leading-relaxed">
                    "{language === 'ar' && rev.textAr ? rev.textAr : rev.text}"
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E8DEC8]/80 dark:border-[#2C1810] flex items-center justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-sm text-[#291811] dark:text-[#FAF7F2]">
                      {language === 'ar' && rev.authorAr ? rev.authorAr : rev.author}
                    </h4>
                    <p className="text-[11px] text-[#8B5E3C] dark:text-[#D4A373]">
                      {language === 'ar' && rev.roleAr ? rev.roleAr : rev.role}
                    </p>
                  </div>
                  <span className="text-[10px] text-[#8B5E3C] dark:text-[#A88B77]">
                    {language === 'ar' && rev.dateAr ? rev.dateAr : rev.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
