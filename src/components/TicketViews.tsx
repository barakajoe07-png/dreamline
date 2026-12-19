import React, { useMemo, useState } from 'react';
import {
  Search,
  Printer,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  ChevronUp,
  Send,
  X,
  User,
  LogOut,
  Ticket,
  Clock,
} from 'lucide-react';
import { BookingRecord, UserProfile } from '../types/booking';
import { formatDisplayDate, formatKes } from '../utils/bookingLogic';
import { DreamlineLogo, TravlerLogo } from './BrandLogos';

function TicketQrSvg({ code }: { code: string }) {
  // Deterministic visual QR matrix derived from bookingRef
  const cells = useMemo(() => {
    const arr: boolean[] = [];
    let hash = 7;
    for (let i = 0; i < code.length; i++) {
      hash = (hash * 31 + code.charCodeAt(i)) % 997;
    }
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const isCorner =
          (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
        if (isCorner) {
          arr.push(true);
        } else {
          arr.push(((r * 13 + c * 7 + hash) % 3) !== 0);
        }
      }
    }
    return arr;
  }, [code]);

  return (
    <svg viewBox="0 0 90 90" className="w-20 h-20 border border-slate-200 p-1 bg-white rounded-lg" aria-label={`QR code for ${code}`}>
      {cells.map((on, idx) => {
        const r = Math.floor(idx / 9);
        const c = idx % 9;
        return on ? (
          <rect key={idx} x={c * 10 + 1} y={r * 10 + 1} width="8" height="8" fill="#111827" rx="1" />
        ) : null;
      })}
    </svg>
  );
}

