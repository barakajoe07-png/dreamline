import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WHATSAPP_BOOKING_NUMBER,
  buildWhatsAppBookingUrl,
  calculateSeatsTotal,
  filterTownSuggestions,
  filterTrips,
  formatDisplayDate,
  formatKes,
  formatWhatsAppRequisition,
  generateBookingRef,
  searchTrips,
  validatePassengerAndContactForm,
} from './bookingLogic';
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
