import {
  NAIROBI_MOMBASA_TRIPS,
  TOP_ROUTES_TOWNS,
  getPointsForTown,
  routesData,
  uniqueDestinations,
  uniqueOrigins,
} from '../data/dreamlineData';
import {
  BookingRecord,
  BusTrip,
  ContactDetail,
  DepartureWindow,
  PassengerDetail,
  SeatDefinition,
  UserProfile,
} from '../types/booking';

const BOOKINGS_STORAGE_KEY = 'dreamline_bookings_v1';
const PROFILE_STORAGE_KEY = 'dreamline_profile_v1';

const ALL_KNOWN_TOWNS = Array.from(
  new Set([...TOP_ROUTES_TOWNS, ...uniqueOrigins, ...uniqueDestinations])
).sort();

function townCode(town: string): string {
  const map: Record<string, string> = {
    Nairobi: 'NBO',
    Mombasa: 'MSA',
    Nakuru: 'NKR',
    Kisumu: 'KSM',
    Eldoret: 'ELD',
    Kitale: 'KTL',
    Malaba: 'MLB',
    Kisii: 'KISII',
    Homabay: 'H/BAY',
    'Homa Bay': 'H/BAY',
    Malindi: 'MLD',
    Lamu: 'LAMU',
    Kakamega: 'KKM',
    Bungoma: 'BGM',
    Busia: 'BSA',
    Kericho: 'KRC',
    Narok: 'NRK',
    Meru: 'MRU',
    Kitui: 'KTI',
    Kilifi: 'KLF',
    Kampala: 'KLA',
    Voi: 'VOI',
    'Mtito Andei': 'MTI',
    Kaloleni: 'KLN',
    Gede: 'GED',
    Timboni: 'TMB',
    Thika: 'THK',
    Mtwapa: 'MTW',
  };
  if (map[town]) return map[town];
  return town.slice(0, 3).toUpperCase();
}

function parseFareRange(fareStr: string): { min: number; mid: number; max: number } {
  const nums = fareStr
    .split('-')
    .map((part) => Number(part.replace(/\D/g, '')))
    .filter((n) => !Number.isNaN(n) && n > 0);
  if (nums.length === 0) {
    return { min: 1500, mid: 1800, max: 2100 };
  }
  const min = nums[0];
  const max = nums.length > 1 ? nums[1] : min + 200;
  const mid = Math.round((min + max) / 2 / 50) * 50;
  return { min, mid, max };
}

