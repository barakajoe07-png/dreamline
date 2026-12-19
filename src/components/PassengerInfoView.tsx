import React, { useState } from 'react';
import { Info, ChevronDown, Armchair, CheckCircle2, Smartphone, CreditCard, X, Printer } from 'lucide-react';
import {
  BookingRecord,
  BusTrip,
  ContactDetail,
  PassengerDetail,
  SeatDefinition,
} from '../types/booking';
import {
  formatDisplayDate,
  formatKes,
  generateBookingRef,
  validatePassengerAndContactForm,
} from '../utils/bookingLogic';

interface PassengerInfoViewProps {
  trip: BusTrip;
  travelDate: string;
  selectedSeats: SeatDefinition[];
  boardingPoint: string;
  droppingPoint: string;
  onBackToResults: () => void;
  onBookingConfirmed: (record: BookingRecord) => void;
  onViewTicket: (bookingRef: string) => void;
}

export function PassengerInfoView({
  trip,
  travelDate,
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

  const [selectedBoardingPoint, setSelectedBoardingPoint] = useState(boardingPoint);
  const [selectedDroppingPoint, setSelectedDroppingPoint] = useState(droppingPoint);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busInfoOpen, setBusInfoOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'M-Pesa' | 'Card'>('M-Pesa');
  const [mpesaCode, setMpesaCode] = useState('');
  const [processingPay, setProcessingPay] = useState(false);
  const [confirmedRecord, setConfirmedRecord] = useState<BookingRecord | null>(null);

  const totalAmount = passengers.reduce((sum, p) => sum + p.price, 0);

  const updatePassenger = (index: number, patch: Partial<PassengerDetail>) => {
    setPassengers((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
    );
  };

  const handleProceedToPay = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validatePassengerAndContactForm(passengers, contact);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setPaymentModalOpen(true);
  };

  const handleConfirmPayment = () => {
    setProcessingPay(true);
    window.setTimeout(() => {
      const record: BookingRecord = {
        bookingRef: generateBookingRef(),
        createdAt: new Date().toISOString(),
        trip,
        travelDate,
        boardingPoint: selectedBoardingPoint,
        droppingPoint: selectedDroppingPoint,
        passengers,
        contact,
        totalAmount,
        paymentMethod,
        status: 'Confirmed',
      };
      setProcessingPay(false);
      setPaymentModalOpen(false);
      setConfirmedRecord(record);
      onBookingConfirmed(record);
    }, 650);
  };

  if (confirmedRecord) {
    return (
      <div className="max-w-xl mx-auto px-4 py-8 pb-24 md:pb-12">
        <div className="bg-white rounded-2xl border border-emerald-200 shadow-sm p-6 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              Booking Confirmed
            </p>
            <h1 className="text-2xl font-extrabold text-slate-900 mt-1">
              Ref: <span className="font-mono-num">{confirmedRecord.bookingRef}</span>
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Your ticket for {trip.from} to {trip.to} on {formatDisplayDate(travelDate)} is ready.
            </p>
          </div>

          <div className="bg-[#FDF4F4] rounded-xl p-4 text-left text-xs space-y-2 border border-rose-100">
            <div className="flex justify-between">
              <span className="text-slate-600">Coach</span>
              <span className="font-semibold text-slate-900">
                {trip.coachName} ({trip.departureTime})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Seats</span>
              <span className="font-semibold text-slate-900">
                {confirmedRecord.passengers.map((p) => p.seatLabel).join(', ')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Boarding</span>
              <span className="font-semibold text-slate-900 text-right">{selectedBoardingPoint}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Drop-off</span>
              <span className="font-semibold text-slate-900 text-right">{selectedDroppingPoint}</span>
            </div>
            <div className="flex justify-between border-t border-rose-200/70 pt-2">
              <span className="font-bold text-slate-800">Paid ({confirmedRecord.paymentMethod})</span>
              <span className="font-extrabold text-[#B92B27] text-sm tabular-nums">
                KES {formatKes(confirmedRecord.totalAmount)}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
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
          <div className="bg-white rounded-xl border border-rose-100/80 p-4 shadow-2xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="checkout-boarding-point"
                  className="block text-xs font-medium text-slate-700 mb-1"
                >
                  Boarding Point
                </label>
                <div className="relative">
                  <select
                    id="checkout-boarding-point"
                    value={selectedBoardingPoint}
                    onChange={(e) => setSelectedBoardingPoint(e.target.value)}
                    className="w-full h-10 pl-3 pr-8 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-900 appearance-none focus:outline-none focus:border-[#B92B27]"
                  >
                    {trip.boardingPoints.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-3 pointer-events-none" />
                </div>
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
                    value={selectedDroppingPoint}
                    onChange={(e) => setSelectedDroppingPoint(e.target.value)}
                    className="w-full h-10 pl-3 pr-8 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-900 appearance-none focus:outline-none focus:border-[#B92B27]"
                  >
                    {trip.droppingPoints.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-3 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={onBackToResults}
              className="text-xs font-semibold text-slate-600 hover:text-[#B92B27] cursor-pointer"
            >
              ← Change Coach / Seat
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#DC968A] hover:bg-[#B92B27] text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
            >
              Proceed to Pay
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
                <span className="font-semibold text-slate-900 text-right">{selectedBoardingPoint}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Drop-off Point</span>
                <span className="font-semibold text-slate-900 text-right">{selectedDroppingPoint}</span>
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

      {/* Payment Modal */}
      {paymentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
            onClick={() => setPaymentModalOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-modal-title"
            className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 id="payment-modal-title" className="text-base font-bold text-slate-900">
                Complete Payment
              </h2>
              <button
                type="button"
                onClick={() => setPaymentModalOpen(false)}
                aria-label="Close payment modal"
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-50 rounded-xl p-3.5 flex items-center justify-between border border-slate-200">
              <div>
                <p className="text-xs text-slate-500">Total Amount Due</p>
                <p className="text-xl font-extrabold text-[#B92B27] tabular-nums">
                  KES {formatKes(totalAmount)}
                </p>
              </div>
              <div className="text-right text-xs text-slate-600">
                <p className="font-semibold text-slate-800">
                  {trip.from} → {trip.to}
                </p>
                <p>Seats: {passengers.map((p) => p.seatLabel).join(', ')}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setPaymentMethod('M-Pesa')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  paymentMethod === 'M-Pesa'
                    ? 'border-[#16A34A] bg-emerald-50/70 ring-1 ring-[#16A34A]'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <Smartphone className="w-5 h-5 text-[#16A34A] mb-1" />
                <div className="text-xs font-bold text-slate-900">M-Pesa Express</div>
                <div className="text-[11px] text-slate-500">Instant STK Push</div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('Card')}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  paymentMethod === 'Card'
                    ? 'border-[#B92B27] bg-[#FDF2F2] ring-1 ring-[#B92B27]'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <CreditCard className="w-5 h-5 text-[#B92B27] mb-1" />
                <div className="text-xs font-bold text-slate-900">Visa / Mastercard</div>
                <div className="text-[11px] text-slate-500">Debit or Credit</div>
              </button>
            </div>

            {paymentMethod === 'M-Pesa' ? (
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-3.5 space-y-2 text-xs">
                <p className="font-semibold text-emerald-900">
                  STK Push will be sent to {contact.countryCode.split(' ')[0]} {contact.phoneNumber}
                </p>
                <p className="text-emerald-800">
                  Paybill: <strong>522522</strong> · Account: <strong>DREAMLINE</strong>
                </p>
                <input
                  type="text"
                  value={mpesaCode}
                  onChange={(e) => setMpesaCode(e.target.value)}
                  placeholder="Optional: M-Pesa PIN / Confirmation Code"
                  className="w-full h-9 px-3 rounded-lg border border-emerald-200 bg-white text-xs focus:outline-none"
                />
              </div>
            ) : (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2.5 text-xs">
                <input
                  type="text"
                  placeholder="Card Number (e.g. 4242 •••• •••• 4242)"
                  className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="MM / YY"
                    className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    className="h-9 px-3 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none"
                  />
                </div>
              </div>
            )}

            <button
              type="button"
              disabled={processingPay}
              onClick={handleConfirmPayment}
              className="w-full h-11 rounded-xl bg-[#B92B27] hover:bg-[#991B1B] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {processingPay
                ? 'Confirming Payment...'
                : `Pay KES ${formatKes(totalAmount)} & Issue Ticket`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
