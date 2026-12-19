import React, { useEffect, useMemo, useState } from 'react';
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
  addDaysIso,
  applyLiveScheduleAndSeats,
  getKenyaNow,
  loadBookings,
  loadUserProfile,
  saveBooking,
  saveUserProfile,
  searchTrips,
} from './utils/bookingLogic';
import {
  SeoRouteEntry,
  findRouteByPathname,
  routeToSlug,
  updatePageSeoMeta,
} from './utils/seoData';

const DEFAULT_TITLE = 'Dreamline Express — Online Bus Booking';
const DEFAULT_DESCRIPTION =
  'Book intercity bus tickets across Kenya with Dreamline Express powered by Travler and Voltic. Search live departure times, select VIP, Business, or Normal seats, and print e-tickets.';

function getInitialRouteState(): { screen: AppScreen; from: string; to: string } {
  if (typeof window === 'undefined') {
    return { screen: 'home', from: '', to: '' };
  }
  const matched = findRouteByPathname(window.location.pathname);
  if (matched) {
    return { screen: 'results', from: matched.origin, to: matched.destination };
  }
  return { screen: 'home', from: '', to: '' };
}

export default function App() {
  const initialRoute = useMemo(() => getInitialRouteState(), []);
  const [screen, setScreen] = useState<AppScreen>(initialRoute.screen);
  const [language, setLanguage] = useState<'EN' | 'SW'>('EN');

  const [searchQuery, setSearchQuery] = useState<SearchQuery>(() => {
    const today = getKenyaNow().isoDate;
    return {
      tripType: 'one-way',
      from: initialRoute.from,
      to: initialRoute.to,
      travelDate: today,
      returnDate: addDaysIso(today, 2),
    };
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

  useEffect(() => {
    const handlePopState = () => {
      const matched = findRouteByPathname(window.location.pathname);
      if (matched) {
        setSearchQuery((prev) => ({
          ...prev,
          from: matched.origin,
          to: matched.destination,
          boardingPoint: '',
          droppingPoint: '',
        }));
        setScreen('results');
      } else {
        setScreen('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (screen === 'results' && searchQuery.from.trim() && searchQuery.to.trim()) {
      const slug = routeToSlug(searchQuery.from, searchQuery.to);
      updatePageSeoMeta({
        title: `${searchQuery.from} to ${searchQuery.to} Bus Tickets & Times — Dreamline Express`,
        description: `Check live departure times, seat availability, and fares for buses from ${searchQuery.from} to ${searchQuery.to} with Dreamline Express. Book VIP, Business, or Normal seats online.`,
        path: `/${slug}`,
      });
    } else {
      updatePageSeoMeta({
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        path: '/',
      });
    }
  }, [screen, searchQuery.from, searchQuery.to]);

  const resultsTrips = useMemo(() => {
    const baseTrips = searchTrips(searchQuery.from, searchQuery.to);
    return applyLiveScheduleAndSeats(baseTrips, searchQuery.travelDate);
  }, [searchQuery.from, searchQuery.to, searchQuery.travelDate]);

  const getExtraBookedSeatsForTrip = (tripId: string): string[] => {
    return bookings
      .filter((b) => b.trip.id === tripId && b.travelDate === searchQuery.travelDate)
      .flatMap((b) => b.passengers.map((p) => p.seatLabel));
  };

  const pushPath = (path: string) => {
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
  };

  const handleNavigate = (nextScreen: AppScreen) => {
    if (nextScreen === 'home') {
      pushPath('/');
    }
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = () => {
    if (searchQuery.from.trim() && searchQuery.to.trim()) {
      pushPath(`/${routeToSlug(searchQuery.from, searchQuery.to)}`);
    }
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSeoRoute = (route: SeoRouteEntry) => {
    setSearchQuery((prev) => ({
      ...prev,
      from: route.origin,
      to: route.destination,
      boardingPoint: '',
      droppingPoint: '',
    }));
    pushPath(route.path);
    setScreen('results');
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
            onSearchSubmit={handleSearchSubmit}
            onSelectSeoRoute={handleSelectSeoRoute}
            onShowAppToast={(store) =>
              showToast(`Dreamline & Travler mobile app is available on ${store}.`)
            }
          />
        )}

        {screen === 'results' && (
          <SearchResultsView
            key={`${searchQuery.from.toLowerCase()}-${searchQuery.to.toLowerCase()}`}
            searchQuery={searchQuery}
            trips={resultsTrips}
            onBack={() => handleNavigate('home')}
            onUpdateSearch={(next) => {
              if (next.from.trim() && next.to.trim()) {
                pushPath(`/${routeToSlug(next.from, next.to)}`);
              }
              setSearchQuery(next);
            }}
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
