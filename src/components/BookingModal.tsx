import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, Check, CheckCircle2, Phone, ShieldCheck, X } from 'lucide-react';
import {
  BOOKING_SERVICE_OPTIONS,
  SHOP_INFO,
  VEHICLE_MAKES,
  type BookingServiceOption,
} from '../data/shopData';

export interface BookingPrefill {
  services: BookingServiceOption[];
  make?: string;
  model?: string;
  notes?: string;
}

interface BookingModalProps {
  isOpen: boolean;
  prefill: BookingPrefill;
  onClose: () => void;
}

type TimeSlotOption = 'Morning Drop-Off' | 'Mid-Day' | 'Afternoon';
type AttendanceOption = 'Wait at Shop' | 'Drop-Off / Need Shuttle';

interface BookingFormData {
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  servicesNeeded: BookingServiceOption[];
  preferredDate: string;
  timeSlot: TimeSlotOption;
  attendanceOption: AttendanceOption;
  fullName: string;
  phone: string;
  email: string;
  notes: string;
}

interface FormErrors {
  vehicleYear?: string;
  vehicleMake?: string;
  vehicleModel?: string;
  servicesNeeded?: string;
  preferredDate?: string;
  fullName?: string;
  phone?: string;
  email?: string;
}

const VEHICLE_YEARS = Array.from({ length: 32 }, (_, idx) => String(2026 - idx));

const TIME_SLOTS: { id: TimeSlotOption; hours: string }[] = [
  { id: 'Morning Drop-Off', hours: '7:30 AM – 10:00 AM' },
  { id: 'Mid-Day', hours: '10:00 AM – 1:00 PM' },
  { id: 'Afternoon', hours: '1:00 PM – 4:30 PM' },
];

const ATTENDANCE_OPTIONS: { id: AttendanceOption; detail: string }[] = [
  { id: 'Wait at Shop', detail: 'Wi-Fi lounge & coffee bar' },
  { id: 'Drop-Off / Need Shuttle', detail: 'Free local shuttle or loaner' },
];

