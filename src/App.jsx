import { useState } from 'react';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Navbar from './components/Navbar';
import ProsSection from './components/ProsSection';
import ReviewsAndGuarantee from './components/ReviewsAndGuarantee';
import ServicesSection from './components/ServicesSection';

export default function App() {
  const [proFilter, setProFilter] = useState('all');
  const [bookingState, setBookingState] = useState({
    isOpen: false,
    initialData: {},
  });

  const openBooking = (initialData = {}) => {
    setBookingState({
      isOpen: true,
      initialData,
    });
  };

  const closeBooking = () => {
    setBookingState((prev) => ({ ...prev, isOpen: false }));
  };

  const handleQuickMatch = ({ issue, zip, category }) => {
    if (category) {
      setProFilter(category);
    }
    openBooking({
      issue,
      zip,
      category,
      urgency: 'emergency',
    });
  };

  const handleSelectCategory = (service) => {
    setProFilter(service.id === 'appliances' ? 'all' : service.id);
    openBooking({
      category: service.id,
      issue: service.commonIssues[0],
      urgency: service.emergencyAvailable ? 'emergency' : 'today',
    });
  };

  const handleBookPro = (pro) => {
    openBooking({
      category: pro.category,
      proName: pro.name,
      issue: `${pro.categoryLabel} преглед / поправка со ${pro.company}`,
      urgency: 'today',
    });
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-slate-900">
      <Navbar onOpenBooking={openBooking} />

      <main>
        <Hero onQuickMatch={handleQuickMatch} />
        <ServicesSection onSelectCategory={handleSelectCategory} />
        <HowItWorks onOpenBooking={openBooking} />
        <ProsSection
          activeFilter={proFilter}
          onFilterChange={setProFilter}
          onBookPro={handleBookPro}
        />
        <ReviewsAndGuarantee onOpenBooking={openBooking} />
      </main>

      <Footer onOpenBooking={openBooking} />

      <BookingModal
        isOpen={bookingState.isOpen}
        initialData={bookingState.initialData}
        onClose={closeBooking}
      />
    </div>
  );
}
