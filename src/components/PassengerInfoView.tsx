import React, { useState } from 'react';
import {
  Info,
  ChevronDown,
  Armchair,
  CheckCircle2,
  X,
  Printer,
  MessageCircle,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import {
  BookingRecord,
  BusTrip,
  ContactDetail,
  PassengerDetail,
  SeatDefinition,
  TripType,
} from '../types/booking';
import {
  CUSTOM_POINT_VALUE,
  WHATSAPP_BOOKING_NUMBER,
  buildWhatsAppBookingUrl,
  formatDisplayDate,
  formatKes,
  formatWhatsAppRequisition,
  generateBookingRef,
  validatePassengerAndContactForm,
} from '../utils/bookingLogic';

interface PassengerInfoViewProps {
  trip: BusTrip;
  tripType: TripType;
  travelDate: string;
  returnDate?: string;
  selectedSeats: SeatDefinition[];
  boardingPoint: string;
  droppingPoint: string;
  onBackToResults: () => void;
  onBookingConfirmed: (record: BookingRecord) => void;
  onViewTicket: (bookingRef: string) => void;
}

export function PassengerInfoView({
  trip,
  tripType,
  travelDate,
  returnDate,
  selectedSeats,
  boardingPoint,
  droppingPoint,
  onBackToResults,
  onBookingConfirmed,
  onViewTicket,
}: PassengerInfoViewProps) {
  const [passengers, setPassengers] = useState<PassengerDetail[]>(() =>
    selectedSeats.map((s) => ({
      seatLabel: s.label,
      seatClass: s.seatClass,
      price: s.price,
      fullName: '',
      idOrPassport: '',
      nationality: 'Kenyan',
      age: '',
      gender: 'Female',
    }))
  );

  const [contact, setContact] = useState<ContactDetail>({
    email: '',
    countryCode: '+254 Kenya',
    phoneNumber: '',
  });

  const initBoardingIsCustom = Boolean(
    boardingPoint && !trip.boardingPoints.includes(boardingPoint)
  );
  const initDroppingIsCustom = Boolean(
    droppingPoint && !trip.droppingPoints.includes(droppingPoint)
  );

  const [useCustomBoarding, setUseCustomBoarding] = useState(initBoardingIsCustom);
  const [useCustomDropping, setUseCustomDropping] = useState(initDroppingIsCustom);
  const [selectedBoardingPoint, setSelectedBoardingPoint] = useState(boardingPoint);
  const [selectedDroppingPoint, setSelectedDroppingPoint] = useState(droppingPoint);
  const [luggageAllowance, setLuggageAllowance] = useState('No heavy luggage');
  const [medicalNeeds, setMedicalNeeds] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busInfoOpen, setBusInfoOpen] = useState(false);
  const [confirmedRecord, setConfirmedRecord] = useState<BookingRecord | null>(null);
  const [whatsAppMessage, setWhatsAppMessage] = useState('');
  const [whatsAppUrl, setWhatsAppUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const totalAmount = passengers.reduce((sum, p) => sum + p.price, 0);

  const updatePassenger = (index: number, patch: Partial<PassengerDetail>) => {
    setPassengers((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
    );
  };

  const handleProceedToPay = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validatePassengerAndContactForm(passengers, contact);
    const nextErrors: Record<string, string> = { ...result.errors };

    if (useCustomBoarding && !selectedBoardingPoint.trim()) {
      nextErrors.boardingPoint = 'Enter your custom pick-up / boarding point.';
    }
    if (useCustomDropping && !selectedDroppingPoint.trim()) {
      nextErrors.droppingPoint = 'Enter your custom drop-off point.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const bookingRef = generateBookingRef();
    const finalBoarding = selectedBoardingPoint.trim() || 'Not specified';
    const finalDropping = selectedDroppingPoint.trim() || 'Not specified';
    const finalLuggage = luggageAllowance.trim() || 'No heavy luggage';
    const finalMedical = medicalNeeds.trim() || 'None specified';

    const message = formatWhatsAppRequisition({
      bookingRef,
      trip,
      tripType,
      travelDate,
      returnDate,
      boardingPoint: finalBoarding,
      droppingPoint: finalDropping,
      passengers,
      contact,
      totalAmount,
      luggageAllowance: finalLuggage,
      medicalNeeds: finalMedical,
    });

    const url = buildWhatsAppBookingUrl(message, WHATSAPP_BOOKING_NUMBER);

    const record: BookingRecord = {
      bookingRef,
      createdAt: new Date().toISOString(),
      trip,
      tripType,
      travelDate,
      returnDate,
      boardingPoint: finalBoarding,
      droppingPoint: finalDropping,
      luggageAllowance: finalLuggage,
      medicalNeeds: finalMedical,
      passengers,
      contact,
      totalAmount,
      paymentMethod: 'WhatsApp',
      status: 'Confirmed',
    };

    setWhatsAppMessage(message);
    setWhatsAppUrl(url);
    setConfirmedRecord(record);
    onBookingConfirmed(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Open WhatsApp via anchor click within user gesture (avoids window.open)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsAppMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = whatsAppMessage;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  if (confirmedRecord) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 pb-24 md:pb-12">
        <div className="bg-white rounded-2xl border border-emerald-200 shadow-sm p-5 md:p-6 space-y-4">
          <div className="text-center space-y-1.5">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              WhatsApp Requisition Ready
            </p>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Ref: <span className="font-mono-num">{confirmedRecord.bookingRef}</span>
            </h1>
            <p className="text-xs md:text-sm text-slate-600 max-w-md mx-auto">
              Your booking request for {trip.from} to {trip.to} on {formatDisplayDate(travelDate)}{' '}
              has been formatted for WhatsApp (<span className="font-semibold">+{WHATSAPP_BOOKING_NUMBER}</span>).
            </p>
          </div>

          {/* Primary WhatsApp Launch Button */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <a
              id="open-whatsapp-link"
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-12 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Open in WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="sm:w-44 h-12 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>

          {/* Formatted Message Preview */}
          <div className="rounded-xl border border-emerald-200 bg-[#E7F8ED] p-4 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-emerald-800">
              <span>Formatted WhatsApp Requisition Preview</span>
              <span>+{WHATSAPP_BOOKING_NUMBER}</span>
            </div>
            <pre
              id="whatsapp-requisition-preview"
              className="whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-slate-900 bg-white rounded-lg border border-emerald-100 p-3.5 max-h-80 overflow-y-auto"
            >
              {whatsAppMessage}
            </pre>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={() => onViewTicket(confirmedRecord.bookingRef)}
              className="flex-1 h-11 rounded-xl bg-[#B92B27] hover:bg-[#991B1B] text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>View & Print Ticket</span>
            </button>
            <button
              type="button"
              onClick={onBackToResults}
              className="flex-1 h-11 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold cursor-pointer"
            >
              Book Another Trip
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-[75vh] pb-10">
      <div className="max-w-3xl mx-auto px-4 md:px-6 pt-5">
        {/* Title Row */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <h1 className="text-base md:text-lg font-extrabold text-slate-900 tracking-tight uppercase">
            PASSENGERS INFO
          </h1>

          <button
            type="button"
            onClick={() => setBusInfoOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D6786F] hover:bg-[#B92B27] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Info className="w-3.5 h-3.5" />
            <span>View Bus Info</span>
          </button>
        </div>

        {/* Soft Blush Outer Form Card */}
        <form
          onSubmit={handleProceedToPay}
          noValidate
          className="bg-[#FDF4F4] rounded-2xl border border-rose-100 p-4 md:p-6 space-y-4 shadow-xs"
        >
          {passengers.map((p, idx) => (
            <div key={p.seatLabel} className="space-y-2.5">
              {/* Passenger Card Header */}
              <div className="flex items-center justify-between px-1">
                <span className="text-sm font-medium text-slate-800">
                  {idx === 0 ? 'Primary Passenger' : `Passenger ${idx + 1}`}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-slate-700">
                  <Armchair className="w-4 h-4 text-slate-500" />
                  <span>
                    Seat: <strong className="font-bold text-slate-900">{p.seatLabel}</strong>
                  </span>
                </span>
              </div>

              {/* Inner White Passenger Card */}
              <div className="bg-white rounded-xl border border-rose-100/80 p-4 space-y-3 shadow-2xs">
                <div>
                  <label
                    htmlFor={`passenger-${idx}-name`}
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Name
                  </label>
                  <input
                    id={`passenger-${idx}-name`}
                    type="text"
                    value={p.fullName}
                    placeholder="Full Name"
                    onChange={(e) => updatePassenger(idx, { fullName: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#B92B27]"
                  />
                  {errors[`passenger_${idx}_fullName`] && (
                    <p className="text-[11px] text-[#B92B27] mt-1">
                      {errors[`passenger_${idx}_fullName`]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`passenger-${idx}-id`}
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    ID/Passport Number
                  </label>
                  <input
                    id={`passenger-${idx}-id`}
                    type="text"
                    value={p.idOrPassport}
                    placeholder="ID / Passport No"
                    onChange={(e) => updatePassenger(idx, { idOrPassport: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#B92B27]"
                  />
                  {errors[`passenger_${idx}_idOrPassport`] && (
                    <p className="text-[11px] text-[#B92B27] mt-1">
                      {errors[`passenger_${idx}_idOrPassport`]}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`passenger-${idx}-nationality`}
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Nationality
                  </label>
                  <input
                    id={`passenger-${idx}-nationality`}
                    type="text"
                    value={p.nationality}
                    placeholder="Kenyan"
                    onChange={(e) => updatePassenger(idx, { nationality: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#B92B27]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor={`passenger-${idx}-age`}
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Age
                    </label>
                    <input
                      id={`passenger-${idx}-age`}
                      type="number"
                      min={1}
                      max={110}
                      value={p.age}
                      placeholder="Age"
                      onChange={(e) => updatePassenger(idx, { age: e.target.value })}
                      className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#B92B27]"
                    />
                    {errors[`passenger_${idx}_age`] && (
                      <p className="text-[11px] text-[#B92B27] mt-1">
                        {errors[`passenger_${idx}_age`]}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`passenger-${idx}-gender`}
                      className="block text-xs font-medium text-slate-700 mb-1"
                    >
                      Gender
                    </label>
                    <div className="relative">
                      <select
                        id={`passenger-${idx}-gender`}
                        value={p.gender}
                        onChange={(e) =>
                          updatePassenger(idx, {
                            gender: e.target.value as 'Female' | 'Male',
                          })
                        }
                        className="w-full h-10 pl-3 pr-8 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 appearance-none focus:outline-none focus:border-[#B92B27]"
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-3 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Inner White Contact Card */}
          <div className="bg-white rounded-xl border border-rose-100/80 p-4 space-y-3 shadow-2xs">
            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-slate-700 mb-1">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={contact.email}
                placeholder="name@example.com"
                onChange={(e) => setContact({ ...contact, email: e.target.value })}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#B92B27]"
              />
              {errors.email && (
                <p className="text-[11px] text-[#B92B27] mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-xs font-medium text-slate-700 mb-1">
                Phone Number
              </label>
              <div className="flex items-center rounded-lg border border-slate-200 overflow-hidden focus-within:border-[#B92B27]">
                <div className="relative border-r border-slate-200 bg-white shrink-0">
                  <select
                    aria-label="Country dialing code"
                    value={contact.countryCode}
                    onChange={(e) => setContact({ ...contact, countryCode: e.target.value })}
                    className="h-10 pl-3 pr-7 text-xs font-medium text-slate-800 bg-transparent appearance-none focus:outline-none"
                  >
                    <option value="+254 Kenya">+254 Kenya</option>
                    <option value="+256 Uganda">+256 Uganda</option>
                    <option value="+255 Tanzania">+255 Tanzania</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2 top-3 pointer-events-none" />
                </div>
                <input
                  id="contact-phone"
                  type="tel"
                  value={contact.phoneNumber}
                  placeholder="712 345 678"
                  onChange={(e) => setContact({ ...contact, phoneNumber: e.target.value })}
                  className="flex-1 h-10 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              {errors.phoneNumber && (
                <p className="text-[11px] text-[#B92B27] mt-1">{errors.phoneNumber}</p>
              )}
            </div>
          </div>

          {/* Boarding & Drop-off Point Selector Card */}
          <div className="bg-white rounded-xl border border-rose-100/80 p-4 shadow-2xs space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="checkout-boarding-point"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Boarding / Pick-up Point
                </label>
                <div className="relative">
                  <select
                    id="checkout-boarding-point"
                    value={useCustomBoarding ? CUSTOM_POINT_VALUE : selectedBoardingPoint}
                    onChange={(e) => {
                      const val = e.target.value;
                      setErrors((prev) => ({ ...prev, boardingPoint: '' }));
                      if (val === CUSTOM_POINT_VALUE) {
                        setUseCustomBoarding(true);
                        setSelectedBoardingPoint(
                          trip.boardingPoints.includes(selectedBoardingPoint)
                            ? ''
                            : selectedBoardingPoint
                        );
                      } else {
                        setUseCustomBoarding(false);
                        setSelectedBoardingPoint(val);
                      }
                    }}
                    className="w-full h-10 pl-3 pr-8 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-900 appearance-none focus:outline-none focus:border-[#B92B27]"
                  >
                    <option value="">Not specified</option>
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
                    id="checkout-boarding-custom"
                    type="text"
                    value={selectedBoardingPoint}
                    onChange={(e) => {
                      setSelectedBoardingPoint(e.target.value);
                      setErrors((prev) => ({ ...prev, boardingPoint: '' }));
                    }}
                    placeholder={`Enter custom pick-up point in ${trip.from}`}
                    aria-label="Custom boarding point"
                    className="w-full h-10 mt-2 px-3 rounded-lg border border-rose-300 bg-rose-50/40 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#B92B27]"
                  />
                )}
                {errors.boardingPoint && (
                  <p className="text-[11px] text-[#B92B27] mt-1">{errors.boardingPoint}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="checkout-dropoff-point"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Drop-off Point
                </label>
                <div className="relative">
                  <select
                    id="checkout-dropoff-point"
                    value={useCustomDropping ? CUSTOM_POINT_VALUE : selectedDroppingPoint}
                    onChange={(e) => {
                      const val = e.target.value;
                      setErrors((prev) => ({ ...prev, droppingPoint: '' }));
                      if (val === CUSTOM_POINT_VALUE) {
                        setUseCustomDropping(true);
                        setSelectedDroppingPoint(
                          trip.droppingPoints.includes(selectedDroppingPoint)
                            ? ''
                            : selectedDroppingPoint
                        );
                      } else {
                        setUseCustomDropping(false);
                        setSelectedDroppingPoint(val);
                      }
                    }}
                    className="w-full h-10 pl-3 pr-8 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-900 appearance-none focus:outline-none focus:border-[#B92B27]"
                  >
                    <option value="">Not specified</option>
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
                    id="checkout-dropoff-custom"
                    type="text"
                    value={selectedDroppingPoint}
                    onChange={(e) => {
                      setSelectedDroppingPoint(e.target.value);
                      setErrors((prev) => ({ ...prev, droppingPoint: '' }));
                    }}
                    placeholder={`Enter custom drop-off point in ${trip.to}`}
                    aria-label="Custom drop-off point"
                    className="w-full h-10 mt-2 px-3 rounded-lg border border-rose-300 bg-rose-50/40 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#B92B27]"
                  />
                )}
                {errors.droppingPoint && (
                  <p className="text-[11px] text-[#B92B27] mt-1">{errors.droppingPoint}</p>
                )}
              </div>
            </div>
          </div>

          {/* Additional Specifications Card */}
          <div className="bg-white rounded-xl border border-rose-100/80 p-4 shadow-2xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="checkout-luggage"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Luggage Allowance
                </label>
                <div className="relative">
                  <select
                    id="checkout-luggage"
                    value={luggageAllowance}
                    onChange={(e) => setLuggageAllowance(e.target.value)}
                    className="w-full h-10 pl-3 pr-8 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-900 appearance-none focus:outline-none focus:border-[#B92B27]"
                  >
                    <option value="No heavy luggage">No heavy luggage</option>
                    <option value="1 Medium Suitcase (Up to 20kg)">1 Medium Suitcase (Up to 20kg)</option>
                    <option value="2+ Suitcases / Extra Luggage">2+ Suitcases / Extra Luggage</option>
                    <option value="Parcel / Cargo Box">Parcel / Cargo Box</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-3 pointer-events-none" />
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-medical"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Special Medical Needs (Optional)
                </label>
                <input
                  id="checkout-medical"
                  type="text"
                  value={medicalNeeds}
                  onChange={(e) => setMedicalNeeds(e.target.value)}
                  placeholder="None specified"
                  className="w-full h-10 px-3 rounded-lg border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#B92B27]"
                />
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={onBackToResults}
              className="text-xs font-semibold text-slate-600 hover:text-[#B92B27] cursor-pointer text-left"
            >
              ← Change Coach / Seat
            </button>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Proceed to Pay</span>
            </button>
          </div>
        </form>

        {/* Helpline Footer Callout */}
        <div className="text-center py-5 space-y-1">
          <p className="text-sm font-bold text-slate-900">Personal Information</p>
          <p className="text-xs text-slate-700">Do you need help? Call us</p>
          <p className="text-xs font-medium text-slate-900">
            0712003333 || or Email to us : info@dreamline.co.ke
          </p>
        </div>
      </div>

      {/* View Bus Info Modal */}
      {busInfoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
            onClick={() => setBusInfoOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bus-info-title"
            className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-xl p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h2 id="bus-info-title" className="text-base font-bold text-slate-900">
                Trip & Bus Summary
              </h2>
              <button
                type="button"
                onClick={() => setBusInfoOpen(false)}
                aria-label="Close bus info"
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#FDF4F4] rounded-xl p-4 text-xs space-y-2 border border-rose-100">
              <div className="flex justify-between">
                <span className="text-slate-600">Route</span>
                <span className="font-bold text-slate-900">
                  {trip.from} → {trip.to} ({trip.routeCode})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Coach</span>
                <span className="font-semibold text-slate-900">{trip.coachName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Departure</span>
                <span className="font-semibold text-slate-900">
                  {formatDisplayDate(travelDate)} · {trip.departureTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Boarding Point</span>
                <span className="font-semibold text-slate-900 text-right">
                  {selectedBoardingPoint.trim() || 'Not specified'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Drop-off Point</span>
                <span className="font-semibold text-slate-900 text-right">
                  {selectedDroppingPoint.trim() || 'Not specified'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Selected Seats</span>
                <span className="font-bold text-[#B92B27]">
                  {passengers.map((p) => `${p.seatLabel} (${p.seatClass})`).join(', ')}
                </span>
              </div>
              <div className="flex justify-between border-t border-rose-200 pt-2">
                <span className="font-bold text-slate-900">Total Fare</span>
                <span className="font-extrabold text-[#B92B27] text-sm tabular-nums">
                  KES {formatKes(totalAmount)}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
