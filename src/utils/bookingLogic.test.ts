import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WHATSAPP_BOOKING_NUMBER,
  addDaysIso,
  applyLiveScheduleAndSeats,
  buildDynamicBookedSeats,
  buildWhatsAppBookingUrl,
  calculateSeatsTotal,
  filterTownSuggestions,
  filterTrips,
  formatDisplayDate,
  formatKes,
  formatWhatsAppRequisition,
  generateBookingRef,
  parseTimeToMinutes,
  searchTrips,
  validatePassengerAndContactForm,
} from './bookingLogic';
import {
  ALL_SEO_ROUTES,
  findRouteByPathname,
  routeToSlug,
} from './seoData';
import { buildSeatsForTrip, getPointsForTown, NAIROBI_MOMBASA_TRIPS } from '../data/dreamlineData';

test('searchTrips returns exact 9 Nairobi to Mombasa coaches', () => {
  const trips = searchTrips('Nairobi', 'Mombasa');
  assert.equal(trips.length, 9);
  assert.equal(trips[0].routeCode, 'KTL - MSA');
  assert.equal(trips[0].coachName, 'EXECUTIVE MD');
  assert.equal(trips[0].vipFare, 2000);
});

test('searchTrips generates valid schedules with exact routesData fares and durations', () => {
  const trips = searchTrips('Kisumu', 'Eldoret');
  assert.ok(trips.length >= 4);
  assert.equal(trips[0].from, 'Kisumu');
  assert.equal(trips[0].to, 'Eldoret');

  const voiToMalindi = searchTrips('Voi', 'Malindi');
  assert.equal(voiToMalindi[0].normalFare, 2000);
  assert.equal(voiToMalindi[0].vipFare, 3000);
  assert.equal(voiToMalindi[0].duration, '5–7 hours');
});

test('filterTrips filters accurately by departure window', () => {
  const morning = filterTrips(NAIROBI_MOMBASA_TRIPS, {
    boardingPoint: 'all',
    droppingPoint: 'all',
    departureWindow: 'morning',
  });
  assert.equal(morning.length, 2);
  assert.ok(morning.every((t) => t.departurePeriod === 'morning'));
});

test('buildSeatsForTrip creates exact 44 seat map and calculateSeatsTotal sums prices', () => {
  const seats = buildSeatsForTrip(NAIROBI_MOMBASA_TRIPS[0]);
  assert.equal(seats.length, 44);
  const v1 = seats.find((s) => s.label === 'V1');
  const s18 = seats.find((s) => s.label === '18');
  assert.ok(v1 && !v1.booked && v1.seatClass === 'VIP');
  assert.ok(s18 && !s18.booked && s18.seatClass === 'Business');
  assert.equal(calculateSeatsTotal([v1, s18]), 3900);
});