export function searchTrips(from: string, to: string): BusTrip[] {
  const cleanFrom = (from || 'Nairobi').trim();
  const cleanTo = (to || 'Mombasa').trim();

  if (
    cleanFrom.toLowerCase() === 'nairobi' &&
    cleanTo.toLowerCase() === 'mombasa'
  ) {
    return NAIROBI_MOMBASA_TRIPS;
  }

  // Match exact route or reverse route in routesData
  const matchedRoute =
    routesData.find(
      (r) =>
        r.origin.toLowerCase() === cleanFrom.toLowerCase() &&
        r.destination.toLowerCase() === cleanTo.toLowerCase()
    ) ??
    routesData.find(
      (r) =>
        r.destination.toLowerCase() === cleanFrom.toLowerCase() &&
        r.origin.toLowerCase() === cleanTo.toLowerCase()
    );

  const fromShort = townCode(cleanFrom);
  const toShort = townCode(cleanTo);
  const baseDistanceSeed = (cleanFrom.length * 17 + cleanTo.length * 23) % 5;

  const fares = matchedRoute
    ? parseFareRange(matchedRoute.fare)
    : {
        min: 1100 + baseDistanceSeed * 200,
        mid: 1350 + baseDistanceSeed * 200,
        max: 1600 + baseDistanceSeed * 200,
      };

  const durationLabel = matchedRoute ? matchedRoute.duration : '7h 45m';

  const templates: Array<{
    suffix: string;
    dep: string;
    period: 'morning' | 'afternoon' | 'evening';
    arr: string;
    coach: string;
    rating: number;
    seatsLeft: number;
    booked: string[];
  }> = [
    {
      suffix: '0730',
      dep: '07:30 AM',
      period: 'morning',
      arr: '03:15 PM',
      coach: 'EXECUTIVE MD',
      rating: 4.5,
      seatsLeft: 14,
      booked: ['V2', 'V3', 'V5', '1', '2', '5', '6', '9', '10', '13', '14', '17', '21', '22', '25', '29'],
    },
    {
      suffix: '1015',
      dep: '10:15 AM',
      period: 'morning',
      arr: '06:20 PM',
      coach: 'Futura 43',
      rating: 4.3,
      seatsLeft: 11,
      booked: ['V2', 'V4', 'V6', '1', '3', '5', '7', '9', '11', '13', '15', '19', '21', '25', '29', '33'],
    },
    {
      suffix: '1400',
      dep: '02:00 PM',
      period: 'afternoon',
      arr: '10:10 PM',
      coach: 'Futura',
      rating: 4.1,
      seatsLeft: 16,
      booked: ['V3', 'V5', '2', '6', '8', '10', '12', '14', '16', '20', '22', '26', '30'],
    },
    {
      suffix: '2045',
      dep: '08:45 PM',
      period: 'evening',
      arr: '05:15 AM',
      coach: 'EXECUTIVE MD',
      rating: 4.4,
      seatsLeft: 9,
      booked: [
        'V2', 'V3', 'V4', 'V5', 'V6',
        '1', '2', '3', '5', '6', '8', '9', '10', '12', '13', '14', '16', '20', '21', '22', '30',
      ],
    },
    {
      suffix: '2130',
      dep: '09:30 PM',
      period: 'evening',
      arr: '06:00 AM',
      coach: 'Dream Sleeper VIP',
      rating: 4.7,
      seatsLeft: 6,
      booked: [
        'V2', 'V3', 'V4', 'V5', 'V6',
        '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16',
        '20', '21', '22', '23', '24', '25', '26', '29', '30',
      ],
    },
  ];

  return templates.map((tpl) => ({
    id: `dl-${fromShort.toLowerCase()}-${toShort.toLowerCase()}-${tpl.suffix}`,
    routeCode: `${fromShort} - ${toShort}`,
    from: cleanFrom,
    to: cleanTo,
    departureTime: tpl.dep,
    departurePeriod: tpl.period,
    arrivalTime: tpl.arr,
    duration: durationLabel,
    coachName: tpl.coach,
    rating: tpl.rating,
    vipFare: fares.max,
    businessFare: fares.mid,
    normalFare: fares.min,
    seatsLeft: tpl.seatsLeft,
    isHighway: true,
    boardingPoints: getPointsForTown(cleanFrom, 'boarding'),
    droppingPoints: getPointsForTown(cleanTo, 'dropping'),
    bookedSeatLabels: tpl.booked,
    amenities: ['Free Wi-Fi', 'Power Outlets', 'Extra Legroom', 'VIP Seating'],
  }));
}

