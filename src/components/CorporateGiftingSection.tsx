import { useState, type FormEvent } from 'react';
import {
  CONCIERGE_PHONE_DISPLAY,
  CONCIERGE_PHONE_HREF,
  WHATSAPP_BASE_URL,
} from '../data/catalog';
import { submitCorporateInquiry } from '../services/api';
import type { CorporateInquiryResponse, Locale } from '../types/store';
import { validateCorporateInquiry } from '../utils/storeLogic';

interface CorporateGiftingSectionProps {
  locale: Locale;
}

export function CorporateGiftingSection({ locale }: CorporateGiftingSectionProps) {
  const isAr = locale === 'ar';

  const quantityOptions = isAr
    ? [
        '20 – 50 صندوق هدايا مخصص',
        '51 – 150 طقم دبلوماسي فاخر',
        '150 – 500 صندوق لفعاليات كبرى',
        '+500 طلبات مؤتمرات كبرى',
      ]
    : [
        '20 – 50 Custom Gift Casks',
        '51 – 150 Diplomatic Suites',
        '150 – 500 VIP Event Boxes',
        '500+ Large Conference Orders',
      ];

  const [organization, setOrganization] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [quantityTier, setQuantityTier] = useState(quantityOptions[0]);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [notes, setNotes] = useState('');
  const [invalidFields, setInvalidFields] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<CorporateInquiryResponse | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const whatsappCorporateHref = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    isAr
      ? 'مرحباً جو شوب، أرغب بالاستفسار عن هدايا الشركات وكبار الشخصيات'
      : 'Hello Jo Shop, I would like to inquire about Corporate VIP Gifting',
  )}`;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitError(null);

    const payload = {
      organization,
      contactName,
      phone,
      quantityTier,
      deliveryDate,
      notes,
      locale,
    };

    const errors = validateCorporateInquiry(payload);
    setInvalidFields(errors);
    if (errors.length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitCorporateInquiry(payload);
      setConfirmation(response);
      setOrganization('');
      setContactName('');
      setPhone('');
      setDeliveryDate('');
      setNotes('');
    } catch {
      setSubmitError(
        isAr
          ? 'تعذر إرسال الطلب حالياً. يرجى المحاولة مرة أخرى أو التواصل عبر واتساب.'
          : 'Unable to dispatch your inquiry right now. Please retry or message our WhatsApp concierge.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="corporate"
      className="scroll-mt-16 sm:scroll-mt-28 w-full py-12 lg:py-20 px-4 sm:px-6 lg:px-12 bg-deep-walnut text-stone-cream relative overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Protocol & VIP Overview */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="inline-flex items-center gap-2 text-secondary-fixed text-xs uppercase tracking-widest mb-3 font-bold">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              military_tech
            </span>
            <span>
              {isAr
                ? 'هدايا البروتوكول الرسمي والشركات'
                : 'Official State & Corporate Gifting'}
            </span>
          </div>

          <h2 className="font-editorial text-3xl sm:text-5xl font-medium text-stone-cream leading-tight mb-5 text-balance">
            {isAr
              ? 'صناديق كبار الشخصيات والهدايا الدبلوماسية المخصصة'
              : 'Bespoke VIP Hampers & Diplomatic Keepsakes'}
          </h2>

          <p className="text-base sm:text-lg text-stone-cream/85 mb-7 leading-relaxed">
            {isAr
              ? 'نحظى بثقة الوفود الملكية، والسفارات الأجنبية، والشركات الكبرى، والفنادق الفاخرة في عمّان. يصمم جو شوب أطقم هدايا بمعايير متحفية متكاملة مع شعارات نحاسية محفورة، وصناديق خشب الأرز اليدوية، وشهادات منشأ ثنائية اللغة.'
              : 'Trusted by royal delegations, foreign embassies, multinational corporations, luxury hotels, and weddings throughout Amman. Jo Shop custom-curates museum-standard gift suites complete with engraved brass insignias, handcrafted cedar boxes, and bilingual provenance certificates.'}
          </p>

          <ul className="space-y-3.5 text-sm sm:text-base text-stone-cream/85 mb-8">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary-fixed text-[20px] mt-0.5 shrink-0" aria-hidden="true">
                check_circle
              </span>
              <span>
                {isAr
                  ? 'وسوم جلدية محفورة بشعار شركتكم أو الختم الدبلوماسي الخاص.'
                  : 'Custom debossed leather tags with corporate logo or embassy seal.'}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary-fixed text-[20px] mt-0.5 shrink-0" aria-hidden="true">
                check_circle
              </span>
              <span>
                {isAr
                  ? 'أسعار تنافسية للكميات (من 20 إلى +2,000 قطعة) مع مدير حسابات مخصص.'
                  : 'Tiered pricing for bulk orders (from 20 to 2,000+ units) with dedicated account manager.'}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary-fixed text-[20px] mt-0.5 shrink-0" aria-hidden="true">
                check_circle
              </span>
              <span>
                {isAr
                  ? 'توصيل مباشر لأجنحة فنادق عمّان، وقاعات كبار الشخصيات في مطار الملكة علياء، أو قاعات المؤتمرات.'
                  : 'Direct white-glove delivery to Amman hotel suites, Queen Alia Airport VIP lounges, or conference halls.'}
              </span>
            </li>
          </ul>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <a
              href={whatsappCorporateHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lg bg-secondary-fixed hover:bg-secondary text-on-secondary-fixed hover:text-stone-cream border-none text-xs uppercase tracking-wider font-bold gap-2 shadow-lg"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                chat
              </span>
              <span>
                {isAr ? 'اطلب عرض سعر فوري عبر واتساب' : 'WhatsApp Instant VIP Quote'}
              </span>
            </a>
            <a
              href={CONCIERGE_PHONE_HREF}
              className="btn btn-lg bg-stone-cream/15 hover:bg-stone-cream/25 text-stone-cream border-none text-xs uppercase tracking-wider font-semibold gap-2"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                call
              </span>
              <span>
                {isAr ? 'اتصل بخدمة العملاء: ' : 'Call Concierge: '}
                <span dir="ltr" className="tabular-nums">
                  {CONCIERGE_PHONE_DISPLAY}
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Right: Interactive DaisyUI RFQ Form */}
        <div className="lg:col-span-6 card bg-surface-container-lowest text-on-surface p-6 sm:p-9 rounded-2xl shadow-2xl">
          <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-outline-variant/25">
            <div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-deep-walnut">
                {isAr ? 'اطلب كتالوج هدايا الشركات' : 'Request Corporate Catalog'}
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                {isAr
                  ? 'نضمن لكم الرد خلال ساعتين من قبل فريق التنسيق المختص.'
                  : 'Response guaranteed within 2 hours by senior curator.'}
              </p>
            </div>
            <span
              className="material-symbols-outlined text-brand-primary text-[32px] shrink-0"
              aria-hidden="true"
            >
              inventory_2
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="form-control w-full">
              <label
                htmlFor="rfq-organization"
                className="block text-xs uppercase tracking-wider text-on-surface font-bold mb-1.5"
              >
                {isAr ? 'اسم الشركة / المؤسسة *' : 'Company / Organization Name *'}
              </label>
              <input
                id="rfq-organization"
                type="text"
                value={organization}
                onChange={(e) => {
                  setOrganization(e.target.value);
                  setInvalidFields((prev) => prev.filter((f) => f !== 'organization'));
                }}
                placeholder={
                  isAr
                    ? 'مثال: الملكية الأردنية / السفارة البريطانية'
                    : 'e.g. Royal Jordanian / British Embassy'
                }
                aria-invalid={invalidFields.includes('organization')}
                className={`input w-full bg-surface-container-low text-on-surface focus:outline-primary ${
                  invalidFields.includes('organization') ? 'input-error' : 'border-outline-variant/40'
                }`}
              />
              {invalidFields.includes('organization') && (
                <p className="text-xs text-error mt-1">
                  {isAr ? 'يرجى إدخال اسم الشركة أو المؤسسة.' : 'Please enter your organization name.'}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="form-control w-full">
                <label
                  htmlFor="rfq-contact"
                  className="block text-xs uppercase tracking-wider text-on-surface font-bold mb-1.5"
                >
                  {isAr ? 'الشخص المسؤول والمسمى *' : 'Contact Person & Title *'}
                </label>
                <input
                  id="rfq-contact"
                  type="text"
                  value={contactName}
                  onChange={(e) => {
                    setContactName(e.target.value);
                    setInvalidFields((prev) => prev.filter((f) => f !== 'contactName'));
                  }}
                  placeholder={isAr ? 'الاسم والمسمى الوظيفي' : 'Name & Designation'}
                  aria-invalid={invalidFields.includes('contactName')}
                  className={`input w-full bg-surface-container-low text-on-surface focus:outline-primary ${
                    invalidFields.includes('contactName') ? 'input-error' : 'border-outline-variant/40'
                  }`}
                />
                {invalidFields.includes('contactName') && (
                  <p className="text-xs text-error mt-1">
                    {isAr ? 'يرجى إدخال اسم المسؤول.' : 'Please provide a contact name.'}
                  </p>
                )}
              </div>

              <div className="form-control w-full">
                <label
                  htmlFor="rfq-phone"
                  className="block text-xs uppercase tracking-wider text-on-surface font-bold mb-1.5"
                >
                  {isAr ? 'رقم الهاتف / واتساب *' : 'Jordan Phone / WhatsApp *'}
                </label>
                <input
                  id="rfq-phone"
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setInvalidFields((prev) => prev.filter((f) => f !== 'phone'));
                  }}
                  placeholder="+962 79 186 0820"
                  aria-invalid={invalidFields.includes('phone')}
                  className={`input w-full bg-surface-container-low text-on-surface focus:outline-primary ${
                    invalidFields.includes('phone') ? 'input-error' : 'border-outline-variant/40'
                  }`}
                />
                {invalidFields.includes('phone') && (
                  <p className="text-xs text-error mt-1">
                    {isAr ? 'يرجى إدخال رقم هاتف صحيح.' : 'Please enter a valid phone or WhatsApp number.'}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="form-control w-full">
                <label
                  htmlFor="rfq-quantity"
                  className="block text-xs uppercase tracking-wider text-on-surface font-bold mb-1.5"
                >
                  {isAr ? 'الكمية التقديرية' : 'Estimated Quantity'}
                </label>
                <select
                  id="rfq-quantity"
                  value={quantityTier}
                  onChange={(e) => setQuantityTier(e.target.value)}
                  className="select w-full bg-surface-container-low text-on-surface border-outline-variant/40 focus:outline-primary"
                >
                  {quantityOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-control w-full">
                <label
                  htmlFor="rfq-date"
                  className="block text-xs uppercase tracking-wider text-on-surface font-bold mb-1.5"
                >
                  {isAr ? 'تاريخ التسليم المطلوب' : 'Required Delivery Date'}
                </label>
                <input
                  id="rfq-date"
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="input w-full bg-surface-container-low text-on-surface border-outline-variant/40 focus:outline-primary"
                />
              </div>
            </div>

            <div className="form-control w-full">
              <label
                htmlFor="rfq-notes"
                className="block text-xs uppercase tracking-wider text-on-surface font-bold mb-1.5"
              >
                {isAr ? 'متطلبات التخصيص' : 'Customization Requirements'}
              </label>
              <textarea
                id="rfq-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  isAr
                    ? 'اذكر تفاصيل طباعة الشعار، المنتجات المفضلة (خزف، عسل، صابون)، أو تعليمات التوصيل...'
                    : 'Mention branding seals, preferred item mix (ceramics, honey, soaps), or hotel delivery instructions...'
                }
                className="textarea w-full bg-surface-container-low text-on-surface border-outline-variant/40 focus:outline-primary"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn btn-lg w-full bg-primary-container hover:bg-brand-primary text-on-primary border-none text-xs uppercase tracking-wider font-bold shadow-md"
            >
              {submitting ? (
                <span className="loading loading-spinner loading-sm" />
              ) : isAr ? (
                'إرسال طلب كبار الشخصيات واستلام الكتالوج'
              ) : (
                'Submit VIP Inquiry for Instant Portfolio'
              )}
            </button>

            {submitError && (
              <div role="alert" className="alert alert-error text-xs">
                <span>{submitError}</span>
              </div>
            )}

            {confirmation && (
              <div
                role="status"
                data-testid="corporate-confirmation"
                className="alert bg-tertiary-fixed/50 text-tertiary border border-tertiary/20 text-xs sm:text-sm"
              >
                <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <div>
                  <p className="font-bold">
                    {isAr
                      ? `رقم المرجع: ${confirmation.referenceId}`
                      : `Reference: ${confirmation.referenceId}`}
                  </p>
                  <p>{confirmation.message[locale]}</p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