export function PrintTicketView({
  bookings,
  initialSelectedRef,
}: {
  bookings: BookingRecord[];
  initialSelectedRef?: string | null;
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRef, setSelectedRef] = useState<string>(
    initialSelectedRef || bookings[0]?.bookingRef || ''
  );

  const filteredBookings = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return bookings;
    return bookings.filter(
      (b) =>
        b.bookingRef.toLowerCase().includes(q) ||
        b.contact.phoneNumber.toLowerCase().includes(q) ||
        b.passengers.some((p) => p.fullName.toLowerCase().includes(q))
    );
  }, [bookings, searchTerm]);

  const activeTicket =
    bookings.find((b) => b.bookingRef === selectedRef) || filteredBookings[0] || null;

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 pb-24 md:pb-12 space-y-6">
      <div className="no-print flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">Print E-Ticket</h1>
          <p className="text-xs text-slate-600 mt-0.5">
            Look up your booking reference or phone number to view and print your boarding pass.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Ref (e.g. DL-482910) or Phone"
            aria-label="Search ticket by reference or phone"
            className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-[#B92B27]"
          />
        </div>
      </div>

      {/* Saved Tickets Selector */}
      {filteredBookings.length > 0 && (
        <div className="no-print flex gap-2.5 overflow-x-auto pb-1">
          {filteredBookings.map((b) => {
            const isSelected = activeTicket?.bookingRef === b.bookingRef;
            return (
              <button
                key={b.bookingRef}
                type="button"
                onClick={() => setSelectedRef(b.bookingRef)}
                className={`px-3.5 py-2 rounded-xl border text-left shrink-0 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#FDF2F2] border-[#B92B27] text-[#B92B27]'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="text-xs font-bold font-mono-num">{b.bookingRef}</div>
                <div className="text-[11px] opacity-85">
                  {b.trip.from} → {b.trip.to}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {!activeTicket ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-600">
          No ticket found matching "{searchTerm}". Try <span className="font-mono-num font-bold">DL-482910</span>.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Ticket Header */}
          <div className="bg-[#B92B27] text-white px-5 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-lg px-2 py-1">
                <DreamlineLogo className="h-7 w-auto" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/80">
                  Official Boarding Pass
                </p>
                <p className="text-base font-extrabold font-mono-num">
                  {activeTicket.bookingRef}
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-block px-2.5 py-0.5 rounded bg-emerald-500 text-white text-[11px] font-bold">
                {activeTicket.status}
              </span>
              <p className="text-xs text-white/90 mt-1 tabular-nums">
                {formatDisplayDate(activeTicket.travelDate)}
              </p>
            </div>
          </div>

          {/* Route & Schedule */}
          <div className="p-5 space-y-5">
            <div className="grid grid-cols-3 items-center gap-2 bg-[#FDF4F4] rounded-xl p-4 border border-rose-100">
              <div>
                <p className="text-[11px] font-semibold uppercase text-slate-500">Origin</p>
                <p className="text-base font-extrabold text-slate-900">
                  {activeTicket.trip.from}
                </p>
                <p className="text-xs font-bold text-[#B92B27] tabular-nums">
                  {activeTicket.trip.departureTime}
                </p>
              </div>
              <div className="text-center">
                <p className="text-[11px] font-medium text-slate-500">
                  {activeTicket.trip.duration}
                </p>
                <div className="h-px bg-rose-300 my-1.5" />
                <p className="text-[11px] font-bold text-slate-700">
                  {activeTicket.trip.coachName}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-semibold uppercase text-slate-500">Destination</p>
                <p className="text-base font-extrabold text-slate-900">
                  {activeTicket.trip.to}
                </p>
                <p className="text-xs font-bold text-[#B92B27] tabular-nums">
                  {activeTicket.trip.arrivalTime}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <p className="text-slate-500 font-medium">Boarding Point</p>
                <p className="font-semibold text-slate-900">{activeTicket.boardingPoint}</p>
              </div>
              <div className="space-y-1.5">
                <p className="text-slate-500 font-medium">Dropping Point</p>
                <p className="font-semibold text-slate-900">{activeTicket.droppingPoint}</p>
              </div>
            </div>

            {/* Passengers Table */}
            <div className="border-t border-slate-100 pt-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                Passenger Manifest
              </h2>
              <div className="space-y-2">
                {activeTicket.passengers.map((p) => (
                  <div
                    key={p.seatLabel}
                    className="flex items-center justify-between bg-slate-50 rounded-lg px-3.5 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{p.fullName}</p>
                      <p className="text-slate-500">
                        ID: {p.idOrPassport} · {p.nationality} · {p.gender}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block font-bold text-[#B92B27]">
                        Seat {p.seatLabel} ({p.seatClass})
                      </span>
                      <p className="text-slate-700 font-semibold tabular-nums">
                        KES {formatKes(p.price)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer with QR & Print */}
            <div className="border-t border-dashed border-slate-200 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <TicketQrSvg code={activeTicket.bookingRef} />
                <div className="text-xs space-y-1">
                  <p className="font-bold text-slate-900">
                    Total Paid: KES {formatKes(activeTicket.totalAmount)} (
                    {activeTicket.paymentMethod})
                  </p>
                  <p className="text-slate-600">
                    Report at boarding terminal 30 minutes before departure.
                  </p>
                  <div className="pt-0.5">
                    <TravlerLogo className="h-5 w-auto" />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="no-print w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#B92B27] hover:bg-[#991B1B] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print Ticket</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const FAQS = [
  {
    q: 'How early should I arrive at the Dreamline boarding terminal?',
    a: 'Passengers are advised to report at their selected boarding point at least 30 minutes before scheduled departure with a valid National ID or Passport.',
  },
  {
    q: 'How do I pay for my ticket using M-Pesa?',
    a: 'After selecting your seat and entering passenger details, choose M-Pesa Express on the checkout screen to receive an instant STK push on your Safaricom line.',
  },
  {
    q: 'Can I change my travel date or print my ticket later?',
    a: 'Yes! Open the Print Ticket tab anytime with your Booking Reference (e.g. DL-482910) or phone number, or call our 24/7 desk at 0712003333 for rescheduling.',
  },
  {
    q: 'What luggage allowance is included?',
    a: 'Each passenger is entitled to 1 checked bag (up to 20kg) in the underfloor luggage bay plus 1 carry-on cabin bag.',
  },
];

export function HelpView({ onOpenChat }: { onOpenChat: () => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 pb-24 md:pb-12 space-y-6">
      <div>
        <h1 className="text-xl font-extrabold text-slate-900">Help & Booking Support</h1>
        <p className="text-xs text-slate-600 mt-0.5">
          Reach our customer care team 24/7 or browse terminal locations and FAQs.
        </p>
      </div>

      {/* Contact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <a
          href="tel:0712003333"
          className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3 hover:border-[#B92B27] transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-[#FDF2F2] text-[#B92B27] flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">24/7 Helpline</p>
            <p className="text-sm font-bold text-slate-900 tabular-nums">0712 003 333</p>
          </div>
        </a>

        <a
          href="mailto:info@dreamline.co.ke"
          className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-3 hover:border-[#B92B27] transition-colors"
        >
          <div className="w-10 h-10 rounded-xl bg-[#FDF2F2] text-[#B92B27] flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-slate-500">Email Support</p>
            <p className="text-sm font-bold text-slate-900 truncate">info@dreamline.co.ke</p>
          </div>
        </a>

        <button
          type="button"
          onClick={onOpenChat}
          className="bg-[#B92B27] hover:bg-[#991B1B] text-white rounded-2xl p-4 flex items-center justify-between text-left transition-colors cursor-pointer"
        >
          <div>
            <p className="text-xs text-white/80">Instant Help</p>
            <p className="text-sm font-bold">Start Live Chat</p>
          </div>
          <Send className="w-5 h-5" />
        </button>
      </div>

      {/* Major Booking Offices */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
        <h2 className="text-base font-bold text-slate-900">Main Booking Terminals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {[
            { city: 'Nairobi', loc: 'River Road Booking Office & Belle Vue Stage' },
            { city: 'Mombasa', loc: 'Mwembe Tayari Terminal, Jomo Kenyatta Ave' },
            { city: 'Kisumu', loc: 'Kondele Stage & Main Bus Park Office' },
            { city: 'Eldoret', loc: 'Uganda Road Dreamline Terminal' },
            { city: 'Malindi', loc: 'Alaska Terminal, Lamu Road' },
            { city: 'Kisii', loc: 'Daraja Mbili Main Terminal' },
          ].map((office) => (
            <div
              key={office.city}
              className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FDF4F4] border border-rose-100"
            >
              <MapPin className="w-4 h-4 text-[#B92B27] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">{office.city}</p>
                <p className="text-slate-600 mt-0.5">{office.loc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2.5">
        <h2 className="text-base font-bold text-slate-900 mb-2">Frequently Asked Questions</h2>
        {FAQS.map((item, idx) => {
          const open = openIndex === idx;
          return (
            <div key={item.q} className="border border-slate-100 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : idx)}
                className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                <span>{item.q}</span>
                {open ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
              </button>
              {open && (
                <div className="px-4 pb-3 text-xs text-slate-600 leading-relaxed bg-slate-50/60">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}

export function AccountView({
  profile,
  bookings,
  onSaveProfile,
  onOpenTicket,
  onQuickBook,
}: {
  profile: UserProfile;
  bookings: BookingRecord[];
  onSaveProfile: (next: UserProfile) => void;
  onOpenTicket: (ref: string) => void;
  onQuickBook: () => void;
}) {
  const [name, setName] = useState(profile.signedIn ? profile.name : '');
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [idNumber, setIdNumber] = useState(profile.idNumber);
  const [formMsg, setFormMsg] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setFormMsg('Please enter your name and phone number.');
      return;
    }
    onSaveProfile({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      idNumber: idNumber.trim(),
      signedIn: true,
    });
    setFormMsg(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 pb-24 md:pb-12 space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5">
        {!profile.signedIn ? (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#FDF2F2] text-[#B92B27] flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold text-slate-900">Travler Account Sign In</h1>
                <p className="text-xs text-slate-600">
                  Save your passenger details for faster Dreamline bookings.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="h-10 px-3 rounded-lg border border-slate-200 text-sm"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone (+254 712 345 678)"
                className="h-10 px-3 rounded-lg border border-slate-200 text-sm"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email (optional)"
                className="h-10 px-3 rounded-lg border border-slate-200 text-sm"
              />
              <input
                type="text"
                value={idNumber}
                onChange={(e) => setIdNumber(e.target.value)}
                placeholder="ID / Passport No (optional)"
                className="h-10 px-3 rounded-lg border border-slate-200 text-sm"
              />
            </div>

            {formMsg && <p className="text-xs text-[#B92B27] font-medium">{formMsg}</p>}

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#B92B27] hover:bg-[#991B1B] text-white text-sm font-semibold cursor-pointer"
            >
              Sign In / Save Profile
            </button>
          </form>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#B92B27] text-white flex items-center justify-center font-extrabold text-lg">
                {profile.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-lg font-extrabold text-slate-900">{profile.name}</h1>
                <p className="text-xs text-slate-600">
                  {profile.phone} {profile.email ? `· ${profile.email}` : ''}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onSaveProfile({ ...profile, signedIn: false })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer self-start sm:self-auto"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        )}
      </div>

      {/* My Bookings */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">Recent Trips & Tickets</h2>
          <button
            type="button"
            onClick={onQuickBook}
            className="text-xs font-semibold text-[#B92B27] hover:underline cursor-pointer"
          >
            + Book New Ticket
          </button>
        </div>

        <div className="space-y-3">
          {bookings.map((b) => (
            <div
              key={b.bookingRef}
              className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs">
                  <Ticket className="w-4 h-4 text-[#B92B27]" />
                  <span className="font-mono-num font-bold text-slate-900">{b.bookingRef}</span>
                  <span className="text-slate-400">·</span>
                  <span className="text-emerald-700 font-semibold">{b.status}</span>
                </div>
                <p className="text-sm font-bold text-slate-900">
                  {b.trip.from} → {b.trip.to}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <Clock className="w-3.5 h-3.5" />
                  <span>
                    {formatDisplayDate(b.travelDate)} · {b.trip.departureTime}
                  </span>
                  <span>·</span>
                  <span>Seats: {b.passengers.map((p) => p.seatLabel).join(', ')}</span>
                </div>
              </div>

              <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2">
                <span className="text-sm font-extrabold text-[#B92B27] tabular-nums">
                  KES {formatKes(b.totalAmount)}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenTicket(b.bookingRef)}
                  className="px-4 py-1.5 rounded-lg bg-[#FDF2F2] hover:bg-[#B92B27] text-[#B92B27] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Print Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function SupportChatModal({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Array<{ from: 'bot' | 'user'; text: string }>>([
    {
      from: 'bot',
      text: 'Jambo! Welcome to Dreamline Express Support. Ask about routes, fares, M-Pesa tickets, or call 0712003333.',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = input.trim();
    if (!msg) return;
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: msg },
      {
        from: 'bot',
        text: `Thanks for reaching out about "${msg}". Our booking desk (0712003333 / info@dreamline.co.ke) is available 24/7 to assist with seat changes and M-Pesa confirmations.`,
      },
    ]);
    setInput('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end sm:p-6 no-print">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Dreamline Customer Support Chat"
        className="relative z-10 w-full sm:w-96 bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
      >
        <div className="bg-[#B92B27] text-white px-4 py-3 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold">Dreamline Support</p>
            <p className="text-[11px] text-white/85">Typically replies immediately</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close support chat"
            className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                m.from === 'user'
                  ? 'ml-auto bg-[#B92B27] text-white'
                  : 'bg-white text-slate-800 border border-slate-200'
              }`}
            >
              {m.text}
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-100 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question..."
            className="flex-1 h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#B92B27]"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="w-9 h-9 rounded-lg bg-[#B92B27] text-white flex items-center justify-center cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

export function InfoModal({
  topic,
  onClose,
}: {
  topic: 'about' | 'terms' | 'privacy' | 'contact';
  onClose: () => void;
}) {
  const content: Record<typeof topic, { title: string; body: string[] }> = {
    about: {
      title: 'About Dreamline Express',
      body: [
        'Dreamline Express is Kenya’s premier long-distance coach operator connecting Nairobi, Mombasa, the Coast, Rift Valley, Nyanza, Western Kenya, and Kampala.',
        'Powered by Travler and Voltic ticketing technology, our fleet features GPS-tracked coaches, VIP sleeper & executive recliners, onboard Wi-Fi, and power outlets.',
      ],
    },
    terms: {
      title: 'Terms & Conditions',
      body: [
        '1. Boarding closes 15 minutes prior to departure. Please arrive at your chosen terminal 30 minutes before departure.',
        '2. Tickets are valid only for the coach, date, and seat number indicated on your boarding pass.',
        '3. Rescheduling requests must be made at least 4 hours prior to departure via 0712003333.',
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      body: [
        'Dreamline Express & Travler collect passenger names, national ID/passport numbers, and contact phone/email strictly for statutory travel manifest compliance and ticket delivery.',
        'We never sell passenger data to third parties. All payment transactions are encrypted.',
      ],
    },
    contact: {
      title: 'Get In Touch',
      body: [
        '24/7 Booking & Customer Care: 0712 003 333',
        'Email: info@dreamline.co.ke',
        'Head Terminal: River Road, Nairobi & Mwembe Tayari, Mombasa.',
      ],
    },
  };

  const active = content[topic];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="info-modal-title"
        className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-xl p-5 space-y-3"
      >
        <div className="flex items-center justify-between">
          <h2 id="info-modal-title" className="text-base font-bold text-slate-900">
            {active.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
          {active.body.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