export function BookingModal({ isOpen, prefill, onClose }: BookingModalProps) {
  const defaultDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState<BookingFormData>({
    vehicleYear: '2021',
    vehicleMake: '',
    vehicleModel: '',
    servicesNeeded: ['Oil Change'],
    preferredDate: defaultDate(),
    timeSlot: 'Morning Drop-Off',
    attendanceOption: 'Drop-Off / Need Shuttle',
    fullName: '',
    phone: '',
    email: '',
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        servicesNeeded:
          prefill.services.length > 0 ? prefill.services : ['Oil Change'],
        vehicleMake: prefill.make !== undefined ? prefill.make : prev.vehicleMake,
        vehicleModel: prefill.model !== undefined ? prefill.model : prev.vehicleModel,
        notes: prefill.notes !== undefined ? prefill.notes : prev.notes,
      }));
      setErrors({});
      setSubmittedRef(null);
    }
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleService = (service: BookingServiceOption) => {
    setFormData((prev) => {
      const exists = prev.servicesNeeded.includes(service);
      const nextServices = exists
        ? prev.servicesNeeded.filter((item) => item !== service)
        : [...prev.servicesNeeded, service];
      return { ...prev, servicesNeeded: nextServices };
    });
    if (errors.servicesNeeded) {
      setErrors((prev) => ({ ...prev, servicesNeeded: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.vehicleYear) {
      nextErrors.vehicleYear = 'Select a year.';
    }
    if (!formData.vehicleMake.trim()) {
      nextErrors.vehicleMake = 'Enter vehicle make.';
    }
    if (!formData.vehicleModel.trim()) {
      nextErrors.vehicleModel = 'Enter vehicle model.';
    }
    if (formData.servicesNeeded.length === 0) {
      nextErrors.servicesNeeded = 'Select at least one service.';
    }
    if (!formData.preferredDate) {
      nextErrors.preferredDate = 'Choose a preferred date.';
    }
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const confirmationCode = `${SHOP_INFO.bookingRefPrefix}-${Math.floor(10000 + Math.random() * 89999)}`;
    setSubmittedRef(confirmationCode);
  };

  const vehicleDisplay = `${formData.vehicleYear} ${formData.vehicleMake.trim()} ${formData.vehicleModel.trim()}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/75 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-md border-2 border-[#111315] bg-[#FCFBF8] shadow-[8px_8px_0_#F5B700]">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#111315] bg-[#111315] px-6 py-5 text-white">
          <div>
            <p className="font-mono text-xs font-bold text-[#F5B700] uppercase">
              {SHOP_INFO.name} · {SHOP_INFO.cityState}
            </p>
            <h2
              id="booking-modal-title"
              className="mt-1 font-display text-2xl font-black tracking-tight text-white uppercase sm:text-3xl"
            >
              {submittedRef
                ? 'Appointment Request Confirmed'
                : 'Schedule Your Service Appointment'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close appointment scheduler"
            className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-sm border-2 border-[#2C313B] bg-[#1A1D22] text-white transition-colors hover:border-[#F5B700] hover:text-[#F5B700]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submittedRef ? (
          <div className="p-6 sm:p-8">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-start gap-3.5">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-base font-bold text-emerald-950">
                    You’re scheduled, {formData.fullName}.
                  </p>
                  <p className="mt-1 text-sm text-emerald-900">
                    Booking Reference Number:{' '}
                    <span className="font-mono text-base font-bold tabular-nums">
                      {submittedRef}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-[#F1EDE4] p-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-slate-500">Vehicle</dt>
                <dd className="mt-1 font-semibold text-[#111315] tabular-nums">
                  {vehicleDisplay}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Services Selected</dt>
                <dd className="mt-1 font-semibold text-[#111315]">
                  {formData.servicesNeeded.join(', ')}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">
                  Preferred Date &amp; Time Slot
                </dt>
                <dd className="mt-1 font-semibold text-[#111315] tabular-nums">
                  {formData.preferredDate} · {formData.timeSlot}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-500">Visit Preference</dt>
                <dd className="mt-1 font-semibold text-[#111315]">
                  {formData.attendanceOption}
                </dd>
              </div>
              <div className="sm:col-span-2 border-t border-slate-200 pt-3">
                <dt className="text-xs font-medium text-slate-500">Contact Confirmation</dt>
                <dd className="mt-1 text-slate-700 tabular-nums">
                  {formData.phone} · {formData.email}
                </dd>
              </div>
            </dl>

            <p className="mt-5 text-sm leading-relaxed text-slate-600">
              Our service desk on {SHOP_INFO.street} will text or call{' '}
              <span className="font-semibold text-[#111315] tabular-nums">
                {formData.phone}
              </span>{' '}
              within 20 minutes during business hours to finalize your bay assignment and confirm your written estimate.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
              <a
                href={SHOP_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#111315] hover:text-[#E1251B] tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#E1251B]" aria-hidden="true" />
                <span>Questions? Call {SHOP_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] cursor-pointer rounded-md bg-[#111315] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-6 p-6 sm:p-8">
            {/* 1. Vehicle Year, Make, and Model */}
            <div>
              <p className="font-display text-sm font-bold text-[#111315]">
                1. Vehicle Year, Make &amp; Model
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="booking-year"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Year *
                  </label>
                  <select
                    id="booking-year"
                    value={formData.vehicleYear}
                    onChange={(e) =>
                      setFormData({ ...formData, vehicleYear: e.target.value })
                    }
                    className="mt-1 block w-full rounded-md border-2 border-[#111315] bg-white px-3 py-2.5 text-sm text-[#111315] tabular-nums focus:border-[#111315] focus:outline-none"
                  >
                    {VEHICLE_YEARS.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                  {errors.vehicleYear && (
                    <p className="mt-1 text-xs font-medium text-[#E1251B]">
                      {errors.vehicleYear}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-make"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Make *
                  </label>
                  <input
                    id="booking-make"
                    type="text"
                    list="buckeye-vehicle-makes"
                    value={formData.vehicleMake}
                    onChange={(e) =>
                      setFormData({ ...formData, vehicleMake: e.target.value })
                    }
                    placeholder="Honda"
                    className="mt-1 block w-full rounded-md border-2 border-[#111315] bg-white px-3 py-2.5 text-sm text-[#111315] placeholder:text-slate-400 focus:border-[#111315] focus:outline-none"
                  />
                  <datalist id="buckeye-vehicle-makes">
                    {VEHICLE_MAKES.map((m) => (
                      <option key={m.name} value={m.name} />
                    ))}
                  </datalist>
                  {errors.vehicleMake && (
                    <p className="mt-1 text-xs font-medium text-[#E1251B]">
                      {errors.vehicleMake}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-model"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Model *
                  </label>
                  <input
                    id="booking-model"
                    type="text"
                    value={formData.vehicleModel}
                    onChange={(e) =>
                      setFormData({ ...formData, vehicleModel: e.target.value })
                    }
                    placeholder="CR-V"
                    className="mt-1 block w-full rounded-md border-2 border-[#111315] bg-white px-3 py-2.5 text-sm text-[#111315] placeholder:text-slate-400 focus:border-[#111315] focus:outline-none"
                  />
                  {errors.vehicleModel && (
                    <p className="mt-1 text-xs font-medium text-[#E1251B]">
                      {errors.vehicleModel}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* 2. Service Needed (Checkboxes) */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-sm font-bold text-[#111315]">
                  2. Service Needed *
                </p>
                <span className="text-xs text-slate-500">Select all that apply</span>
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {BOOKING_SERVICE_OPTIONS.map((service) => {
                  const checked = formData.servicesNeeded.includes(service);
                  return (
                    <label
                      key={service}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                        checked
                          ? 'border-[#111315] bg-[#111315] text-white'
                          : 'border-slate-200 bg-[#F1EDE4] text-[#111315] hover:border-slate-400'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleService(service)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          checked
                            ? 'border-[#E1251B] bg-[#E1251B] text-white'
                            : 'border-slate-400 bg-white'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                      <span className="leading-tight">{service}</span>
                    </label>
                  );
                })}
              </div>
              {errors.servicesNeeded && (
                <p className="mt-1.5 text-xs font-medium text-[#E1251B]">
                  {errors.servicesNeeded}
                </p>
              )}
            </div>

            {/* 3. Preferred Date & Time Slot */}
            <div>
              <p className="font-display text-sm font-bold text-[#111315]">
                3. Preferred Date &amp; Time Slot
              </p>

              <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredDate: e.target.value })
                    }
                    className="mt-1 block w-full rounded-md border-2 border-[#111315] bg-white px-3 py-2.5 text-sm text-[#111315] tabular-nums focus:border-[#111315] focus:outline-none"
                  />
                  {errors.preferredDate && (
                    <p className="mt-1 text-xs font-medium text-[#E1251B]">
                      {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-7">
                  <span className="block text-xs font-semibold text-slate-700">
                    Time Slot *
                  </span>
                  <div
                    role="radiogroup"
                    aria-label="Preferred time slot"
                    className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-3"
                  >
                    {TIME_SLOTS.map((slot) => {
                      const active = formData.timeSlot === slot.id;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setFormData({ ...formData, timeSlot: slot.id })}
                          className={`flex min-h-[44px] cursor-pointer flex-col items-start justify-center rounded-md border px-2.5 py-1.5 text-left transition-colors ${
                            active
                              ? 'border-[#111315] bg-[#111315] text-white'
                              : 'border-[#111315] bg-white text-[#111315] hover:border-slate-400'
                          }`}
                        >
                          <span className="text-xs font-semibold leading-tight">
                            {slot.id}
                          </span>
                          <span
                            className={`mt-0.5 text-[11px] tabular-nums leading-tight ${
                              active ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            {slot.hours}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Wait at Shop vs Drop-Off / Need Shuttle */}
            <div>
              <p className="font-display text-sm font-bold text-[#111315]">
                4. Visit Preference
              </p>
              <div
                role="radiogroup"
                aria-label="Wait at shop or drop off"
                className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {ATTENDANCE_OPTIONS.map((option) => {
                  const active = formData.attendanceOption === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() =>
                        setFormData({ ...formData, attendanceOption: option.id })
                      }
                      className={`flex min-h-[52px] cursor-pointer items-center justify-between rounded-lg border px-4 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#E1251B] bg-red-50/70 text-[#111315] ring-1 ring-[#E1251B]'
                          : 'border-slate-200 bg-[#F1EDE4] text-[#111315] hover:border-slate-400'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-semibold">{option.id}</span>
                        <span className="block text-xs text-slate-600">{option.detail}</span>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                          active
                            ? 'border-[#E1251B] bg-[#E1251B]'
                            : 'border-slate-400 bg-white'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Contact Information */}
            <div>
              <p className="font-display text-sm font-bold text-[#111315]">
                5. Your Contact Info
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Jordan Miller"
                    className="mt-1 block w-full rounded-md border-2 border-[#111315] bg-white px-3 py-2.5 text-sm text-[#111315] placeholder:text-slate-400 focus:border-[#111315] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-[#E1251B]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Phone *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(614) 555-0142"
                    className="mt-1 block w-full rounded-md border-2 border-[#111315] bg-white px-3 py-2.5 text-sm text-[#111315] tabular-nums placeholder:text-slate-400 focus:border-[#111315] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-[#E1251B]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Email *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jordan@example.com"
                    className="mt-1 block w-full rounded-md border-2 border-[#111315] bg-white px-3 py-2.5 text-sm text-[#111315] placeholder:text-slate-400 focus:border-[#111315] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-[#E1251B]">{errors.email}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Optional Notes */}
            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs font-semibold text-slate-700"
              >
                Notes or Symptoms (Optional)
              </label>
              <textarea
                id="booking-notes"
                rows={2}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any noises, warning lights, or estimate details..."
                className="mt-1 block w-full rounded-md border-2 border-[#111315] bg-white px-3 py-2 text-sm text-[#111315] placeholder:text-slate-400 focus:border-[#111315] focus:outline-none"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#E1251B]" aria-hidden="true" />
                <span>Written estimate before work · 3-Yr / 36k-Mi Warranty</span>
              </div>

              <button
                type="submit"
                className="btn-highway inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#E1251B] px-6 py-2.5 font-display text-xl font-black tracking-wide text-white uppercase hover:bg-[#C61E15] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
              >
                <Calendar className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Confirm Appointment</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