test('validatePassengerAndContactForm catches missing fields and passes complete data', () => {
  const invalid = validatePassengerAndContactForm(
    [
      {
        seatLabel: '18',
        seatClass: 'Business',
        price: 1900,
        fullName: '',
        idOrPassport: '12',
        nationality: 'Kenyan',
        age: '',
        gender: 'Female',
      },
    ],
    { email: 'bad-email', countryCode: '+254 Kenya', phoneNumber: '123' }
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.passenger_0_fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phoneNumber);

  const valid = validatePassengerAndContactForm(
    [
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
    { email: 'amina@example.com', countryCode: '+254 Kenya', phoneNumber: '712345678' }
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('formatting helpers return expected outputs', () => {
  assert.equal(formatDisplayDate('2026-12-13'), '13 Dec, 2026');
  assert.equal(formatKes(2000), '2,000');
  assert.match(generateBookingRef(123456), /^DL-123456$/);
  assert.ok(filterTownSuggestions('mom').includes('Mombasa'));
});

test('getPointsForTown provides boarding and drop-off points for major and fallback towns', () => {
  const nboPoints = getPointsForTown('Nairobi', 'boarding');
  assert.ok(nboPoints.includes('Nairobi - River Road (Dreamline Terminal)'));
  const voiPoints = getPointsForTown('Voi', 'dropping');
  assert.ok(voiPoints.includes('Voi - Caltex Highway Stage'));
  const customDrop = getPointsForTown('Chavakali', 'dropping');
  assert.ok(customDrop.some((p) => p.includes('Chavakali')));
});

test('formatWhatsAppRequisition and buildWhatsAppBookingUrl include borders, custom points, and phone', () => {
  const msg = formatWhatsAppRequisition({
    bookingRef: 'DL-998877',
    trip: NAIROBI_MOMBASA_TRIPS[0],
    tripType: 'round-trip',
    travelDate: '2026-12-20',
    returnDate: '2026-12-24',
    boardingPoint: 'Shell Station, Syokimau Gate',
    droppingPoint: 'Nyali Cinemax Footbridge',
    passengers: [
      {
        seatLabel: '27',
        seatClass: 'Normal',
        price: 1700,
        fullName: 'Amina Hassan',
        idOrPassport: '34829104',
        nationality: 'Kenyan',
        age: '29',
        gender: 'Female',
      },
    ],
    contact: {
      email: 'amina@example.com',
      countryCode: '+254 Kenya',
      phoneNumber: '712345678',
    },
    totalAmount: 1700,
    luggageAllowance: '1 Medium Suitcase (Up to 20kg)',
    medicalNeeds: 'Window seat requested',
  });

  assert.ok(msg.includes('╔══════════════════════════╗'));
  assert.ok(msg.includes('OFFICIAL BOOKING REQUEST'));
  assert.ok(msg.includes('DL-998877'));
  assert.ok(msg.includes('Shell Station, Syokimau Gate'));
  assert.ok(msg.includes('Nyali Cinemax Footbridge'));
  assert.ok(msg.includes('KES 1,700'));
  assert.ok(msg.includes('Round-Trip (Return: 2026-12-24)'));
  assert.ok(msg.includes('1 Medium Suitcase (Up to 20kg)'));
  assert.ok(msg.includes('Window seat requested'));

  const url = buildWhatsAppBookingUrl(msg);
  assert.ok(url.startsWith(`https://wa.me/${WHATSAPP_BOOKING_NUMBER}?text=`));
  assert.equal(WHATSAPP_BOOKING_NUMBER, '254710492539');
  assert.ok(decodeURIComponent(url.split('?text=')[1]).includes('Shell Station, Syokimau Gate'));
});

test('parseTimeToMinutes and addDaysIso handle 12-hour times and calendar rollover', () => {
  assert.equal(parseTimeToMinutes('12:00 AM'), 0);
  assert.equal(parseTimeToMinutes('08:00 AM'), 480);
  assert.equal(parseTimeToMinutes('12:30 PM'), 750);
  assert.equal(parseTimeToMinutes('09:20 PM'), 1280);
  assert.equal(addDaysIso('2026-12-31', 1), '2027-01-01');
  assert.equal(addDaysIso('2026-12-19', 2), '2026-12-21');
});

test('buildDynamicBookedSeats keeps 9-24 seats open, exactly 1 VIP booked, and adjacent pair open', () => {
  const vipLabels = new Set(['V1', 'V2', 'V3', 'V4', 'V5', 'V6']);
  const now = { isoDate: '2026-12-19', minutesSinceMidnight: 12 * 60 };

  for (const trip of NAIROBI_MOMBASA_TRIPS) {
    const res = buildDynamicBookedSeats(trip.id, trip.departureTime, '2026-12-19', now);
    assert.ok(
      res.seatsLeft >= 9 && res.seatsLeft <= 24,
      `Expected 9..24 seatsLeft for ${trip.id}, got ${res.seatsLeft}`
    );

    const bookedVips = res.bookedSeatLabels.filter((s) => vipLabels.has(s));
    assert.equal(bookedVips.length, 1, `Expected exactly 1 VIP booked for ${trip.id}`);

    const bookedSet = new Set(res.bookedSeatLabels);
    let hasAdjacentPair = false;
    for (let n = 1; n <= 37; n += 2) {
      if (!bookedSet.has(String(n)) && !bookedSet.has(String(n + 1))) {
        hasAdjacentPair = true;
        break;
      }
    }
    assert.ok(hasAdjacentPair, `Expected at least one adjacent pair open for ${trip.id}`);
  }

  const soon = buildDynamicBookedSeats('trip-time', '01:00 PM', '2026-12-19', now);
  const later = buildDynamicBookedSeats('trip-time', '01:00 PM', '2026-12-22', now);
  assert.ok(soon.seatsLeft >= 9 && soon.seatsLeft <= 12);
  assert.ok(later.seatsLeft >= 15 && later.seatsLeft <= 24);
});

test('applyLiveScheduleAndSeats removes passed trips today, sorts chronologically, and returns all tomorrow', () => {
  const midday = { isoDate: '2026-12-19', minutesSinceMidnight: 15 * 60 };
  const todayTrips = applyLiveScheduleAndSeats(NAIROBI_MOMBASA_TRIPS, '2026-12-19', midday);
  assert.ok(todayTrips.length > 0 && todayTrips.length < NAIROBI_MOMBASA_TRIPS.length);
  for (let i = 0; i < todayTrips.length; i++) {
    assert.ok(parseTimeToMinutes(todayTrips[i].departureTime) > midday.minutesSinceMidnight);
    if (i > 0) {
      assert.ok(
        parseTimeToMinutes(todayTrips[i].departureTime) >=
          parseTimeToMinutes(todayTrips[i - 1].departureTime)
      );
    }
    assert.ok(todayTrips[i].seatsLeft >= 9 && todayTrips[i].seatsLeft <= 24);
  }

  const pastTrips = applyLiveScheduleAndSeats(NAIROBI_MOMBASA_TRIPS, '2026-12-18', midday);
  assert.equal(pastTrips.length, 0);

  const lateNight = { isoDate: '2026-12-19', minutesSinceMidnight: 23 * 60 + 30 };
  const lateTrips = applyLiveScheduleAndSeats(NAIROBI_MOMBASA_TRIPS, '2026-12-19', lateNight);
  assert.equal(lateTrips.length, 0);

  const tomorrowTrips = applyLiveScheduleAndSeats(NAIROBI_MOMBASA_TRIPS, '2026-12-20', lateNight);
  assert.equal(tomorrowTrips.length, NAIROBI_MOMBASA_TRIPS.length);
});

test('SEO route slugs and pathname matching resolve catalog and arbitrary routes', () => {
  assert.equal(routeToSlug('Nairobi', 'Mombasa'), 'nairobi-to-mombasa');
  assert.ok(ALL_SEO_ROUTES.length > 40);
  const matched = findRouteByPathname('/nairobi-to-mombasa');
  assert.ok(matched && matched.origin === 'Nairobi' && matched.destination === 'Mombasa');

  const fallback = findRouteByPathname('/kisumu-to-kampala');
  assert.ok(fallback && fallback.origin === 'Kisumu' && fallback.destination === 'Kampala');
  assert.equal(findRouteByPathname('/'), null);
});
