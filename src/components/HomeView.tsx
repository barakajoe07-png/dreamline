import React, { useEffect, useRef, useState } from 'react';
import {
  Bus,
  MapPin,
  Calendar,
  Wifi,
  Zap,
  Armchair,
  Award,
  Briefcase,
  ThumbsUp,
  Ticket,
  Wallet,
  ArrowUpDown,
  ChevronDown,
} from 'lucide-react';
import { PROMO_SLIDES, TOP_ROUTES_TOWNS, getPointsForTown } from '../data/dreamlineData';
import { SearchQuery } from '../types/booking';
import {
  CUSTOM_POINT_VALUE,
  addDaysIso,
  filterTownSuggestions,
  formatDisplayDate,
  getKenyaNow,
} from '../utils/bookingLogic';
import { SeoRouteEntry } from '../utils/seoData';
import {
  AppStoreBadge,
  DreamlineLogo,
  GooglePlayBadge,
  TravlerLogo,
} from './BrandLogos';
import { SeoAccordion } from './SeoAccordion';

interface HomeViewProps {
  searchQuery: SearchQuery;
  onChangeSearch: (next: SearchQuery) => void;
  onSearchSubmit: () => void;
  onSelectSeoRoute?: (route: SeoRouteEntry) => void;
  onShowAppToast: (store: 'Google Play' | 'App Store') => void;
}

