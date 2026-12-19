import React, { useMemo, useState } from 'react';
import { ArrowLeft, Bus, MapPin, Clock, ChevronDown, Star, X } from 'lucide-react';
import { BusTrip, DepartureWindow, SearchQuery } from '../types/booking';
import {
  addDaysIso,
  filterTownSuggestions,
  filterTrips,
  formatKes,
  getKenyaNow,
} from '../utils/bookingLogic';
import { DreamlineLogo } from './BrandLogos';

interface SearchResultsViewProps {
  searchQuery: SearchQuery;
  trips: BusTrip[];
  onBack: () => void;
  onUpdateSearch: (next: SearchQuery) => void;
  onSelectTrip: (trip: BusTrip) => void;
}

export function SearchResultsView({
  searchQuery,
  trips,
  onBack,
  onUpdateSearch,
  onSelectTrip,
}: SearchResultsViewProps) {
  const todayIso = getKenyaNow().isoDate;
  const allBoardingPoints = useMemo(() => {
    const set = new Set<string>();
    trips.forEach((t) => t.boardingPoints.forEach((p) => set.add(p)));
    return Array.from(set);
  }, [trips]);

  const allDroppingPoints = useMemo(() => {
    const set = new Set<string>();
    trips.forEach((t) => t.droppingPoints.forEach((p) => set.add(p)));
    return Array.from(set);
  }, [trips]);

  const isCustomBoarding = Boolean(
    searchQuery.boardingPoint && !allBoardingPoints.includes(searchQuery.boardingPoint)
  );
  const isCustomDropping = Boolean(
    searchQuery.droppingPoint && !allDroppingPoints.includes(searchQuery.droppingPoint)
  );

  const [boardingFilter, setBoardingFilter] = useState<string>(() =>
    searchQuery.boardingPoint && allBoardingPoints.includes(searchQuery.boardingPoint)
      ? searchQuery.boardingPoint
      : 'all'
  );
  const [droppingFilter, setDroppingFilter] = useState<string>(() =>
    searchQuery.droppingPoint && allDroppingPoints.includes(searchQuery.droppingPoint)
      ? searchQuery.droppingPoint
      : 'all'
  );
  const [departureWindow, setDepartureWindow] = useState<DepartureWindow>('all');
  const [modifyOpen, setModifyOpen] = useState(false);

  const [draftQuery, setDraftQuery] = useState<SearchQuery>(searchQuery);

  const filteredTrips = useMemo(
    () =>
      filterTrips(trips, {
        boardingPoint: boardingFilter,
        droppingPoint: droppingFilter,
        departureWindow,
      }),
    [trips, boardingFilter, droppingFilter, departureWindow]
  );

  const handleApplyModify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftQuery.from.trim() || !draftQuery.to.trim()) return;
    onUpdateSearch(draftQuery);
    setBoardingFilter('all');
    setDroppingFilter('all');
    setDepartureWindow('all');
    setModifyOpen(false);
  };

  return (
    <div className="min-h-[75vh] bg-[#FAFAFA] pb-24 md:pb-12">
      {/* Crimson Subheader Bar */}
      <div className="bg-[#B92B27] text-white">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-3 flex items-center gap-3.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to search"
            className="w-9 h-9 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <Bus className="w-6 h-6 shrink-0 text-white/90" />

          <div className="min-w-0">
            <h1 className="text-sm md:text-base font-extrabold uppercase tracking-wide truncate">
              {searchQuery.from.toUpperCase()} - {searchQuery.to.toUpperCase()}
            </h1>
            <p className="text-xs text-white/90 tabular-nums">{searchQuery.travelDate}</p>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border-b border-slate-200/70">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-2.5 flex items-center gap-2.5 overflow-x-auto">
          <button
            type="button"
            onClick={() => {
              setDraftQuery(searchQuery);
              setModifyOpen(true);
            }}
            className="px-4 py-2 rounded-full bg-[#B92B27] hover:bg-[#991B1B] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            Modify Trip
          </button>

          {/* Boarding Filter */}
          <div className="relative inline-flex items-center bg-white border border-slate-200 rounded-full px-3 py-1.5 shrink-0">
            <span className="w-6 h-6 rounded-full bg-[#FDF2F2] text-[#B92B27] flex items-center justify-center mr-1.5 shrink-0">
              <MapPin className="w-3.5 h-3.5" />
            </span>
            <select
              aria-label="Filter by boarding point"
              value={boardingFilter}
              onChange={(e) => {
                const val = e.target.value;
                setBoardingFilter(val);
                onUpdateSearch({
                  ...searchQuery,
                  boardingPoint: val === 'all' ? '' : val,
                });
              }}
              className="appearance-none bg-transparent pr-5 max-w-[130px] truncate text-xs font-medium text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="all">Boarding</option>
              {allBoardingPoints.map((pt) => (
                <option key={pt} value={pt}>
                  {pt}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 pointer-events-none -ml-4 shrink-0" />
          </div>

          {/* Dropping Filter */}
          <div className="relative inline-flex items-center bg-white border border-slate-200 rounded-full px-3 py-1.5 shrink-0">
            <span className="w-6 h-6 rounded-full bg-[#FDF2F2] text-[#B92B27] flex items-center justify-center mr-1.5 shrink-0">
              <MapPin className="w-3.5 h-3.5" />
            </span>
            <select
              aria-label="Filter by dropping point"
              value={droppingFilter}
              onChange={(e) => {
                const val = e.target.value;
                setDroppingFilter(val);
                onUpdateSearch({
                  ...searchQuery,
                  droppingPoint: val === 'all' ? '' : val,
                });
              }}
              className="appearance-none bg-transparent pr-5 max-w-[130px] truncate text-xs font-medium text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="all">Drop-off</option>
              {allDroppingPoints.map((pt) => (
                <option key={pt} value={pt}>
                  {pt}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 pointer-events-none -ml-4 shrink-0" />
          </div>

          {/* Departure Time Filter */}
          <div className="relative inline-flex items-center bg-white border border-slate-200 rounded-full px-3 py-1.5 shrink-0">
            <span className="w-6 h-6 rounded-full bg-[#FDF2F2] text-[#B92B27] flex items-center justify-center mr-1.5 shrink-0">
              <Clock className="w-3.5 h-3.5" />
            </span>
            <select
              aria-label="Filter by departure time"
              value={departureWindow}
              onChange={(e) => setDepartureWindow(e.target.value as DepartureWindow)}
              className="appearance-none bg-transparent pr-5 max-w-[130px] truncate text-xs font-medium text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="all">Departure</option>
              <option value="morning">Morning (Before 12 PM)</option>
              <option value="afternoon">Afternoon (12–5 PM)</option>
              <option value="evening">Evening / Night</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 pointer-events-none -ml-4" />
          </div>
        </div>

        {(isCustomBoarding || isCustomDropping) && (
          <div className="max-w-5xl mx-auto px-4 md:px-6 pb-2.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
            {isCustomBoarding && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FDF2F2] border border-rose-200 text-[#B92B27] font-medium">
                Custom Pick-up: {searchQuery.boardingPoint}
              </span>
            )}
            {isCustomDropping && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FDF2F2] border border-rose-200 text-[#B92B27] font-medium">
                Custom Drop-off: {searchQuery.droppingPoint}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Results Count & Cards */}
      <div className="max-w-5xl mx-auto px-4 md:px-6 pt-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-medium text-slate-700">Search Result</h2>
          <span className="text-sm font-medium text-slate-700 tabular-nums">
            {filteredTrips.length} Found
          </span>
        </div>

        {trips.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3">
            <p className="text-sm font-bold text-slate-900">
              No remaining departures for this date
            </p>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              All scheduled coaches for {searchQuery.travelDate} have already departed (East Africa Time). Check tomorrow&apos;s departures to see every available bus.
            </p>
            <button
              type="button"
              onClick={() => {
                const tomorrow = addDaysIso(todayIso, 1);
                onUpdateSearch({ ...searchQuery, travelDate: tomorrow });
                setBoardingFilter('all');
                setDroppingFilter('all');
                setDepartureWindow('all');
              }}
              className="px-5 py-2.5 rounded-full bg-[#B92B27] hover:bg-[#991B1B] text-white text-xs font-semibold cursor-pointer transition-colors"
            >
              Check Tomorrow&apos;s Buses
            </button>
          </div>
        ) : filteredTrips.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-800">
              No coaches match your selected filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setBoardingFilter('all');
                setDroppingFilter('all');
                setDepartureWindow('all');
              }}
              className="px-4 py-2 rounded-lg bg-[#B92B27] text-white text-xs font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredTrips.map((trip) => (
              <article
                key={trip.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-4 pt-3 relative overflow-hidden flex flex-col justify-between"
              >
                {/* Highway Diagonal Ribbon */}
                {trip.isHighway && (
                  <div
                    aria-hidden="true"
                    className="absolute top-3 -left-7 w-28 text-center -rotate-45 bg-[#C4312C] text-white text-[10px] font-bold py-0.5 shadow-xs"
                  >
                    Highway
                  </div>
                )}

                {/* Route Code Pill */}
                <div className="flex justify-center mb-2">
                  <span className="px-3 py-0.5 rounded-full border border-slate-200 bg-slate-50 text-[11px] font-medium text-slate-700">
                    {trip.routeCode}
                  </span>
                </div>

                {/* Departure / Duration / Arrival */}
                <div className="grid grid-cols-3 items-center gap-2 px-4">
                  <div>
                    <div className="text-xs font-medium text-slate-700 uppercase">
                      {trip.from}
                    </div>
                    <div className="text-sm font-extrabold text-slate-900 tabular-nums mt-0.5">
                      {trip.departureTime}
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                    <span className="h-px bg-slate-300 flex-1" />
                    <span className="whitespace-nowrap font-medium">{trip.duration}</span>
                    <span className="h-px bg-slate-300 flex-1" />
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-medium text-slate-700 uppercase">
                      {trip.to}
                    </div>
                    <div className="text-sm font-extrabold text-slate-900 tabular-nums mt-0.5">
                      {trip.arrivalTime}
                    </div>
                  </div>
                </div>

                {/* Operator Logo, Coach Model & Rating */}
                <div className="flex items-center justify-between gap-3 mt-4 px-1">
                  <DreamlineLogo className="h-7 w-auto shrink-0" />

                  <span className="text-xs font-medium text-slate-700 text-center">
                    {trip.coachName}
                  </span>

                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#9EE6BD] text-[#065F46] text-xs font-bold tabular-nums shrink-0">
                    <Star className="w-3 h-3 fill-[#065F46]" />
                    {trip.rating.toFixed(1)}
                  </span>
                </div>

                {/* Fares & View Seats CTA */}
                <div className="border-t border-slate-100 mt-3.5 pt-3 flex items-end justify-between gap-4">
                  <div className="space-y-0.5 text-xs">
                    <div>
                      <span className="text-[#0F766E] font-medium">Vip: </span>
                      <span className="text-[#C4312C] font-bold text-sm tabular-nums">
                        {formatKes(trip.vipFare)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#0F766E] font-medium">Bclass: </span>
                      <span className="text-[#C4312C] font-bold text-sm tabular-nums">
                        {formatKes(trip.businessFare)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#0F766E] font-medium">Normal: </span>
                      <span className="text-[#C4312C] font-bold text-sm tabular-nums">
                        {formatKes(trip.normalFare)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-xs font-bold text-slate-900 tabular-nums">
                      {trip.seatsLeft} left
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectTrip(trip)}
                      className="px-4 py-2 rounded-lg bg-[#B92B27] hover:bg-[#991B1B] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                    >
                      View Seats
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Modify Trip Modal */}
      {modifyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
            onClick={() => setModifyOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modify-trip-title"
            className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-xl p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 id="modify-trip-title" className="text-base font-bold text-slate-900">
                Modify Trip
              </h2>
              <button
                type="button"
                onClick={() => setModifyOpen(false)}
                aria-label="Close modify trip dialog"
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleApplyModify} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">From</label>
                <select
                  value={draftQuery.from}
                  onChange={(e) => setDraftQuery({ ...draftQuery, from: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                >
                  {filterTownSuggestions('').map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">To</label>
                <select
                  value={draftQuery.to}
                  onChange={(e) => setDraftQuery({ ...draftQuery, to: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                >
                  {filterTownSuggestions('').map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Travel Date
                </label>
                <input
                  type="date"
                  min={todayIso}
                  value={draftQuery.travelDate}
                  onChange={(e) =>
                    setDraftQuery({ ...draftQuery, travelDate: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-xl bg-[#B92B27] hover:bg-[#991B1B] text-white font-semibold text-sm cursor-pointer mt-2"
              >
                Update Search
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
