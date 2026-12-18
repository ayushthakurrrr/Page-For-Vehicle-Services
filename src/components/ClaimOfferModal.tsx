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
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#F8FAFC] px-6 py-5">
          <div>
            <p className="text-xs font-semibold text-[#DC2626]">
              {SHOP_INFO.name} · Digital Voucher
            </p>
            <h2
              id="claim-offer-title"
              className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0F172A]"
            >
              {coupon.discountHeadline} — {coupon.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close offer modal"
            className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#0F172A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* Printable Voucher Box */}
          <div className="rounded-xl border-2 border-dashed border-slate-300 bg-[#F8FAFC] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-slate-500">Promo Code</p>
                <p className="mt-0.5 font-mono text-2xl font-bold tracking-wide text-[#0F172A] tabular-nums">
                  {coupon.code}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-slate-400 hover:bg-slate-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-slate-400 hover:bg-slate-50"
                >
                  <Printer className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>Print</span>
                </button>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-600">{coupon.terms}</p>
            <p className="mt-2 text-xs font-medium text-slate-500">
              Redeem at {SHOP_INFO.addressLine} · {SHOP_INFO.phoneDisplay}
            </p>
          </div>

          {claimed ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <div className="text-sm text-emerald-950">
                  <p className="font-semibold">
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
                className="block text-sm font-semibold text-[#0F172A]"
              >
                Send Voucher to Your Phone or Email
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="claim-contact-input"
                  type="text"
                  value={contactValue}
                  onChange={(e) => setContactValue(e.target.value)}
                  placeholder="(614) 555-0142 or email@example.com"
                  className="block min-h-[44px] flex-1 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[44px] cursor-pointer rounded-md bg-[#0F172A] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  Send Voucher
                </button>
              </div>
              {contactError && (
                <p className="text-xs font-medium text-[#DC2626]">{contactError}</p>
              )}
            </form>
          )}

          <div className="border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => onApplyToBooking(coupon)}
              className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Book Appointment With {coupon.code}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
