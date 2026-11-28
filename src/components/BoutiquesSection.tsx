import { useState } from 'react';
import {
  AMMAN_MAP_BANNER_IMAGE,
  BOUTIQUE_GALLERY,
  BOUTIQUES,
  CONCIERGE_PHONE_HREF,
} from '../data/catalog';
import type { BoutiqueLocation, Locale } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface BoutiquesSectionProps {
  locale: Locale;
  onNotify: (message: string) => void;
}

export function BoutiquesSection({ locale, onNotify }: BoutiquesSectionProps) {
  const isAr = locale === 'ar';
  const [bookingBoutique, setBookingBoutique] = useState<BoutiqueLocation | null>(null);
  const [guestName, setGuestName] = useState('');
  const [visitTime, setVisitTime] = useState('17:00');

  function handleConfirmViewing(e: React.FormEvent) {
    e.preventDefault();
    if (!guestName.trim() || !bookingBoutique) {
      return;
    }
    const boutiqueTitle = bookingBoutique.name[locale];
    onNotify(
      isAr
        ? `تم حجز جولة خاصة باسم ${guestName} في ${boutiqueTitle} الساعة ${visitTime}`
        : `Private viewing reserved for ${guestName} at ${boutiqueTitle} (${visitTime})`,
    );
    setGuestName('');
    setBookingBoutique(null);
  }

  return (
    <section
      id="boutiques"
      className="scroll-mt-16 sm:scroll-mt-28 w-full py-12 lg:py-20 px-4 sm:px-6 lg:px-12 bg-surface"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-terracotta text-xs uppercase tracking-widest mb-2 font-bold">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              pin_drop
            </span>
            <span>
              {isAr ? 'تجربة حسية متكاملة' : 'Tactile Sensory Experience'}
            </span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-deep-walnut text-balance">
            {isAr
              ? 'تفضلوا بزيارة معارضنا الرئيسية في عمّان'
              : 'Visit Our Flagship Boutiques in Amman'}
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant mt-2">
            {isAr
              ? 'عيشوا تجربة عبير زيت زيتون عجلون، وتلمسوا بسط الصوف اليدوية، وشاهدوا الحرفيين أثناء عملهم. نرحب بكم يومياً بفنجان القهوة العربية بالهيل.'
              : 'Experience the scents of Ajloun olive oils, touch raw wool kilims, and watch master artisans at work. Complimentary cardamom-spiced Arabic coffee served daily to all visitors.'}
          </p>
        </div>

        {/* Two Physical Boutiques */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {BOUTIQUES.map((boutique, index) => (
            <article
              key={boutique.id}
              className="card bg-surface-container-lowest rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow flex flex-col justify-between border border-outline-variant/25"
            >
              <div>
                <figure className="relative w-full h-64 bg-desert-sand overflow-hidden">
                  <ResilientImage
                    src={boutique.imageUrl}
                    alt={boutique.imageAlt[locale]}
                    className="w-full h-full object-cover"
                    fallbackLabel={boutique.name[locale]}
                  />
                  <div className="absolute top-4 start-4 bg-tertiary-container text-stone-cream text-[11px] font-bold uppercase tracking-wide px-3 py-1 rounded shadow flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[14px] text-tertiary-fixed" aria-hidden="true">
                      schedule
                    </span>
                    <span>{boutique.hours[locale]}</span>
                  </div>
                  <div className="absolute bottom-4 end-4 bg-stone-cream/95 text-deep-walnut text-xs px-3 py-1 rounded shadow font-semibold">
                    {boutique.corridorTag[locale]}
                  </div>
                </figure>

                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold text-deep-walnut">
                        {boutique.name[locale]}
                      </h3>
                      <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                        {boutique.subtitle[locale]}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                        {index === 0 ? 'location_on' : 'store'}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">
                    {boutique.description[locale]}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-3 border-t border-outline-variant/20 text-on-surface-variant text-xs font-medium">
                    {boutique.amenities.map((amenity) => (
                      <div key={amenity.label.en} className="flex items-center gap-2">
                        <span
                          className="material-symbols-outlined text-secondary text-[18px] shrink-0"
                          aria-hidden="true"
                        >
                          {amenity.icon}
                        </span>
                        <span>{amenity.label[locale]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-7 pt-0 flex flex-col sm:flex-row gap-3">
                <a
                  href={boutique.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn flex-1 bg-primary-container hover:bg-brand-primary text-on-primary border-none text-xs uppercase tracking-wider font-bold gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    directions
                  </span>
                  <span>
                    {index === 0
                      ? isAr
                        ? 'الاتجاهات عبر خرائط Google'
                        : 'Directions on Google Maps'
                      : isAr
                        ? 'الاتجاهات إلى سيتي مول'
                        : 'Directions to City Mall'}
                  </span>
                </a>
                {index === 0 ? (
                  <button
                    type="button"
                    onClick={() => setBookingBoutique(boutique)}
                    className="btn bg-surface-container-high hover:bg-surface-variant text-on-surface border-none text-xs uppercase tracking-wider font-semibold gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      event
                    </span>
                    <span>{isAr ? 'احجز جولة خاصة' : 'Reserve Private Viewing'}</span>
                  </button>
                ) : (
                  <a
                    href={CONCIERGE_PHONE_HREF}
                    className="btn bg-surface-container-high hover:bg-surface-variant text-on-surface border-none text-xs uppercase tracking-wider font-semibold gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      call
                    </span>
                    <span>{isAr ? 'اتصل بالمعرض' : 'Call Store Desk'}</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Visual Amman Map Strip */}
        <div className="relative w-full h-52 sm:h-56 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center bg-desert-sand">
          <ResilientImage
            src={AMMAN_MAP_BANNER_IMAGE}
            alt={isAr ? 'خريطة فروع جو شوب في عمّان' : 'Amman Jordan boutiques map banner'}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="relative z-10 bg-surface/92 backdrop-blur-md px-6 py-4 rounded-xl shadow-lg flex items-center gap-4 max-w-md mx-4 border border-outline-variant/30">
            <span className="material-symbols-outlined text-terracotta text-[32px] shrink-0" aria-hidden="true">
              map
            </span>
            <div>
              <h3 className="font-editorial text-xl font-semibold text-deep-walnut">
                {isAr ? 'فروع جبل عمّان وسيتي مول' : 'Downtown & City Mall Branches'}
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5">
                {isAr
                  ? 'كلا الفرعين مجهزان بالكامل بمجموعات KAFD المعتمدة وفريق ضيافة متخصص.'
                  : 'Both locations fully stocked with certified KAFD collections & dedicated curators.'}
              </p>
            </div>
          </div>
        </div>

        {/* 3-Photo Architectural Boutique Gallery */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {BOUTIQUE_GALLERY.map((photo) => (
            <div
              key={photo.id}
              className="relative h-60 rounded-xl overflow-hidden shadow-md group bg-desert-sand"
            >
              <ResilientImage
                src={photo.imageUrl}
                alt={photo.alt[locale]}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-walnut/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-stone-cream text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5">
                  <span
                    className="material-symbols-outlined text-[16px] text-secondary-fixed"
                    aria-hidden="true"
                  >
                    {photo.icon}
                  </span>
                  {photo.label[locale]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Private Viewing Reservation DaisyUI Modal */}
      {bookingBoutique && (
        <div
          className="modal modal-open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="private-viewing-title"
        >
          <div className="modal-box bg-surface-container-lowest text-on-surface max-w-md border border-outline-variant/30">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h3 id="private-viewing-title" className="font-editorial text-2xl font-semibold text-deep-walnut">
                  {isAr ? 'حجز جولة خاصة مع القيّم الثقافي' : 'Reserve Private Curator Viewing'}
                </h3>
                <p className="text-xs text-on-surface-variant mt-1">
                  {bookingBoutique.name[locale]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBookingBoutique(null)}
                aria-label={isAr ? 'إغلاق' : 'Close'}
                className="btn btn-sm btn-circle btn-ghost"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConfirmViewing} className="space-y-4">
              <div>
                <label htmlFor="viewing-name" className="block text-xs font-bold uppercase mb-1">
                  {isAr ? 'الاسم الكامل' : 'Your Full Name'}
                </label>
                <input
                  id="viewing-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={isAr ? 'مثال: سارة العبدالله' : 'e.g. Sarah Al-Abdullah'}
                  className="input w-full bg-surface-container-low border-outline-variant/40"
                />
              </div>

              <div>
                <label htmlFor="viewing-time" className="block text-xs font-bold uppercase mb-1">
                  {isAr ? 'الوقت المفضل (يومياً 9 ص – 11 م)' : 'Preferred Arrival Time'}
                </label>
                <select
                  id="viewing-time"
                  value={visitTime}
                  onChange={(e) => setVisitTime(e.target.value)}
                  className="select w-full bg-surface-container-low border-outline-variant/40"
                >
                  <option value="11:00">11:00 AM — {isAr ? 'ضيافة صباحية' : 'Morning Coffee Service'}</option>
                  <option value="14:00">2:00 PM — {isAr ? 'جولة الحرفيين' : 'Live Artisan Atelier'}</option>
                  <option value="17:00">5:00 PM — {isAr ? 'جلسة التراس المسائية' : 'Citadel Sunset Terrace'}</option>
                  <option value="19:30">7:30 PM — {isAr ? 'معاينة خاصة مسائية' : 'Evening Private Viewing'}</option>
                </select>
              </div>

              <div className="modal-action">
                <button
                  type="button"
                  onClick={() => setBookingBoutique(null)}
                  className="btn btn-ghost"
                >
                  {isAr ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="btn bg-primary-container hover:bg-brand-primary text-on-primary border-none"
                >
                  {isAr ? 'تأكيد الموعد' : 'Confirm Viewing'}
                </button>
              </div>
            </form>
          </div>
          <div className="modal-backdrop bg-deep-walnut/50" onClick={() => setBookingBoutique(null)} />
        </div>
      )}
    </section>
  );
}