export function parseTimeToMinutes(timeStr: string): number {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 0;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3].toUpperCase();
  if (meridiem === 'PM' && hours !== 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export function getKenyaNow(): { isoDate: string; minutesSinceMidnight: number } {
  const now = new Date();
  const dateFmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Nairobi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const timeFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Nairobi',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const isoDate = dateFmt.format(now);
  const [h, m] = timeFmt.format(now).split(':').map(Number);
  return { isoDate, minutesSinceMidnight: (h || 0) * 60 + (m || 0) };
}

export function addDaysIso(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

function createSeededRandom(seedStr: string): () => number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let state = h >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VIP_LABELS = ['V1', 'V2', 'V3', 'V4', 'V5', 'V6'];
const MAIN_DECK_PAIRS: Array<[string, string]> = [
  ['1', '2'], ['3', '4'], ['5', '6'], ['7', '8'], ['9', '10'], ['11', '12'],
  ['13', '14'], ['15', '16'], ['17', '18'], ['19', '20'], ['21', '22'], ['23', '24'],
  ['25', '26'], ['27', '28'], ['29', '30'], ['31', '32'], ['33', '34'], ['35', '36'],
  ['37', '38'],
];

/**
 * Generates deterministic, time-aware seat availability:
 * - Available seats strictly between 9 and 24 (fewer seats closer to departure).
 * - Exactly 1 VIP seat booked (5 VIP seats always open).
 * - At least one pair of adjacent seats together is guaranteed open on the main deck.
 */
export function buildDynamicBookedSeats(
  tripId: string,
  departureTime: string,
  travelDate: string,
  now: { isoDate: string; minutesSinceMidnight: number } = getKenyaNow()
): { bookedSeatLabels: string[]; seatsLeft: number } {
  const rand = createSeededRandom(`${tripId}|${travelDate}`);
  const depMinutes = parseTimeToMinutes(departureTime);

  let minAvail = 14;
  let maxAvail = 24;
  if (travelDate === now.isoDate) {
    const minutesUntil = depMinutes - now.minutesSinceMidnight;
    if (minutesUntil <= 120) {
      minAvail = 9;
      maxAvail = 12;
    } else if (minutesUntil <= 300) {
      minAvail = 11;
      maxAvail = 16;
    } else if (minutesUntil <= 540) {
      minAvail = 13;
      maxAvail = 20;
    } else {
      minAvail = 16;
      maxAvail = 24;
    }
  } else if (travelDate > now.isoDate) {
    minAvail = 15;
    maxAvail = 24;
  }

  const targetAvailable = Math.min(
    24,
    Math.max(9, minAvail + Math.floor(rand() * (maxAvail - minAvail + 1)))
  );

  // Rule: exactly 1 VIP seat taken (5 VIP seats available)
  const bookedVipIdx = Math.floor(rand() * VIP_LABELS.length);
  const bookedVip = VIP_LABELS[bookedVipIdx];
  const vipAvailableCount = VIP_LABELS.length - 1; // 5

  // Main deck needs between 4 and 19 available seats
  const mainAvailableNeeded = targetAvailable - vipAvailableCount;

  // Shuffle main deck pairs so each trip/date has a natural varied layout
  const shuffledPairs = [...MAIN_DECK_PAIRS];
  for (let i = shuffledPairs.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [shuffledPairs[i], shuffledPairs[j]] = [shuffledPairs[j], shuffledPairs[i]];
  }

  // Reserve seats in pairs so adjacent seats together are always guaranteed
  const openMain = new Set<string>();
  const fullPairsCount = Math.floor(mainAvailableNeeded / 2);
  const hasOddSeat = mainAvailableNeeded % 2 === 1;

  for (let i = 0; i < fullPairsCount; i++) {
    openMain.add(shuffledPairs[i][0]);
    openMain.add(shuffledPairs[i][1]);
  }
  if (hasOddSeat && shuffledPairs[fullPairsCount]) {
    const pickSide = rand() < 0.5 ? 0 : 1;
    openMain.add(shuffledPairs[fullPairsCount][pickSide]);
  }

  const bookedSeatLabels: string[] = [bookedVip];
  for (const [a, b] of MAIN_DECK_PAIRS) {
    if (!openMain.has(a)) bookedSeatLabels.push(a);
    if (!openMain.has(b)) bookedSeatLabels.push(b);
  }

  const seatsLeft = 44 - bookedSeatLabels.length;
  return { bookedSeatLabels, seatsLeft };
}

/**
 * Filters out trips whose departure time has passed for today (or any past date),
 * sorts upcoming trips chronologically, and applies time-relevant dynamic seat maps.
 */
export function applyLiveScheduleAndSeats(
  trips: BusTrip[],
  travelDate: string,
  now: { isoDate: string; minutesSinceMidnight: number } = getKenyaNow()
): BusTrip[] {
  if (travelDate < now.isoDate) {
    return [];
  }

  const upcoming = trips.filter((trip) => {
    if (travelDate > now.isoDate) return true;
    return parseTimeToMinutes(trip.departureTime) > now.minutesSinceMidnight;
  });

  return upcoming
    .slice()
    .sort((a, b) => parseTimeToMinutes(a.departureTime) - parseTimeToMinutes(b.departureTime))
    .map((trip) => {
      const { bookedSeatLabels, seatsLeft } = buildDynamicBookedSeats(
        trip.id,
        trip.departureTime,
        travelDate,
        now
      );
      return {
        ...trip,
        bookedSeatLabels,
        seatsLeft,
      };
    });
}

export function filterTrips(
  trips: BusTrip[],
  filters: {
    boardingPoint: string;
    droppingPoint: string;
    departureWindow: DepartureWindow;
  }
): BusTrip[] {
  return trips.filter((trip) => {
    if (
      filters.boardingPoint &&
      filters.boardingPoint !== 'all' &&
      !trip.boardingPoints.includes(filters.boardingPoint)
    ) {
      return false;
    }
    if (
      filters.droppingPoint &&
      filters.droppingPoint !== 'all' &&
      !trip.droppingPoints.includes(filters.droppingPoint)
    ) {
      return false;
    }
    if (
      filters.departureWindow !== 'all' &&
      trip.departurePeriod !== filters.departureWindow
    ) {
      return false;
    }
    return true;
  });
}

export function calculateSeatsTotal(seats: SeatDefinition[]): number {
  return seats.reduce((sum, s) => sum + s.price, 0);
}

export function formatKes(amount: number): string {
  return amount.toLocaleString('en-KE');
}

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return '13 Dec, 2026';
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  return `${d} ${months[m - 1] || 'Dec'}, ${y}`;
}

export function filterTownSuggestions(query: string): string[] {
  const q = query.trim().toLowerCase();
  if (!q) return ALL_KNOWN_TOWNS;
  return ALL_KNOWN_TOWNS.filter((t) => t.toLowerCase().includes(q));
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validatePassengerAndContactForm(
  passengers: PassengerDetail[],
  contact: ContactDetail
): ValidationResult {
  const errors: Record<string, string> = {};

  if (passengers.length === 0) {
    errors.general = 'At least one passenger seat must be selected.';
  }

  passengers.forEach((p, idx) => {
    if (!p.fullName.trim() || p.fullName.trim().length < 2) {
      errors[`passenger_${idx}_fullName`] = 'Enter full passenger name.';
    }
    if (!p.idOrPassport.trim() || p.idOrPassport.trim().length < 5) {
      errors[`passenger_${idx}_idOrPassport`] = 'Enter a valid ID or Passport number.';
    }
    if (!p.nationality.trim()) {
      errors[`passenger_${idx}_nationality`] = 'Enter nationality.';
    }
    const ageNum = Number(p.age);
    if (!p.age.trim() || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 110) {
      errors[`passenger_${idx}_age`] = 'Enter valid age (1–110).';
    }
  });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(contact.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  const digits = contact.phoneNumber.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 12) {
    errors.phoneNumber = 'Enter a valid phone number (e.g. 712 345 678).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateBookingRef(seed?: number): string {
  const num = seed ?? Math.floor(100000 + Math.random() * 900000);
  return `DL-${num}`;
}

export const WHATSAPP_BOOKING_NUMBER = '254710492539';
export const CUSTOM_POINT_VALUE = '__custom__';

export interface WhatsAppRequisitionInput {
  bookingRef: string;
  trip: BusTrip;
  tripType: 'one-way' | 'round-trip';
  travelDate: string;
  returnDate?: string;
  boardingPoint: string;
  droppingPoint: string;
  passengers: PassengerDetail[];
  contact: ContactDetail;
  totalAmount: number;
  luggageAllowance?: string;
  medicalNeeds?: string;
}

export function formatWhatsAppRequisition(input: WhatsAppRequisitionInput): string {
  const routeText = `${input.trip.from.toUpperCase()} to ${input.trip.to.toUpperCase()}`;
  const tripTypeText =
    input.tripType === 'round-trip'
      ? `Round-Trip${input.returnDate ? ` (Return: ${input.returnDate})` : ''}`
      : 'One-Way';

  const seatClasses = Array.from(new Set(input.passengers.map((p) => p.seatClass))).join(' / ');
  const serviceClass = seatClasses ? `44 Seater · ${seatClasses}` : '44 Seater';
  const boarding = input.boardingPoint.trim() || 'Not specified';
  const dropping = input.droppingPoint.trim() || 'Not specified';
  const luggage = input.luggageAllowance?.trim() || 'No heavy luggage';
  const medical = input.medicalNeeds?.trim() || 'None specified';

  const dialCode = (input.contact.countryCode || '+254').split(' ')[0];
  const rawPhone = input.contact.phoneNumber.trim();
  const formattedPhone = rawPhone.startsWith('+')
    ? rawPhone
    : rawPhone
    ? `${dialCode} ${rawPhone}`
    : 'Not specified';

  const seatList = input.passengers
    .map((p) => `${p.seatLabel} (${p.seatClass})`)
    .join(', ');

  const passengerLines =
    input.passengers.length === 1
      ? [
          `┃ ▸ *Name:* _${input.passengers[0].fullName.trim() || 'Not specified'}_`,
          `┃ ▸ *ID / Passport:* _${input.passengers[0].idOrPassport.trim() || 'Not specified'}_`,
          `┃ ▸ *Nationality:* _${input.passengers[0].nationality.trim() || 'Kenyan'}_`,
          `┃ ▸ *Age / Gender:* _${input.passengers[0].age.trim() || '-'} · ${input.passengers[0].gender}_`,
          `┃ ▸ *Contact Phone:* _${formattedPhone}_`,
          `┃ ▸ *Email:* _${input.contact.email.trim() || 'Not specified'}_`,
        ]
      : [
          ...input.passengers.map(
            (p, idx) =>
              `┃ ▸ *Passenger ${idx + 1} (Seat ${p.seatLabel}):* _${p.fullName.trim() || 'N/A'}_ | ID: _${p.idOrPassport.trim() || 'N/A'}_ | _${p.age || '-'} ${p.gender}_`
          ),
          `┃ ▸ *Contact Phone:* _${formattedPhone}_`,
          `┃ ▸ *Email:* _${input.contact.email.trim() || 'Not specified'}_`,
        ];

  return [
    '╔══════════════════════════╗',
    '  ✦ *DREAMLINE EXPRESS* ✦',
    '  _Comfort in Motion Across East Africa_',
    '╚══════════════════════════╝',
    '',
    '┌──────────────────────────┐',
    '│ *OFFICIAL BOOKING REQUEST*',
    `│ *Ref:* \`${input.bookingRef}\``,
    '└──────────────────────────┘',
    '',
    '*┏━ JOURNEY DETAILS ━━━━━━━━┓*',
    `┃ ▸ *Route:* _${routeText}_`,
    `┃ ▸ *Trip Type:* _${tripTypeText}_`,
    `┃ ▸ *Date of Travel:* _${input.travelDate}_`,
    `┃ ▸ *Scheduled Departure:* _${input.trip.departureTime}_`,
    `┃ ▸ *Coach:* _${input.trip.coachName}_`,
    `┃ ▸ *Service Class:* _${serviceClass}_`,
    '*┗━━━━━━━━━━━━━━━━━━━━━━━━━┛*',
    '',
    '*┏━ PASSENGER INFORMATION ━━━┓*',
    ...passengerLines,
    '*┗━━━━━━━━━━━━━━━━━━━━━━━━━┛*',
    '',
    '*┏━ SEAT RESERVATION ━━━━━━━━┓*',
    `┃ ▸ *Selected Seat(s):* *${seatList || 'None'}*`,
    `┃ ▸ *Total Payable Fare:* *KES ${formatKes(input.totalAmount)}*`,
    '*┗━━━━━━━━━━━━━━━━━━━━━━━━━┛*',
    '',
    '*┏━ TRAVEL STATIONS ━━━━━━━━━┓*',
    `┃ ▸ *Boarding (Pick-up):* *${boarding}*`,
    `┃ ▸ *Alighting (Drop-off):* *${dropping}*`,
    '*┗━━━━━━━━━━━━━━━━━━━━━━━━━┛*',
    '',
    '*┏━ ADDITIONAL SPECS ━━━━━━━━┓*',
    `┃ ▸ *Luggage Allowance:* _${luggage}_`,
    `┃ ▸ *Special Medical Needs:* _${medical}_`,
    '*┗━━━━━━━━━━━━━━━━━━━━━━━━━┛*',
    '',
    '╔══════════════════════════╗',
    '  _Thank you for choosing Dreamline Express._',
    '  _This request has been pre-validated and_',
    '  _formatted via the official booking engine._',
    '╚══════════════════════════╝',
  ].join('\n');
}

export function buildWhatsAppBookingUrl(
  message: string,
  phoneNumber: string = WHATSAPP_BOOKING_NUMBER
): string {
  const digits = phoneNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const SAMPLE_CONFIRMED_BOOKING: BookingRecord = {
  bookingRef: 'DL-482910',
  createdAt: '2026-12-12T18:30:00.000Z',
  trip: NAIROBI_MOMBASA_TRIPS[0],
  travelDate: '2026-12-13',
  boardingPoint: 'Nairobi - River Road (Dreamline Terminal)',
  droppingPoint: 'Mombasa - Mwembe Tayari Terminal',
  passengers: [
    {
      seatLabel: '18',
      seatClass: 'Business',
      price: 1900,
      fullName: 'Amina Wanjiku',
      idOrPassport: '34819204',
      nationality: 'Kenyan',
      age: '28',
      gender: 'Female',
    },
  ],
  contact: {
    email: 'amina.wanjiku@example.com',
    countryCode: '+254 Kenya',
    phoneNumber: '712345678',
  },
  totalAmount: 1900,
  paymentMethod: 'M-Pesa',
  status: 'Confirmed',
};

export function loadBookings(): BookingRecord[] {
  if (typeof window === 'undefined') return [SAMPLE_CONFIRMED_BOOKING];
  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        BOOKINGS_STORAGE_KEY,
        JSON.stringify([SAMPLE_CONFIRMED_BOOKING])
      );
      return [SAMPLE_CONFIRMED_BOOKING];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : [SAMPLE_CONFIRMED_BOOKING];
  } catch {
    return [SAMPLE_CONFIRMED_BOOKING];
  }
}

export function saveBooking(record: BookingRecord): BookingRecord[] {
  const existing = loadBookings();
  const updated = [record, ...existing.filter((b) => b.bookingRef !== record.bookingRef)];
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  }
  return updated;
}

export function loadUserProfile(): UserProfile {
  const fallback: UserProfile = {
    name: 'Guest Traveler',
    email: '',
    phone: '',
    idNumber: '',
    signedIn: false,
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage errors
  }
}
