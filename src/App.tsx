import { useEffect, useState } from 'react';
import { BookingModal, type BookingPrefill } from './components/BookingModal';
import { ClaimOfferModal } from './components/ClaimOfferModal';
import {
  CostEstimatorSection,
  type EstimatorQuoteSelection,
} from './components/CostEstimatorSection';
import { CouponsSection } from './components/CouponsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileBottomBar } from './components/MobileBottomBar';
import { RevealSection } from './components/RevealSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicesSection } from './components/ServicesSection';
import { VehiclesSection } from './components/VehiclesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { SHOP_INFO, type BookingServiceOption, type ShopCoupon } from './data/shopData';

function mapServiceTitleToOption(serviceTitle: string): BookingServiceOption {
  const lower = serviceTitle.toLowerCase();
  if (lower.includes('oil')) return 'Oil Change';
  if (lower.includes('brake')) return 'Brakes';
  if (lower.includes('diagnostic') || lower.includes('engine')) {
    return 'Check Engine Light';
  }
  if (lower.includes('tire') || lower.includes('alignment')) return 'Tires';
  if (lower.includes('ac') || lower.includes('heat')) return 'AC Repair';
  return 'Other';
}

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [activeCoupon, setActiveCoupon] = useState<ShopCoupon | null>(null);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({
    services: ['Oil Change'],
    make: '',
    model: '',
    notes: '',
  });

  useEffect(() => {
    document.title = `${SHOP_INFO.name} | ASE-Certified Auto Repair in ${SHOP_INFO.cityState}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        `Honest, ASE-certified auto repair, brake service, diagnostics, tires, and wheel alignment in ${SHOP_INFO.cityState}. Backed by our ${SHOP_INFO.warranty}.`,
      );
    }
  }, []);

  const openGeneralBooking = () => {
    setBookingPrefill({
      services: ['Oil Change'],
      make: '',
      model: '',
      notes: '',
    });
    setBookingOpen(true);
  };

  const openQuoteForService = (serviceTitle: string) => {
    const mapped = mapServiceTitleToOption(serviceTitle);
    setBookingPrefill({
      services: [mapped],
      make: '',
      model: '',
      notes: mapped === 'Other' ? `Requested quote for: ${serviceTitle}` : '',
    });
    setBookingOpen(true);
  };

  const openQuoteForMake = (makeName: string) => {
    setBookingPrefill({
      services: ['Other'],
      make: makeName,
      model: '',
      notes: '',
    });
    setBookingOpen(true);
  };

  const openQuoteFromEstimator = (selection: EstimatorQuoteSelection) => {
    setBookingPrefill({
      services: [selection.bookingService],
      make: '',
      model: '',
      notes: `Estimator quote request: ${selection.serviceLabel} (${selection.vehicleType}, ballpark ${selection.priceRange})`,
    });
    setBookingOpen(true);
  };

  const applyOfferToBooking = (coupon: ShopCoupon) => {
    setActiveCoupon(null);
    setBookingPrefill({
      services: [coupon.bookingCheckbox],
      make: '',
      model: '',
      notes: `Applying offer ${coupon.code}: ${coupon.discountHeadline} ${coupon.title}`,
    });
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F1EDE4] text-[#111315]">
      <Header onBookClick={openGeneralBooking} />

      <main>
        <Hero onScheduleClick={openGeneralBooking} />
        <RevealSection>
          <ServicesSection onSelectQuote={openQuoteForService} />
        </RevealSection>
        <RevealSection>
          <VehiclesSection onSelectMake={openQuoteForMake} />
        </RevealSection>
        <RevealSection>
          <WhyChooseUsSection onScheduleClick={openGeneralBooking} />
        </RevealSection>
        <RevealSection>
          <CostEstimatorSection onLockInQuote={openQuoteFromEstimator} />
        </RevealSection>
        <RevealSection>
          <CouponsSection onClaimOffer={setActiveCoupon} />
        </RevealSection>
        <RevealSection>
          <ReviewsSection />
        </RevealSection>
      </main>

      <Footer onScheduleClick={openGeneralBooking} />

      <MobileBottomBar onBookClick={openGeneralBooking} />

      <ClaimOfferModal
        coupon={activeCoupon}
        onClose={() => setActiveCoupon(null)}
        onApplyToBooking={applyOfferToBooking}
      />

      <BookingModal
        isOpen={bookingOpen}
        prefill={bookingPrefill}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
