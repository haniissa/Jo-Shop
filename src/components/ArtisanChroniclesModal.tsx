import { ARTISAN_CHRONICLES, KAFD_IMPACT_HIGHLIGHTS } from '../data/catalog';
import type { Locale } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ArtisanChroniclesModalProps {
  open: boolean;
  activeTab: 'chronicles' | 'report';
  locale: Locale;
  onTabChange: (tab: 'chronicles' | 'report') => void;
  onClose: () => void;
}

export function ArtisanChroniclesModal({
  open,
  activeTab,
  locale,
  onTabChange,
  onClose,
}: ArtisanChroniclesModalProps) {
  if (!open) {
    return null;
  }

  const isAr = locale === 'ar';

  return (
    <div
      className="modal modal-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kafd-modal-title"
    >
      <div className="modal-box max-w-3xl bg-surface-container-lowest text-on-surface border border-outline-variant/30">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-kafd-royal-navy">
              {isAr ? 'صندوق الملك عبد الله الثاني للتنمية' : 'King Abdullah II Fund for Development'}
            </span>
            <h2 id="kafd-modal-title" className="font-editorial text-2xl sm:text-3xl font-semibold text-deep-walnut mt-1">
              {activeTab === 'chronicles'
                ? isAr
                  ? 'قصص الحرفيين وتعاونيات الأردن'
                  : 'Jordanian Artisan Chronicles'
                : isAr
                  ? 'ملخص تقرير الأثر التنموي 2024'
                  : '2024 KAFD Socio-Economic Impact Report'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="btn btn-sm btn-circle btn-ghost"
          >
            ✕
          </button>
        </div>

        {/* DaisyUI Tabs */}
        <div role="tablist" className="tabs tabs-box bg-surface-container-low mb-6">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'chronicles'}
            onClick={() => onTabChange('chronicles')}
            className={`tab font-semibold text-xs ${
              activeTab === 'chronicles' ? 'tab-active bg-surface-container-lowest text-brand-primary' : ''
            }`}
          >
            {isAr ? 'قصص الحرفيين' : 'Artisan Chronicles'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'report'}
            onClick={() => onTabChange('report')}
            className={`tab font-semibold text-xs ${
              activeTab === 'report' ? 'tab-active bg-surface-container-lowest text-brand-primary' : ''
            }`}
          >
            {isAr ? 'تقرير الأثر 2024' : '2024 Impact Report'}
          </button>
        </div>

        {activeTab === 'chronicles' ? (
          <div className="space-y-5 max-h-[60vh] overflow-y-auto pe-1">
            {ARTISAN_CHRONICLES.map((chronicle) => (
              <article
                key={chronicle.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-4 bg-stone-cream p-4 rounded-xl border border-outline-variant/25"
              >
                <div className="sm:col-span-4 aspect-[4/3] rounded-lg overflow-hidden bg-desert-sand">
                  <ResilientImage
                    src={chronicle.imageUrl}
                    alt={chronicle.name[locale]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-8 flex flex-col justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase text-secondary">
                      {chronicle.governorate[locale]} · {chronicle.craft[locale]}
                    </p>
                    <h3 className="font-editorial text-xl font-bold text-deep-walnut mt-0.5">
                      {chronicle.name[locale]}
                    </h3>
                    <p className="text-xs text-on-surface-variant mb-2">
                      {chronicle.role[locale]} ({isAr ? `شريكة منذ ${chronicle.partnerSince}` : `Partner since ${chronicle.partnerSince}`})
                    </p>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {chronicle.story[locale]}
                    </p>
                  </div>
                  <p className="font-editorial italic text-sm text-deep-walnut pt-2 border-t border-outline-variant/20">
                    {chronicle.quote[locale]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="space-y-5">
            <div className="stats stats-vertical sm:stats-horizontal w-full bg-stone-cream border border-outline-variant/25">
              {KAFD_IMPACT_HIGHLIGHTS.map((m) => (
                <div key={m.value} className="stat">
                  <div className={`stat-value font-editorial text-3xl tabular-nums ${m.tone}`}>
                    {m.value}
                  </div>
                  <div className="stat-desc text-xs font-semibold text-on-surface-variant">
                    {m.label[locale]}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-surface-container-low rounded-xl p-4 space-y-2.5 text-sm text-on-surface-variant leading-relaxed">
              <p>
                <strong className="text-deep-walnut">
                  {isAr ? 'إعادة الاستثمار المباشر: ' : 'Direct Reinvestment: '}
                </strong>
                {isAr
                  ? 'تذهب 100% من العوائد الصافية لدعم الجمعيات التعاونية القروية، وتطوير مراكز التدريب الحرفي في عجلون والسلط والكرك والبادية.'
                  : '100% of net proceeds fund rural village cooperatives, vocational apprenticeships, and archival quality standards across Ajloun, As-Salt, Al-Karak, and the Badia.'}
              </p>
              <p>
                <strong className="text-deep-walnut">
                  {isAr ? 'التحقق من المنشأ: ' : 'Provenance Registry: '}
                </strong>
                {isAr
                  ? 'كل تحفة مباعة تحمل رقم أرشيف مسجل لدى جو شوب يوثق اسم الجمعية التعاونية والمحافظة.'
                  : 'Every artifact carries an individually registered Jo Shop archive number linking directly to its cooperative guild and governorate.'}
              </p>
            </div>
          </div>
        )}

        <div className="modal-action">
          <button
            type="button"
            onClick={onClose}
            className="btn bg-primary-container hover:bg-brand-primary text-on-primary border-none"
          >
            {isAr ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
      <div className="modal-backdrop bg-deep-walnut/55" onClick={onClose} />
    </div>
  );
}
