import { useEffect, useState, type FormEvent } from 'react';
import { CalendarCheck, Check, CheckCircle2, Copy, Printer, X } from 'lucide-react';
import { SHOP_INFO, type ShopCoupon } from '../data/shopData';

interface ClaimOfferModalProps {
  coupon: ShopCoupon | null;
  onClose: () => void;
  onApplyToBooking: (coupon: ShopCoupon) => void;
}

export function ClaimOfferModal({
  coupon,
  onClose,
  onApplyToBooking,
}: ClaimOfferModalProps) {
  const [contactValue, setContactValue] = useState('');
  const [contactError, setContactError] = useState('');
  const [claimed, setClaimed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (coupon) {
      setContactValue('');
      setContactError('');
      setClaimed(false);
      setCopied(false);
    }
  }, [coupon]);

  useEffect(() => {
    if (!coupon) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [coupon, onClose]);

  if (!coupon) return null;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(coupon.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
    }
  };

  const handleClaimSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = contactValue.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const isPhone = trimmed.replace(/\D/g, '').length >= 10;

    if (!isEmail && !isPhone) {
      setContactError('Enter a valid 10-digit phone number or email address.');
      return;
    }

    setContactError('');
    setClaimed(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="claim-offer-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/75 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-md border-2 border-[#111315] bg-[#FCFBF8] shadow-[8px_8px_0_#F5B700]">
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#111315] bg-[#111315] px-6 py-5 text-white">
          <div>
            <p className="font-mono text-xs font-bold text-[#F5B700] uppercase">
              {SHOP_INFO.name} · Digital Voucher
            </p>
            <h2
              id="claim-offer-title"
              className="mt-1 font-display text-2xl font-black tracking-tight text-white uppercase"
            >
              {coupon.discountHeadline} — {coupon.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close offer modal"
            className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-sm border-2 border-[#2C313B] bg-[#1A1D22] text-white transition-colors hover:border-[#F5B700] hover:text-[#F5B700]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* Printable Voucher Box */}
          <div className="rounded-sm border-2 border-dashed border-[#111315] bg-[#F1EDE4] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] font-bold text-stone-600 uppercase">
                  Promo Code
                </p>
                <p className="mt-0.5 font-mono text-3xl font-bold tracking-wide text-[#111315] tabular-nums">
                  {coupon.code}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="btn-highway inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm bg-white px-3 py-1.5 text-xs font-bold text-[#111315] hover:bg-[#F5B700]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#006B54]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-stone-600" aria-hidden="true" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn-highway inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm bg-white px-3 py-1.5 text-xs font-bold text-[#111315] hover:bg-[#F5B700]"
                >
                  <Printer className="h-3.5 w-3.5 text-stone-600" aria-hidden="true" />
                  <span>Print</span>
                </button>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-stone-700">{coupon.terms}</p>
            <p className="mt-2 font-mono text-[11px] font-semibold text-stone-600">
              Redeem at {SHOP_INFO.addressLine} · {SHOP_INFO.phoneDisplay}
            </p>
          </div>

          {claimed ? (
            <div className="rounded-sm border-2 border-[#006B54] bg-emerald-50 p-4">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#006B54]"
                  aria-hidden="true"
                />
                <div className="text-sm text-emerald-950">
                  <p className="font-bold">
                    Offer voucher sent to {contactValue}.
                  </p>
                  <p className="mt-1 text-xs text-emerald-900">
                    Present code <span className="font-mono font-bold">{coupon.code}</span> at our service desk or apply it directly to your online booking below.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleClaimSubmit} noValidate className="space-y-3">
              <label
                htmlFor="claim-contact-input"
                className="block font-display text-lg font-extrabold tracking-wide text-[#111315] uppercase"
              >
                Send Voucher to Phone or Email
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="claim-contact-input"
                  type="text"
                  value={contactValue}
                  onChange={(e) => setContactValue(e.target.value)}
                  placeholder="(614) 555-0142 or email@example.com"
                  className="block min-h-[44px] flex-1 rounded-sm border-2 border-[#111315] bg-white px-3.5 py-2 text-sm text-[#111315] placeholder:text-stone-400 focus:border-[#E1251B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-highway min-h-[44px] cursor-pointer rounded-sm bg-[#111315] px-5 py-2 font-display text-base font-extrabold tracking-wide text-[#F5B700] uppercase hover:bg-[#F5B700] hover:text-[#111315] whitespace-nowrap shrink-0"
                >
                  Send Voucher
                </button>
              </div>
              {contactError && (
                <p className="text-xs font-bold text-[#E1251B]">{contactError}</p>
              )}
            </form>
          )}

          <div className="border-t-2 border-dashed border-stone-300 pt-4">
            <button
              type="button"
              onClick={() => onApplyToBooking(coupon)}
              className="btn-highway inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#E1251B] px-5 py-2.5 font-display text-xl font-black tracking-wide text-white uppercase hover:bg-[#C61E15]"
            >
              <CalendarCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Book Appointment With {coupon.code}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
