import React, { useMemo, useState } from 'react';
import { X, Check, ChevronDown } from 'lucide-react';
import { buildSeatsForTrip } from '../data/dreamlineData';
import { BusTrip, SeatDefinition } from '../types/booking';
import { CUSTOM_POINT_VALUE, calculateSeatsTotal, formatKes } from '../utils/bookingLogic';

interface SeatSelectionModalProps {
  trip: BusTrip;
  bookedSeatOverrides?: string[];
  initialBoardingPoint?: string;
  initialDroppingPoint?: string;
  onClose: () => void;
  onConfirmSeats: (payload: {
    seats: SeatDefinition[];
    boardingPoint: string;
    droppingPoint: string;
  }) => void;
}

function SeatButton({
  seat,
  selected,
  onToggle,
}: {
  seat: SeatDefinition;
  selected: boolean;
  onToggle: (seat: SeatDefinition) => void;
}) {
  const baseColor = seat.booked
    ? 'bg-[#C4C8CE] border-[#B0B5BC] text-slate-500 cursor-not-allowed'
    : selected
    ? 'bg-[#B92B27] border-[#7F1D1D] text-white ring-2 ring-[#B92B27]/35 shadow-sm cursor-pointer'
    : seat.seatClass === 'VIP'
    ? 'bg-[#FF8A00] border-[#D97706] text-white hover:brightness-95 cursor-pointer'
    : seat.seatClass === 'Business'
    ? 'bg-[#1D9A2F] border-[#15803D] text-white hover:brightness-95 cursor-pointer'
    : 'bg-[#007BFF] border-[#0265D2] text-white hover:brightness-95 cursor-pointer';

  return (
    <button
      type="button"
      disabled={seat.booked}
      onClick={() => onToggle(seat)}
      aria-label={`Seat ${seat.label} (${seat.seatClass})${
        seat.booked ? ' - Booked' : selected ? ' - Selected' : ` - KES ${seat.price}`
      }`}
      aria-pressed={selected}
      className={`relative w-10 h-10 rounded-lg border-2 flex flex-col items-center justify-center transition-all select-none ${baseColor}`}
    >
      {/* Seat backrest highlight */}
      <span
        className={`w-7 h-5 rounded-sm bg-white flex items-center justify-center text-[11px] font-bold leading-none tabular-nums ${
          seat.booked
            ? 'text-slate-400 bg-white/80'
            : selected
            ? 'text-[#B92B27]'
            : 'text-slate-900'
        }`}
      >
        {selected ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : seat.label}
      </span>
      <span className="text-[8px] font-bold leading-none mt-0.5 opacity-90">
        {selected ? seat.label : ''}
      </span>
    </button>
  );
}

