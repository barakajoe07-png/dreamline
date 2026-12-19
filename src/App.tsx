import React, { useMemo, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { PassengerInfoView } from './components/PassengerInfoView';
import { SearchResultsView } from './components/SearchResultsView';
import { SeatSelectionModal } from './components/SeatSelectionModal';
import {
  AccountView,
  HelpView,
  InfoModal,
  PrintTicketView,
  SupportChatModal,
} from './components/TicketViews';
import {
  ActiveTab,
  AppScreen,
  BookingRecord,
  BusTrip,
  SearchQuery,
  SeatDefinition,
  UserProfile,
} from './types/booking';
import {
  loadBookings,
  loadUserProfile,
  saveBooking,
  saveUserProfile,
  searchTrips,
} from './utils/bookingLogic';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [language, setLanguage] = useState<'EN' | 'SW'>('EN');

  const [searchQuery, setSearchQuery] = useState<SearchQuery>({
    tripType: 'one-way',
    from: '',
    to: '',
    travelDate: '2026-12-13',
    returnDate: '2026-12-15',
  });

  const [activeTripForSeats, setActiveTripForSeats] = useState<BusTrip | null>(null);
  const [checkoutContext, setCheckoutContext] = useState<{
    trip: BusTrip;
    seats: SeatDefinition[];
    boardingPoint: string;
    droppingPoint: string;
  } | null>(null);

  const [bookings, setBookings] = useState<BookingRecord[]>(() => loadBookings());
  const [selectedTicketRef, setSelectedTicketRef] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile>(() => loadUserProfile());

  const [chatOpen, setChatOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState<'about' | 'terms' | 'privacy' | 'contact' | null>(
    null
  );
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 3200);
  };

  const resultsTrips = useMemo(
    () => searchTrips(searchQuery.from, searchQuery.to),
    [searchQuery.from, searchQuery.to]
  );

  // Seats already booked for a trip on the same travelDate in localStorage
  const getExtraBookedSeatsForTrip = (tripId: string): string[] => {
    return bookings
      .filter((b) => b.trip.id === tripId && b.travelDate === searchQuery.travelDate)
      .flatMap((b) => b.passengers.map((p) => p.seatLabel));
  };

  const handleNavigate = (nextScreen: AppScreen) => {
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBottomTab = (tab: ActiveTab) => {
    if (tab === 'home') handleNavigate('home');
    else if (tab === 'print-ticket') handleNavigate('print-ticket');
    else if (tab === 'help') handleNavigate('help');
    else if (tab === 'account') handleNavigate('account');
  };

  const handleBookingConfirmed = (record: BookingRecord) => {
    const updated = saveBooking(record);
    setBookings(updated);
    setSelectedTicketRef(record.bookingRef);
  };

  const handleSaveProfile = (next: UserProfile) => {
    setProfile(next);
    saveUserProfile(next);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        currentScreen={screen}
        language={language}
        onToggleLanguage={() => setLanguage((prev) => (prev === 'EN' ? 'SW' : 'EN'))}
        onNavigate={handleNavigate}
        onOpenInfoModal={(topic) => setInfoTopic(topic)}
      />

      <main className="flex-1">
        {screen === 'home' && (
          <HomeView
            searchQuery={searchQuery}
            onChangeSearch={setSearchQuery}
            onSearchSubmit={() => handleNavigate('results')}
            onShowAppToast={(store) =>
              showToast(`Dreamline & Travler mobile app is available on ${store}.`)
            }
          />
        )}

        {screen === 'results' && (
          <SearchResultsView
            searchQuery={searchQuery}
            trips={resultsTrips}
            onBack={() => handleNavigate('home')}
            onUpdateSearch={setSearchQuery}
            onSelectTrip={(trip) => setActiveTripForSeats(trip)}
          />
        )}

        {screen === 'passenger-info' && checkoutContext && (
          <PassengerInfoView
            trip={checkoutContext.trip}
            tripType={searchQuery.tripType}
            travelDate={searchQuery.travelDate}
            returnDate={searchQuery.returnDate}
            selectedSeats={checkoutContext.seats}
            boardingPoint={checkoutContext.boardingPoint}
            droppingPoint={checkoutContext.droppingPoint}
            onBackToResults={() => handleNavigate('results')}
            onBookingConfirmed={handleBookingConfirmed}
            onViewTicket={(ref) => {
              setSelectedTicketRef(ref);
              handleNavigate('print-ticket');
            }}
          />
        )}

        {screen === 'print-ticket' && (
          <PrintTicketView
            bookings={bookings}
            initialSelectedRef={selectedTicketRef}
          />
        )}

        {screen === 'help' && (
          <HelpView onOpenChat={() => setChatOpen(true)} />
        )}

        {screen === 'account' && (
          <AccountView
            profile={profile}
            bookings={bookings}
            onSaveProfile={handleSaveProfile}
            onOpenTicket={(ref) => {
              setSelectedTicketRef(ref);
              handleNavigate('print-ticket');
            }}
            onQuickBook={() => handleNavigate('home')}
          />
        )}
      </main>

      {(screen === 'home' ||
        screen === 'passenger-info' ||
        screen === 'print-ticket' ||
        screen === 'help' ||
        screen === 'account') && (
        <Footer
          onNavigate={handleNavigate}
          onOpenInfoModal={(topic) => setInfoTopic(topic)}
          onShowAppToast={(store) =>
            showToast(`Dreamline & Travler mobile app is available on ${store}.`)
          }
        />
      )}

      <BottomNav
        currentScreen={screen}
        language={language}
        onSelectTab={handleBottomTab}
        onOpenChat={() => setChatOpen(true)}
      />

      {activeTripForSeats && (
        <SeatSelectionModal
          trip={activeTripForSeats}
          bookedSeatOverrides={getExtraBookedSeatsForTrip(activeTripForSeats.id)}
          initialBoardingPoint={searchQuery.boardingPoint}
          initialDroppingPoint={searchQuery.droppingPoint}
          onClose={() => setActiveTripForSeats(null)}
          onConfirmSeats={({ seats, boardingPoint, droppingPoint }) => {
            setCheckoutContext({
              trip: activeTripForSeats,
              seats,
              boardingPoint,
              droppingPoint,
            });
            setActiveTripForSeats(null);
            handleNavigate('passenger-info');
          }}
        />
      )}

      {chatOpen && <SupportChatModal onClose={() => setChatOpen(false)} />}

      {infoTopic && (
        <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />
      )}

      {toastMsg && (
        <div
          role="status"
          className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg no-print"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