export function HomeView({
  searchQuery,
  onChangeSearch,
  onSearchSubmit,
  onSelectSeoRoute,
  onShowAppToast,
}: HomeViewProps) {
  const todayIso = getKenyaNow().isoDate;
  const [fromOpen, setFromOpen] = useState(false);
  const [toOpen, setToOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [activeSlide, setActiveSlide] = useState(3); // matches dot 4 highlighted in reference
  const searchCardRef = useRef<HTMLDivElement>(null);

  const boardingOptions = searchQuery.from.trim()
    ? getPointsForTown(searchQuery.from, 'boarding')
    : [];
  const droppingOptions = searchQuery.to.trim()
    ? getPointsForTown(searchQuery.to, 'dropping')
    : [];

  const [useCustomBoarding, setUseCustomBoarding] = useState<boolean>(() =>
    Boolean(
      searchQuery.boardingPoint &&
        searchQuery.from.trim() &&
        !getPointsForTown(searchQuery.from, 'boarding').includes(searchQuery.boardingPoint)
    )
  );
  const [useCustomDropping, setUseCustomDropping] = useState<boolean>(() =>
    Boolean(
      searchQuery.droppingPoint &&
        searchQuery.to.trim() &&
        !getPointsForTown(searchQuery.to, 'dropping').includes(searchQuery.droppingPoint)
    )
  );

  const fromSuggestions = filterTownSuggestions(searchQuery.from);
  const toSuggestions = filterTownSuggestions(searchQuery.to);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % PROMO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.from.trim() || !searchQuery.to.trim()) {
      setFormError('Please select both departure and destination towns.');
      return;
    }
    if (searchQuery.from.trim().toLowerCase() === searchQuery.to.trim().toLowerCase()) {
      setFormError('Departure and destination towns must be different.');
      return;
    }
    setFormError(null);
    onSearchSubmit();
  };

  const handleSwapTowns = () => {
    onChangeSearch({
      ...searchQuery,
      from: searchQuery.to,
      to: searchQuery.from,
      boardingPoint: '',
      droppingPoint: '',
    });
    setUseCustomBoarding(false);
    setUseCustomDropping(false);
    setFormError(null);
  };

  const handleTopRouteClick = (town: string) => {
    if (!searchQuery.from.trim()) {
      onChangeSearch({ ...searchQuery, from: town, boardingPoint: '' });
      setUseCustomBoarding(false);
    } else if (!searchQuery.to.trim() || searchQuery.to.toLowerCase() === town.toLowerCase()) {
      onChangeSearch({
        ...searchQuery,
        from: searchQuery.from.toLowerCase() === town.toLowerCase() ? 'Nairobi' : searchQuery.from,
        to: town,
        boardingPoint: '',
        droppingPoint: '',
      });
      setUseCustomBoarding(false);
      setUseCustomDropping(false);
    } else {
      onChangeSearch({ ...searchQuery, to: town, droppingPoint: '' });
      setUseCustomDropping(false);
    }
    setFormError(null);
    searchCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const slide = PROMO_SLIDES[activeSlide];

  return (
    <div className="bg-[#FAFAFA]">
      {/* Hero / Search Card */}
      <section
        ref={searchCardRef}
        className="bg-gradient-to-b from-[#FDF5F5] to-[#F7E9E9] border-b border-rose-100 rounded-b-3xl md:rounded-b-none"
      >
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-5 md:py-9">
          <div className="md:grid md:grid-cols-12 md:gap-8 md:items-center">
            {/* Desktop Context Column */}
            <div className="hidden md:block md:col-span-5 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B92B27]">
                Dreamline Express Coaches
              </p>
              <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight [text-wrap:balance]">
                Travel across Kenya in executive comfort
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Daily departures linking Nairobi, Mombasa, Kisumu, Eldoret, Malindi, and Lamu.
                Reserve your preferred VIP, Business, or Normal seat online in under a minute.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 text-xs text-slate-700 font-medium">
                <span className="whitespace-nowrap">40+ Destinations</span>
                <span aria-hidden="true">·</span>
                <span className="whitespace-nowrap">GPS Tracked Fleet</span>
                <span aria-hidden="true">·</span>
                <span className="whitespace-nowrap">Instant M-Pesa Tickets</span>
              </div>
            </div>

            {/* Search Form Card */}
            <form
              onSubmit={handleSubmit}
              className="md:col-span-7 md:bg-white md:p-6 md:rounded-2xl md:shadow-sm md:border md:border-rose-100"
            >
              {/* Trip Type Radio Toggle */}
              <div className="flex items-center justify-between gap-4 mb-2">
                <div className="flex items-center gap-5">
                  <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-medium text-slate-800">
                    <input
                      type="radio"
                      name="tripType"
                      value="one-way"
                      checked={searchQuery.tripType === 'one-way'}
                      onChange={() =>
                        onChangeSearch({ ...searchQuery, tripType: 'one-way' })
                      }
                      className="sr-only"
                    />
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        searchQuery.tripType === 'one-way'
                          ? 'border-[#C4312C]'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {searchQuery.tripType === 'one-way' && (
                        <span className="w-2 h-2 rounded-full bg-[#C4312C]" />
                      )}
                    </span>
                    <span>One Way</span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-medium text-slate-700">
                    <input
                      type="radio"
                      name="tripType"
                      value="round-trip"
                      checked={searchQuery.tripType === 'round-trip'}
                      onChange={() =>
                        onChangeSearch({ ...searchQuery, tripType: 'round-trip' })
                      }
                      className="sr-only"
                    />
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        searchQuery.tripType === 'round-trip'
                          ? 'border-[#C4312C]'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {searchQuery.tripType === 'round-trip' && (
                        <span className="w-2 h-2 rounded-full bg-[#C4312C]" />
                      )}
                    </span>
                    <span>Round Trip</span>
                  </label>
                </div>
              </div>

              {/* Travler Co-brand line */}
              <div className="flex items-center justify-end gap-2 mb-2.5">
                <span className="text-xs text-slate-700 font-medium">
                  Book your next ticket using
                </span>
                <TravlerLogo className="h-6 w-auto" />
              </div>

              {/* Stacked Input Fields */}
              <div className="space-y-2.5 relative">
                {/* From Input */}
                <div className="relative bg-white rounded-xl border border-rose-200/80 px-3.5 py-2.5 focus-within:border-[#C4312C] transition-colors">
                  <label
                    htmlFor="search-from-input"
                    className="block text-[11px] font-medium text-slate-500 mb-0.5"
                  >
                    From
                  </label>
                  <div className="flex items-center gap-2.5">
                    <Bus className="w-5 h-5 text-slate-500 shrink-0" />
                    <input
                      id="search-from-input"
                      type="text"
                      value={searchQuery.from}
                      placeholder="e.g Mombasa"
                      onFocus={() => {
                        setFromOpen(true);
                        setToOpen(false);
                      }}
                      onBlur={() => window.setTimeout(() => setFromOpen(false), 160)}
                      onChange={(e) => {
                        onChangeSearch({
                          ...searchQuery,
                          from: e.target.value,
                          boardingPoint: '',
                        });
                        setFormError(null);
                      }}
                      className="w-full text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
                      autoComplete="off"
                    />
                  </div>
                  {fromOpen && fromSuggestions.length > 0 && (
                    <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-lg max-h-52 overflow-y-auto z-20">
                      {fromSuggestions.slice(0, 12).map((town) => (
                        <button
                          key={town}
                          type="button"
                          onMouseDown={() => {
                            onChangeSearch({
                              ...searchQuery,
                              from: town,
                              boardingPoint: '',
                            });
                            setFromOpen(false);
                            setFormError(null);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-[#FDF2F2] hover:text-[#B92B27] flex items-center gap-2 cursor-pointer"
                        >
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{town}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Swap Towns Button */}
                <button
                  type="button"
                  onClick={handleSwapTowns}
                  aria-label="Swap departure and destination towns"
                  className="absolute right-3 top-[58px] z-10 w-8 h-8 rounded-full bg-white border border-rose-200 text-slate-600 hover:text-[#C4312C] hover:border-[#C4312C] shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowUpDown className="w-3.5 h-3.5" />
                </button>

                {/* To Input */}
                <div className="relative bg-white rounded-xl border border-rose-200/80 px-3.5 py-2.5 focus-within:border-[#C4312C] transition-colors">
                  <label
                    htmlFor="search-to-input"
                    className="block text-[11px] font-medium text-slate-500 mb-0.5"
                  >
                    To
                  </label>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-5 h-5 text-slate-500 shrink-0" />
                    <input
                      id="search-to-input"
                      type="text"
                      value={searchQuery.to}
                      placeholder="e.g Nairobi"
                      onFocus={() => {
                        setToOpen(true);
                        setFromOpen(false);
                      }}
                      onBlur={() => window.setTimeout(() => setToOpen(false), 160)}
                      onChange={(e) => {
                        onChangeSearch({
                          ...searchQuery,
                          to: e.target.value,
                          droppingPoint: '',
                        });
                        setFormError(null);
                      }}
                      className="w-full text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
                      autoComplete="off"
                    />
                  </div>
                  {toOpen && toSuggestions.length > 0 && (
                    <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-slate-200 rounded-xl shadow-lg max-h-52 overflow-y-auto z-20">
                      {toSuggestions.slice(0, 12).map((town) => (
                        <button
                          key={town}
                          type="button"
                          onMouseDown={() => {
                            onChangeSearch({
                              ...searchQuery,
                              to: town,
                              droppingPoint: '',
                            });
                            setToOpen(false);
                            setFormError(null);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-[#FDF2F2] hover:text-[#B92B27] flex items-center gap-2 cursor-pointer"
                        >
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{town}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Travel Date Input */}
                <div
                  className={
                    searchQuery.tripType === 'round-trip'
                      ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5'
                      : 'grid grid-cols-1 gap-2.5'
                  }
                >
                  <div className="bg-white rounded-xl border border-rose-200/80 px-3.5 py-2.5 focus-within:border-[#C4312C] transition-colors">
                    <label
                      htmlFor="search-travel-date"
                      className="block text-[11px] font-medium text-slate-500 mb-0.5"
                    >
                      Travel Date
                    </label>
                    <div className="relative flex items-center gap-2.5">
                      <Calendar className="w-5 h-5 text-slate-500 shrink-0" />
                      <span className="text-sm font-bold text-slate-900 tabular-nums">
                        {formatDisplayDate(searchQuery.travelDate)}
                      </span>
                      <input
                        id="search-travel-date"
                        type="date"
                        value={searchQuery.travelDate}
                        min={todayIso}
                        onChange={(e) => {
                          const nextDate = e.target.value;
                          const nextReturn =
                            searchQuery.returnDate && searchQuery.returnDate < nextDate
                              ? addDaysIso(nextDate, 2)
                              : searchQuery.returnDate;
                          onChangeSearch({
                            ...searchQuery,
                            travelDate: nextDate,
                            returnDate: nextReturn,
                          });
                        }}
                        className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                        aria-label="Travel Date"
                      />
                    </div>
                  </div>

                  {searchQuery.tripType === 'round-trip' && (
                    <div className="bg-white rounded-xl border border-rose-200/80 px-3.5 py-2.5 focus-within:border-[#C4312C] transition-colors">
                      <label
                        htmlFor="search-return-date"
                        className="block text-[11px] font-medium text-slate-500 mb-0.5"
                      >
                        Return Date
                      </label>
                      <div className="relative flex items-center gap-2.5">
                        <Calendar className="w-5 h-5 text-slate-500 shrink-0" />
                        <span className="text-sm font-bold text-slate-900 tabular-nums">
                          {formatDisplayDate(searchQuery.returnDate)}
                        </span>
                        <input
                          id="search-return-date"
                          type="date"
                          value={searchQuery.returnDate}
                          min={searchQuery.travelDate}
                          onChange={(e) =>
                            onChangeSearch({ ...searchQuery, returnDate: e.target.value })
                          }
                          className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                          aria-label="Return Date"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Boarding & Drop-off Point Selectors (shown once From/To are filled) */}
                {(searchQuery.from.trim() || searchQuery.to.trim()) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="bg-white rounded-xl border border-rose-200/80 px-3.5 py-2 focus-within:border-[#C4312C] transition-colors">
                      <label
                        htmlFor="home-boarding-select"
                        className="block text-[11px] font-medium text-slate-500 mb-0.5"
                      >
                        Boarding / Pick-up Point
                      </label>
                      <div className="relative flex items-center">
                        <select
                          id="home-boarding-select"
                          disabled={!searchQuery.from.trim()}
                          value={useCustomBoarding ? CUSTOM_POINT_VALUE : searchQuery.boardingPoint || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (val === CUSTOM_POINT_VALUE) {
                              setUseCustomBoarding(true);
                              onChangeSearch({
                                ...searchQuery,
                                boardingPoint: boardingOptions.includes(searchQuery.boardingPoint || '')
                                  ? ''
                                  : searchQuery.boardingPoint || '',
                              });
                            } else {
                              setUseCustomBoarding(false);
                              onChangeSearch({
                                ...searchQuery,
                                boardingPoint: val,
                              });
                            }
                          }}
                          className="w-full appearance-none bg-transparent pr-6 text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer disabled:text-slate-400"
                        >
                          <option value="">Any boarding stage</option>
                          {boardingOptions.map((pt) => (
                            <option key={pt} value={pt}>
                              {pt}
                            </option>
                          ))}
                          {searchQuery.from.trim() && (
                            <option value={CUSTOM_POINT_VALUE}>+ Custom pick-up point...</option>
                          )}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-500 pointer-events-none shrink-0" />
                      </div>
                      {useCustomBoarding && searchQuery.from.trim() && (
                        <input
                          id="home-boarding-custom"
                          type="text"
                          value={searchQuery.boardingPoint || ''}
                          onChange={(e) =>
                            onChangeSearch({
                              ...searchQuery,
                              boardingPoint: e.target.value,
                            })
                          }
                          placeholder={`Type pick-up point in ${searchQuery.from}`}
                          aria-label="Custom boarding point"
                          className="w-full mt-2 pt-1.5 border-t border-rose-100 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
                        />
                      )}
                    </div>

                    <div className="bg-white rounded-xl border border-rose-200/80 px-3.5 py-2 focus-within:border-[#C4312C] transition-colors">
                      <label
                        htmlFor="home-dropoff-select"
                        className="block text-[11px] font-medium text-slate-500 mb-0.5"
                      >
                        Drop-off Point (Optional)
                      </label>
                      <div className="relative flex items-center">
                        <select
                          id="home-dropoff-select"
                          disabled={!searchQuery.to.trim()}
                          value={useCustomDropping ? CUSTOM_POINT_VALUE : searchQuery.droppingPoint || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (val === CUSTOM_POINT_VALUE) {
                              setUseCustomDropping(true);
                              onChangeSearch({
                                ...searchQuery,
                                droppingPoint: droppingOptions.includes(searchQuery.droppingPoint || '')
                                  ? ''
                                  : searchQuery.droppingPoint || '',
                              });
                            } else {
                              setUseCustomDropping(false);
                              onChangeSearch({
                                ...searchQuery,
                                droppingPoint: val,
                              });
                            }
                          }}
                          className="w-full appearance-none bg-transparent pr-6 text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer disabled:text-slate-400"
                        >
                          <option value="">Any drop-off stage</option>
                          {droppingOptions.map((pt) => (
                            <option key={pt} value={pt}>
                              {pt}
                            </option>
                          ))}
                          {searchQuery.to.trim() && (
                            <option value={CUSTOM_POINT_VALUE}>+ Custom drop-off point...</option>
                          )}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-500 pointer-events-none shrink-0" />
                      </div>
                      {useCustomDropping && searchQuery.to.trim() && (
                        <input
                          id="home-dropoff-custom"
                          type="text"
                          value={searchQuery.droppingPoint || ''}
                          onChange={(e) =>
                            onChangeSearch({
                              ...searchQuery,
                              droppingPoint: e.target.value,
                            })
                          }
                          placeholder={`Type drop-off point in ${searchQuery.to}`}
                          aria-label="Custom drop-off point"
                          className="w-full mt-2 pt-1.5 border-t border-rose-100 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#B92B27] mt-2.5 px-1">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full mt-4 h-12 rounded-full bg-[#CE6F6D] hover:bg-[#B92B27] active:scale-[0.99] text-white font-semibold text-sm tracking-wide shadow-sm transition-all cursor-pointer"
              >
                SEARCH BUS
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-7 space-y-8">
        {/* Amenities Section */}
        <section>
          <h2 className="text-lg font-bold text-slate-900">Amenities</h2>
          <p className="text-xs text-slate-600 mt-0.5 mb-3.5">
            Travel in comfort with our premium facilities
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            <div className="bg-[#EEF4FF] border border-blue-100 rounded-xl py-5 px-3 flex flex-col items-center justify-center text-center gap-2.5">
              <div className="w-14 h-14 rounded-full bg-white shadow-xs flex items-center justify-center text-slate-900">
                <Wifi className="w-7 h-7 stroke-[2.2]" />
              </div>
              <span className="text-xs font-semibold text-slate-800">Free Wi-Fi</span>
            </div>

            <div className="bg-[#ECF9F0] border border-emerald-100 rounded-xl py-5 px-3 flex flex-col items-center justify-center text-center gap-2.5">
              <div className="w-14 h-14 rounded-full bg-white shadow-xs flex items-center justify-center text-[#DC5A47]">
                <Zap className="w-7 h-7 stroke-[1.9]" />
              </div>
              <span className="text-xs font-semibold text-slate-800">Power Outlets</span>
            </div>

            <div className="bg-[#FEF9E6] border border-amber-100 rounded-xl py-5 px-3 flex flex-col items-center justify-center text-center gap-2.5">
              <div className="w-14 h-14 rounded-full bg-white shadow-xs flex items-center justify-center text-[#DC5A47]">
                <Armchair className="w-7 h-7 stroke-[1.9]" />
              </div>
              <span className="text-xs font-semibold text-slate-800">Extra Legroom</span>
            </div>

            <div className="bg-[#FDF1F2] border border-rose-100 rounded-xl py-5 px-3 flex flex-col items-center justify-center text-center gap-2.5">
              <div className="w-14 h-14 rounded-full bg-white shadow-xs flex items-center justify-center text-[#DC5A47]">
                <Award className="w-7 h-7 stroke-[1.9]" />
              </div>
              <span className="text-xs font-semibold text-slate-800">VIP Seating</span>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section>
          <h2 className="text-lg font-bold text-slate-900">Benefits</h2>
          <p className="text-xs text-slate-600 mt-0.5 mb-3.5">
            Experience the best transport service in the region
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-3.5 border border-slate-100 shadow-xs flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#FDF2F2] flex items-center justify-center shrink-0 text-[#8B4513]">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Safety First</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Professional drivers and GPS tracked buses.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3.5 border border-slate-100 shadow-xs flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#FDF2F2] flex items-center justify-center shrink-0 text-[#D97706]">
                <ThumbsUp className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Punctuality</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  We value your time and stick to schedules.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3.5 border border-slate-100 shadow-xs flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#FDF2F2] flex items-center justify-center shrink-0 text-[#C4312C]">
                <Ticket className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Easy Booking</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Book and manage tickets effortlessly online.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3.5 border border-slate-100 shadow-xs flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-[#FDF2F2] flex items-center justify-center shrink-0 text-[#78350F]">
                <Wallet className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Affordable Rates</h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Competitive pricing without compromising quality.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Download Playstore App Dark Banner */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#111111] text-white rounded-2xl p-6 relative overflow-hidden flex items-center justify-between min-h-[190px]">
            <div className="relative z-10 max-w-[58%] space-y-4">
              <h2 className="text-xl font-normal leading-snug">
                <span className="font-extrabold">Download</span> our app on the playstore
              </h2>
              <GooglePlayBadge compact onClick={() => onShowAppToast('Google Play')} />
            </div>

            {/* Tilted Smartphone Mockup */}
            <div
              aria-hidden="true"
              className="w-36 h-48 bg-white text-slate-900 rounded-2xl border-4 border-neutral-800 shadow-2xl p-3 flex flex-col items-center justify-between -rotate-6 translate-y-4 translate-x-2 shrink-0"
            >
              <DreamlineLogo className="h-7 w-auto mt-1" />
              <div className="text-center">
                <p className="text-[11px] font-bold text-slate-900 leading-tight">
                  Welcome to DreamLine
                </p>
                <p className="text-[8px] text-slate-500 mt-0.5">Your journey, our pride</p>
              </div>
              <div className="w-full bg-[#111111] text-white text-[9px] font-semibold py-1.5 rounded-full text-center">
                Sign In
              </div>
            </div>
          </div>

          {/* Promo Carousel Banner */}
          <div className="bg-[#0B0B0B] rounded-2xl p-4 flex flex-col justify-between min-h-[190px]">
            <div
              className={`rounded-xl bg-gradient-to-r ${slide.bgGradient} p-5 flex items-center justify-between gap-4 min-h-[128px] transition-all duration-300`}
            >
              <div className="space-y-1.5">
                <span
                  className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/20 text-white"
                >
                  {slide.badge}
                </span>
                <h3 className="text-lg font-extrabold text-white leading-tight">
                  {slide.headline}
                </h3>
                <p className="text-xs text-white/90 max-w-xs">{slide.subline}</p>
              </div>
              <div className="hidden sm:flex w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-xs items-center justify-center shrink-0">
                <Bus className="w-8 h-8 text-white" />
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 pt-3" role="tablist" aria-label="Promotions">
              {PROMO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`View promotion ${idx + 1}: ${s.headline}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeSlide ? 'w-6 bg-white' : 'w-2 bg-white/35 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Our Top Routes Section */}
        <section className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5">
          <h2 className="text-base font-bold text-[#B92B27] mb-3.5">Our top routes</h2>
          <div className="flex flex-wrap gap-2">
            {TOP_ROUTES_TOWNS.map((town) => (
              <button
                key={town}
                type="button"
                onClick={() => handleTopRouteClick(town)}
                className="px-3.5 py-1.5 rounded-full border border-rose-100 bg-white hover:bg-[#FDF2F2] hover:border-[#C4312C] hover:text-[#B92B27] text-xs font-medium text-slate-700 transition-colors cursor-pointer"
              >
                {town}
              </button>
            ))}
          </div>
        </section>

        {/* Travler Mobile App Spotlight */}
        <section className="py-4 flex flex-col items-center text-center">
          <div className="w-60 rounded-t-[2.2rem] border-x-[6px] border-t-[6px] border-neutral-900 bg-white pt-4 pb-6 px-4 shadow-sm relative">
            <div className="w-20 h-3 bg-neutral-900 rounded-b-xl mx-auto -mt-4 mb-8" />
            <div className="flex justify-center py-4">
              <TravlerLogo className="h-10 w-auto" />
            </div>
          </div>

          <div className="mt-5 flex flex-col items-center gap-3">
            <GooglePlayBadge onClick={() => onShowAppToast('Google Play')} />
            <AppStoreBadge onClick={() => onShowAppToast('App Store')} />
          </div>
        </section>

        {/* Closed-by-default collapsible Q&A and full crawlable routes directory */}
        <SeoAccordion onSelectRoute={onSelectSeoRoute} />
      </div>
    </div>
  );
}