export function SeatSelectionModal({
  trip,
  bookedSeatOverrides = [],
  initialBoardingPoint,
  initialDroppingPoint,
  onClose,
  onConfirmSeats,
}: SeatSelectionModalProps) {
  const seats = useMemo(
    () => buildSeatsForTrip(trip, bookedSeatOverrides),
    [trip, bookedSeatOverrides]
  );

  const [selectedLabels, setSelectedLabels] = useState<string[]>([]);
  const initBoardingIsCustom = Boolean(
    initialBoardingPoint &&
      initialBoardingPoint.trim() &&
      !trip.boardingPoints.includes(initialBoardingPoint)
  );
  const initDroppingIsCustom = Boolean(
    initialDroppingPoint &&
      initialDroppingPoint.trim() &&
      !trip.droppingPoints.includes(initialDroppingPoint)
  );

  const [useCustomBoarding, setUseCustomBoarding] = useState(initBoardingIsCustom);
  const [useCustomDropping, setUseCustomDropping] = useState(initDroppingIsCustom);
  const [boardingPoint, setBoardingPoint] = useState<string>(initialBoardingPoint || '');
  const [droppingPoint, setDroppingPoint] = useState<string>(initialDroppingPoint || '');
  const [validationError, setValidationError] = useState<string | null>(null);

  const selectedSeats = useMemo(
    () => seats.filter((s) => selectedLabels.includes(s.label)),
    [seats, selectedLabels]
  );

  const totalFare = calculateSeatsTotal(selectedSeats);

  const toggleSeat = (seat: SeatDefinition) => {
    if (seat.booked) return;
    setValidationError(null);
    setSelectedLabels((prev) =>
      prev.includes(seat.label)
        ? prev.filter((l) => l !== seat.label)
        : prev.length >= 6
        ? prev
        : [...prev, seat.label]
    );
  };

  const rows = useMemo(() => {
    const grouped: Record<number, Partial<Record<'L1' | 'L2' | 'R1' | 'R2', SeatDefinition>>> = {};
    seats.forEach((s) => {
      if (!grouped[s.row]) grouped[s.row] = {};
      grouped[s.row][s.col] = s;
    });
    return Object.entries(grouped)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([rowNum, cols]) => ({ rowNum: Number(rowNum), cols }));
  }, [seats]);

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      setValidationError('Please select at least 1 available seat.');
      return;
    }
    if (!boardingPoint.trim()) {
      setValidationError(
        useCustomBoarding
          ? 'Please enter your custom pick-up / boarding point.'
          : 'Please select a boarding point.'
      );
      return;
    }
    if (!droppingPoint.trim()) {
      setValidationError(
        useCustomDropping
          ? 'Please enter your custom drop-off point.'
          : 'Please select a drop-off point.'
      );
      return;
    }
    onConfirmSeats({
      seats: selectedSeats,
      boardingPoint: boardingPoint.trim(),
      droppingPoint: droppingPoint.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="seat-selection-title"
        className="relative z-10 w-full sm:max-w-lg bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl max-h-[92vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
          <div>
            <h2 id="seat-selection-title" className="text-base font-bold text-slate-900">
              Seat Selection
            </h2>
            <p className="text-[11px] text-slate-500">
              {trip.coachName} · {trip.departureTime}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close seat selection"
            className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-5 py-4 space-y-4">
          {/* Legend */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-700">
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-[#FF8A00] inline-block" />
              <span>VIP</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-[#007BFF] inline-block" />
              <span>Normal</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-[#1D9A2F] inline-block" />
              <span>Business</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-4 h-4 rounded bg-[#94A3B8] inline-block" />
              <span>Booked</span>
            </div>
          </div>

          {/* Bus Floor Layout */}
          <div className="mx-auto max-w-[280px] py-2">
            {/* Front Row: Door + Steering Wheel */}
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="w-10 h-16 border border-dashed border-slate-300 rounded flex items-center justify-center">
                <span className="text-[11px] text-slate-500 font-medium rotate-90 tracking-wide">
                  Door
                </span>
              </div>

              <div className="pr-5" aria-hidden="true">
                {/* Steering Wheel Icon */}
                <svg viewBox="0 0 48 48" className="w-11 h-11 text-slate-800" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <circle cx="24" cy="24" r="18" />
                  <circle cx="24" cy="24" r="4.5" />
                  <path d="M7 21 C14 19, 34 19, 41 21" />
                  <path d="M24 28.5 V42" />
                  <path d="M19.5 25 L8 31" />
                  <path d="M28.5 25 L40 31" />
                </svg>
              </div>
            </div>

            {/* Seat Grid Rows */}
            <div className="space-y-2">
              {rows.map(({ rowNum, cols }) => (
                <div
                  key={rowNum}
                  className={`grid grid-cols-5 items-center gap-1.5 ${
                    rowNum === 1 ? 'pb-2' : ''
                  }`}
                >
                  <div className="flex justify-center">
                    {cols.L1 ? (
                      <SeatButton
                        seat={cols.L1}
                        selected={selectedLabels.includes(cols.L1.label)}
                        onToggle={toggleSeat}
                      />
                    ) : (
                      <div className="w-10 h-10" />
                    )}
                  </div>
                  <div className="flex justify-center">
                    {cols.L2 ? (
                      <SeatButton
                        seat={cols.L2}
                        selected={selectedLabels.includes(cols.L2.label)}
                        onToggle={toggleSeat}
                      />
                    ) : (
                      <div className="w-10 h-10" />
                    )}
                  </div>

                  {/* Center Aisle */}
                  <div className="w-4" />

                  <div className="flex justify-center">
                    {cols.R1 ? (
                      <SeatButton
                        seat={cols.R1}
                        selected={selectedLabels.includes(cols.R1.label)}
                        onToggle={toggleSeat}
                      />
                    ) : (
                      <div className="w-10 h-10" />
                    )}
                  </div>
                  <div className="flex justify-center">
                    {cols.R2 ? (
                      <SeatButton
                        seat={cols.R2}
                        selected={selectedLabels.includes(cols.R2.label)}
                        onToggle={toggleSeat}
                      />
                    ) : (
                      <div className="w-10 h-10" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Seats Summary */}
          <div className="border-t border-slate-100 pt-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Selected Seats</h3>
              {selectedSeats.length > 0 && (
                <span className="text-sm font-bold text-[#B92B27] tabular-nums">
                  KES {formatKes(totalFare)}
                </span>
              )}
            </div>

            {selectedSeats.length === 0 ? (
              <p className="text-xs text-slate-500 mt-1">No seats selected</p>
            ) : (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {selectedSeats.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => toggleSeat(s)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#FDF2F2] border border-rose-200 text-xs font-semibold text-[#B92B27] cursor-pointer"
                  >
                    <span>
                      Seat {s.label} ({s.seatClass}) · {formatKes(s.price)}
                    </span>
                    <X className="w-3 h-3" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Boarding & Dropping Point Selects */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label
                htmlFor="boarding-point-select"
                className="block text-xs font-semibold text-slate-800 mb-1"
              >
                Boarding / Pick-up Point
              </label>
              <div className="relative">
                <select
                  id="boarding-point-select"
                  value={useCustomBoarding ? CUSTOM_POINT_VALUE : boardingPoint}
                  onChange={(e) => {
                    const val = e.target.value;
                    setValidationError(null);
                    if (val === CUSTOM_POINT_VALUE) {
                      setUseCustomBoarding(true);
                      setBoardingPoint(
                        trip.boardingPoints.includes(boardingPoint) ? '' : boardingPoint
                      );
                    } else {
                      setUseCustomBoarding(false);
                      setBoardingPoint(val);
                    }
                  }}
                  className="w-full h-10 pl-3 pr-8 rounded-lg border border-slate-300 bg-white text-xs text-slate-700 appearance-none focus:outline-none focus:border-[#B92B27]"
                >
                  <option value="">Select a boarding point</option>
                  {trip.boardingPoints.map((pt) => (
                    <option key={pt} value={pt}>
                      {pt}
                    </option>
                  ))}
                  <option value={CUSTOM_POINT_VALUE}>+ Custom pick-up point...</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-3 pointer-events-none" />
              </div>
              {useCustomBoarding && (
                <input
                  id="boarding-point-custom-input"
                  type="text"
                  value={boardingPoint}
                  onChange={(e) => {
                    setBoardingPoint(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder={`e.g. Shell Station, ${trip.from}`}
                  aria-label="Custom pick-up point"
                  className="w-full h-9 mt-2 px-3 rounded-lg border border-rose-300 bg-rose-50/40 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#B92B27]"
                />
              )}
            </div>

            <div>
              <label
                htmlFor="dropping-point-select"
                className="block text-xs font-semibold text-slate-800 mb-1"
              >
                Drop-off Point
              </label>
              <div className="relative">
                <select
                  id="dropping-point-select"
                  value={useCustomDropping ? CUSTOM_POINT_VALUE : droppingPoint}
                  onChange={(e) => {
                    const val = e.target.value;
                    setValidationError(null);
                    if (val === CUSTOM_POINT_VALUE) {
                      setUseCustomDropping(true);
                      setDroppingPoint(
                        trip.droppingPoints.includes(droppingPoint) ? '' : droppingPoint
                      );
                    } else {
                      setUseCustomDropping(false);
                      setDroppingPoint(val);
                    }
                  }}
                  className="w-full h-10 pl-3 pr-8 rounded-lg border border-slate-300 bg-white text-xs text-slate-700 appearance-none focus:outline-none focus:border-[#B92B27]"
                >
                  <option value="">Select a drop-off point</option>
                  {trip.droppingPoints.map((pt) => (
                    <option key={pt} value={pt}>
                      {pt}
                    </option>
                  ))}
                  <option value={CUSTOM_POINT_VALUE}>+ Custom drop-off point...</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-3 pointer-events-none" />
              </div>
              {useCustomDropping && (
                <input
                  id="dropping-point-custom-input"
                  type="text"
                  value={droppingPoint}
                  onChange={(e) => {
                    setDroppingPoint(e.target.value);
                    setValidationError(null);
                  }}
                  placeholder={`e.g. Gate / Stage near ${trip.to}`}
                  aria-label="Custom drop-off point"
                  className="w-full h-9 mt-2 px-3 rounded-lg border border-rose-300 bg-rose-50/40 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#B92B27]"
                />
              )}
            </div>
          </div>

          {validationError && (
            <p role="alert" className="text-xs font-semibold text-[#B92B27]">
              {validationError}
            </p>
          )}
        </div>

        {/* Sticky Modal Footer */}
        <div className="px-5 py-3.5 border-t border-slate-100 bg-white flex items-center justify-between gap-3">
          <div className="text-xs text-slate-600">
            <span>{selectedSeats.length} seat(s)</span>
            <div className="text-sm font-extrabold text-slate-900 tabular-nums">
              KES {formatKes(totalFare)}
            </div>
          </div>
          <button
            type="button"
            onClick={handleContinue}
            className="px-6 py-2.5 rounded-xl bg-[#B92B27] hover:bg-[#991B1B] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            Continue to Passenger Info
          </button>
        </div>
      </div>
    </div>
  );
}
