import { BusTrip, SeatClass, SeatDefinition } from '../types/booking';

export interface RouteData {
  origin: string;
  destination: string;
  fare: string;
  duration: string;
}

export const routesData: RouteData[] = [
  { origin: 'Bomet', destination: 'Nairobi', fare: '1200 - 1600', duration: '4–5 hours' },
  { origin: 'Bondo', destination: 'Nairobi', fare: '1900', duration: '8–9 hours' },
  { origin: 'Bungoma', destination: 'Mombasa', fare: '2400 - 3000', duration: '14–16 hours' },
  { origin: 'Busia', destination: 'Mombasa', fare: '1900 - 3000', duration: '15–17 hours' },
  { origin: 'Busia', destination: 'Nairobi', fare: '1800 - 1900', duration: '8–9 hours' },
  { origin: 'Chuka', destination: 'Nairobi', fare: '1700 - 1900', duration: '4–5 hours' },
  { origin: 'Eldoret', destination: 'Mombasa', fare: '2200', duration: '13–15 hours' },
  { origin: 'Eldoret', destination: 'Nairobi', fare: '1500 - 2600', duration: '5–6 hours' },
  { origin: 'Eldoret', destination: 'Kampala', fare: '3000 - 4000', duration: '6–8 hours' },
  { origin: 'Embu', destination: 'Nairobi', fare: '1700 - 1900', duration: '3–4 hours' },
  { origin: 'Homa Bay', destination: 'Nairobi', fare: '1700 - 1800', duration: '7–8 hours' },
  { origin: 'Isiolo', destination: 'Nairobi', fare: '1700 - 1900', duration: '5–6 hours' },
  { origin: 'Kakamega', destination: 'Mombasa', fare: '2400 - 3000', duration: '14–16 hours' },
  { origin: 'Kakamega', destination: 'Nairobi', fare: '1700 - 1900', duration: '7–8 hours' },
  { origin: 'Kampala', destination: 'Nairobi', fare: '3500 - 4500', duration: '11–13 hours' },
  { origin: 'Kathwana', destination: 'Nairobi', fare: '1700 - 1900', duration: '4–5 hours' },
  { origin: 'Kehancha', destination: 'Nairobi', fare: '1800 - 1900', duration: '8–9 hours' },
  { origin: 'Kendu Bay', destination: 'Nairobi', fare: '1700 - 1800', duration: '6–7 hours' },
  { origin: 'Kericho', destination: 'Nairobi', fare: '1200 - 1600', duration: '5–6 hours' },
  { origin: 'Kilifi', destination: 'Nairobi', fare: '2500 - 3000', duration: '9–10 hours' },
  { origin: 'Kisii', destination: 'Mombasa', fare: '3000 - 3600', duration: '14–16 hours' },
  { origin: 'Kisii', destination: 'Nairobi', fare: '1400 - 1900', duration: '6–7 hours' },
  { origin: 'Kisumu', destination: 'Mombasa', fare: '3400 - 6000', duration: '14–16 hours' },
  { origin: 'Kisumu', destination: 'Nairobi', fare: '3500 - 4500', duration: '6–7 hours' },
  { origin: 'Kitale', destination: 'Mombasa', fare: '3000 - 3600', duration: '14–16 hours' },
  { origin: 'Kitale', destination: 'Nairobi', fare: '1400 - 1800', duration: '7–8 hours' },
  { origin: 'Kitui', destination: 'Mombasa', fare: '1200 - 2800', duration: '8–9 hours' },
  { origin: 'Lamu', destination: 'Mombasa', fare: '2200', duration: '7–9 hours' },
  { origin: 'Lamu', destination: 'Nairobi', fare: '2500 - 2800', duration: '12–14 hours' },
  { origin: 'Malaba', destination: 'Mombasa', fare: '3600 - 6600', duration: '15–17 hours' },
  { origin: 'Malaba', destination: 'Nairobi', fare: '2500 - 4000', duration: '8–9 hours' },
  { origin: 'Malindi', destination: 'Mombasa', fare: '600 - 1200', duration: '2–3 hours' },
  { origin: 'Malindi', destination: 'Nairobi', fare: '1500 - 2000', duration: '10–11 hours' },
  { origin: 'Mbita', destination: 'Nairobi', fare: '1700 - 1800', duration: '8–9 hours' },
  { origin: 'Meru', destination: 'Nairobi', fare: '1700 - 1900', duration: '5–6 hours' },
  { origin: 'Mombasa', destination: 'Eldoret', fare: '2200', duration: '13–15 hours' },
  { origin: 'Mombasa', destination: 'Kisumu', fare: '3400 - 6000', duration: '14–16 hours' },
  { origin: 'Mombasa', destination: 'Kitui', fare: '1200 - 2800', duration: '8–9 hours' },
  { origin: 'Mombasa', destination: 'Lamu', fare: '2200', duration: '7–9 hours' },
  { origin: 'Mombasa', destination: 'Malaba', fare: '3600 - 6600', duration: '15–17 hours' },
  { origin: 'Mombasa', destination: 'Migori', fare: '3600 - 6600', duration: '15–16 hours' },
  { origin: 'Mombasa', destination: 'Mtwapa', fare: '300', duration: '1 hour' },
  { origin: 'Mombasa', destination: 'Mumias', fare: '3400 - 6000', duration: '14–15 hours' },
  { origin: 'Mombasa', destination: 'Nairobi', fare: '1700 - 2200', duration: '8–10 hours' },
  { origin: 'Mtwapa', destination: 'Mombasa', fare: '300', duration: '1 hour' },
  { origin: 'Mtwapa', destination: 'Nairobi', fare: '1700 - 2200', duration: '9–11 hours' },
  { origin: 'Nairobi', destination: 'Kampala', fare: '3500 - 4500', duration: '11–13 hours' },
  { origin: 'Nairobi', destination: 'Kilifi', fare: '2500 - 3000', duration: '9–10 hours' },
  { origin: 'Nairobi', destination: 'Kisumu', fare: '3500 - 4500', duration: '6–7 hours' },
  { origin: 'Nairobi', destination: 'Lamu', fare: '2500 - 2800', duration: '12–14 hours' },
  { origin: 'Nairobi', destination: 'Malaba', fare: '2500 - 4000', duration: '8–9 hours' },
  { origin: 'Nairobi', destination: 'Malindi', fare: '1500 - 2000', duration: '10–11 hours' },
  { origin: 'Nairobi', destination: 'Mombasa', fare: '1700 - 2200', duration: '8–10 hours' },
  { origin: 'Nairobi', destination: 'Mtwapa', fare: '1700 - 2200', duration: '9–11 hours' },
  { origin: 'Nakuru', destination: 'Mombasa', fare: '2200 - 3000', duration: '10–12 hours' },
  { origin: 'Nakuru', destination: 'Nairobi', fare: '700 - 1200', duration: '3–4 hours' },
  { origin: 'Nanyuki', destination: 'Nairobi', fare: '600 - 1000', duration: '4–5 hours' },
  { origin: 'Nyadorera', destination: 'Nairobi', fare: '1900', duration: '7–8 hours' },
  { origin: 'Nyeri', destination: 'Nairobi', fare: '600 - 1000', duration: '3–4 hours' },
  { origin: 'Oyugis', destination: 'Nairobi', fare: '1700 - 1800', duration: '6–7 hours' },
  { origin: 'Port Victoria', destination: 'Nairobi', fare: '1900 - 2200', duration: '8–9 hours' },
  { origin: 'Siaya', destination: 'Nairobi', fare: '1900', duration: '7–8 hours' },
  { origin: 'Sirare', destination: 'Nairobi', fare: '1800 - 1900', duration: '8–9 hours' },
  { origin: 'Thika', destination: 'Nairobi', fare: '100', duration: '1–2 hours' },
  { origin: 'Usenge', destination: 'Nairobi', fare: '1900', duration: '8–9 hours' },
  { origin: 'Webuye', destination: 'Nairobi', fare: '1800', duration: '8–9 hours' },

  // Updated Route Schedules & Vice-Versa Fares
  { origin: 'Voi', destination: 'Malindi', fare: '2000 - 3000', duration: '5–7 hours' },
  { origin: 'Malindi', destination: 'Voi', fare: '2000 - 3000', duration: '5–7 hours' },
  { origin: 'Voi', destination: 'Kaloleni', fare: '2000 - 3000', duration: '4–5 hours' },
  { origin: 'Kaloleni', destination: 'Voi', fare: '2000 - 3000', duration: '4–5 hours' },
  { origin: 'Mtito Andei', destination: 'Gede', fare: '2000 - 2500', duration: '6–7 hours' },
  { origin: 'Gede', destination: 'Mtito Andei', fare: '2000 - 2500', duration: '6–7 hours' },
  { origin: 'Mtito Andei', destination: 'Malindi', fare: '2000 - 3000', duration: '6–7 hours' },
  { origin: 'Malindi', destination: 'Mtito Andei', fare: '2000 - 3000', duration: '6–7 hours' },
  { origin: 'Mtito Andei', destination: 'Timboni', fare: '2000 - 2500', duration: '6–7 hours' },
  { origin: 'Timboni', destination: 'Mtito Andei', fare: '2000 - 2500', duration: '6–7 hours' },
  { origin: 'Mtito Andei', destination: 'Kilifi', fare: '2000 - 2500', duration: '6–7 hours' },
  { origin: 'Kilifi', destination: 'Mtito Andei', fare: '2000 - 2500', duration: '6–7 hours' },
  { origin: 'Mtito Andei', destination: 'Kaloleni', fare: '2000 - 2500', duration: '6–7 hours' },
  { origin: 'Kaloleni', destination: 'Mtito Andei', fare: '2000 - 2500', duration: '6–7 hours' },
  { origin: 'Mombasa', destination: 'Thika', fare: '1700 - 2200', duration: '9–10 hours' },
  { origin: 'Thika', destination: 'Mombasa', fare: '1700 - 2200', duration: '9–10 hours' },
  { origin: 'Mtito Andei', destination: 'Voi', fare: '1700 - 2500', duration: '2–3 hours' },
  { origin: 'Voi', destination: 'Mtito Andei', fare: '1700 - 2500', duration: '2–3 hours' },
  { origin: 'Nairobi', destination: 'Kaloleni', fare: '2500 - 3200', duration: '10–11 hours' },
  { origin: 'Kaloleni', destination: 'Nairobi', fare: '2500 - 3200', duration: '10–11 hours' },
  { origin: 'Nairobi', destination: 'Timboni', fare: '2500 - 3200', duration: '10–11 hours' },
  { origin: 'Timboni', destination: 'Nairobi', fare: '2500 - 3200', duration: '10–11 hours' },
  { origin: 'Nairobi', destination: 'Gede', fare: '2500 - 3200', duration: '10–11 hours' },
  { origin: 'Gede', destination: 'Nairobi', fare: '2500 - 3200', duration: '10–11 hours' },
  { origin: 'Nairobi', destination: 'Mtito Andei', fare: '1500 - 3000', duration: '4–5 hours' },
  { origin: 'Mtito Andei', destination: 'Nairobi', fare: '1500 - 3000', duration: '4–5 hours' },
  { origin: 'Mombasa', destination: 'Voi', fare: '1700 - 2200', duration: '3–4 hours' },
  { origin: 'Voi', destination: 'Mombasa', fare: '1700 - 2200', duration: '3–4 hours' },
  { origin: 'Voi', destination: 'Nairobi', fare: '1700 - 2200', duration: '5–6 hours' },
  { origin: 'Nairobi', destination: 'Voi', fare: '1700 - 2200', duration: '5–6 hours' },
];

export const uniqueOrigins = Array.from(new Set(routesData.map((r) => r.origin))).sort();
export const uniqueDestinations = Array.from(new Set(routesData.map((r) => r.destination))).sort();

export const TOP_ROUTES_TOWNS: string[] = [
  'Mombasa',
  'Nairobi',
  'Nakuru',
  'Narok',
  'Kisii',
  'Oyugis',
  'Keroka',
  'Kendu Bay',
  'Homabay',
  'Kericho',
  'Kisumu',
  'Luanda',
  'Maseno',
  'Yala',
  'Butere',
  'Sabatia',
  'Ugunja',
  'Bumala',
  'Busia',
  'Kakamega',
  'Mumias',
  'Bungoma',
  'Malaba',
  'Webuye',
  'Eldoret',
  'Kitale',
  'Chavakali',
  'Malindi',
  'Meru',
  'Maua',
  'Kitui',
  'Kilifi',
  'Minjila',
  'Witu',
  'Kibaoni',
  'Mpeketoni',
  'Hindi',
  'Mokoe',
  'Lamu',
  'Kapsabet',
];

export const TOWN_BOARDING_POINTS: Record<string, string[]> = {
  Nairobi: [
    'Nairobi - River Road (Dreamline Terminal)',
    'Nairobi - Mombasa Road (Belle Vue)',
    'Nairobi - JKIA / Cabanas',
    'Mlolongo Stage',
    'Machakos Junction',
  ],
  Mombasa: [
    'Mombasa - Mwembe Tayari Terminal',
    'Mombasa - Changamwe',
    'Mombasa - Mariakani',
    'Mombasa - Bamburi / Nyali Bridge',
    'Mtwapa Town',
  ],
  Mtwapa: ['Mtwapa - Main Stage', 'Mtwapa - Shanzu Junction', 'Mtwapa - Total Petrol Station'],
  Kilifi: ['Kilifi - Main Bus Terminal', 'Kilifi - Mnarani Bridge', 'Kilifi - Pwani University Gate'],
  Malindi: ['Malindi - Alaska Terminal', 'Malindi - Town Center', 'Watamu Junction', 'Gede Stage'],
  Lamu: ['Lamu - Mokowe Jetty', 'Hindi Town', 'Mpeketoni Stage', 'Witu Stage'],
  Voi: ['Voi - Caltex Highway Stage', 'Voi - Main Bus Park', 'Voi - Ikanga Junction'],
  'Mtito Andei': ['Mtito Andei - Highway Terminal', 'Mtito Andei - Tsavo Gate Stage'],
  Kaloleni: ['Kaloleni - Main Stage', 'Mariakani Junction'],
  Gede: ['Gede - Highway Stage', 'Watamu Junction'],
  Timboni: ['Timboni - Highway Stage', 'Watamu Turnoff'],
  Kisumu: ['Kisumu - Kondele Stage', 'Kisumu - Main Bus Park', 'Ahero Junction'],
  Nakuru: ['Nakuru - Main Stage', 'Nakuru - Prestige Mall', 'Salgaa Stage'],
  Eldoret: ['Eldoret - Uganda Road Terminal', 'Eldoret - Sosiani Stage', 'Maili Tisa'],
  Kisii: ['Kisii - Daraja Mbili Terminal', 'Kisii - Main Stage', 'Keroka Stage'],
  Kitale: ['Kitale - Main Bus Park', 'Kitale - Dreamline Office', 'Moi’s Bridge'],
  Kakamega: ['Kakamega - Main Stage', 'Kakamega - Muliro Gardens', 'Khayega'],
  Bungoma: ['Bungoma - Kanduyi Stage', 'Bungoma - Main Bus Park'],
  Busia: ['Busia - Border Terminal', 'Busia - Main Stage'],
  Malaba: ['Malaba - Border Post Terminal', 'Amagoro Stage'],
  Kericho: ['Kericho - Main Bus Park', 'Kericho - Green Square'],
  Narok: ['Narok - Main Bus Stage', 'Narok - Maasai Mara Junction'],
  Meru: ['Meru - Makutano Stage', 'Meru - Main Bus Park'],
  Embu: ['Embu - Main Bus Park', 'Embu - Kangaru Stage'],
  Thika: ['Thika - Blue Post Stage', 'Thika - Main Bus Terminal', 'Makongeni'],
  Kitui: ['Kitui - Kalundu Stage', 'Kitui - Main Bus Park'],
  Kampala: ['Kampala - Namayiba Terminal', 'Kampala - Kisenyi Terminal'],
};

export function getPointsForTown(town: string, type: 'boarding' | 'dropping'): string[] {
  const match = Object.keys(TOWN_BOARDING_POINTS).find(
    (k) => k.toLowerCase() === town.trim().toLowerCase()
  );
  if (match) {
    return TOWN_BOARDING_POINTS[match];
  }
  const clean = town.trim() || 'Main';
  return type === 'boarding'
    ? [`${clean} - Dreamline Office`, `${clean} - Main Bus Stage`, `${clean} - Highway Junction`]
    : [`${clean} - Town Terminal`, `${clean} - Main Bus Park`, `${clean} - Bypass Stage`];
}

export const NAIROBI_MOMBASA_TRIPS: BusTrip[] = [
  {
    id: 'dl-ktl-msa-2050',
    routeCode: 'KTL - MSA',
    from: 'Nairobi',
    to: 'Mombasa',
    departureTime: '08:50 PM',
    departurePeriod: 'evening',
    arrivalTime: '05:40 AM',
    duration: '8h 50m',
    coachName: 'EXECUTIVE MD',
    rating: 4.2,
    vipFare: 2000,
    businessFare: 1900,
    normalFare: 1700,
    seatsLeft: 9,
    isHighway: true,
    boardingPoints: getPointsForTown('Nairobi', 'boarding'),
    droppingPoints: getPointsForTown('Mombasa', 'dropping'),
    bookedSeatLabels: [
      'V2', 'V3', 'V4', 'V5', 'V6',
      '1', '2', '3', '5', '6', '8', '9', '10', '12', '13', '14', '16', '20', '21', '22', '30',
      '7', '11', '15', '17', '19', '23', '24', '25', '26', '27', '28', '29', '31', '32',
    ],
    amenities: ['Free Wi-Fi', 'Power Outlets', 'Extra Legroom', 'VIP Seating'],
  },
  {
    id: 'dl-nkr-mtw-2115',
    routeCode: 'NKR - MTW',
    from: 'Nairobi',
    to: 'Mombasa',
    departureTime: '09:15 PM',
    departurePeriod: 'evening',
    arrivalTime: '06:55 AM',
    duration: '9h 40m',
    coachName: 'Futura 43',
    rating: 4.4,
    vipFare: 2500,
    businessFare: 2000,
    normalFare: 2200,
    seatsLeft: 3,
    isHighway: true,
    boardingPoints: getPointsForTown('Nairobi', 'boarding'),
    droppingPoints: getPointsForTown('Mombasa', 'dropping'),
    bookedSeatLabels: [
      'V1', 'V2', 'V3', 'V4', 'V5', 'V6',
      '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16',
      '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31',
      '32', '33', '34', '35',
    ],
    amenities: ['Free Wi-Fi', 'Power Outlets', 'Extra Legroom', 'VIP Seating'],
  },
  {
    id: 'dl-mlb-msa-2120',
    routeCode: 'MLB - MSA',
    from: 'Nairobi',
    to: 'Mombasa',
    departureTime: '09:20 PM',
    departurePeriod: 'evening',
    arrivalTime: '05:40 AM',
    duration: '8h 20m',
    coachName: 'Futura',
    rating: 3.3,
    vipFare: 2100,
    businessFare: 1700,
    normalFare: 1700,
    seatsLeft: 2,
    isHighway: true,
    boardingPoints: getPointsForTown('Nairobi', 'boarding'),
    droppingPoints: getPointsForTown('Mombasa', 'dropping'),
    bookedSeatLabels: [
      'V1', 'V2', 'V3', 'V4', 'V5', 'V6',
      '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16',
      '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31',
      '32', '33', '34', '35', '36',
    ],
    amenities: ['Free Wi-Fi', 'Power Outlets', 'VIP Seating'],
  },
  {
    id: 'dl-hbay-msa-2120',
    routeCode: 'H/BAY-K/BAY-KISII-MSA',
    from: 'Nairobi',
    to: 'Mombasa',
    departureTime: '09:20 PM',
    departurePeriod: 'evening',
    arrivalTime: '05:20 AM',
    duration: '8h 0m',
    coachName: 'EXECUTIVE MD',
    rating: 4.0,
    vipFare: 2200,
    businessFare: 1900,
    normalFare: 1700,
    seatsLeft: 18,
    isHighway: true,
    boardingPoints: getPointsForTown('Nairobi', 'boarding'),
    droppingPoints: getPointsForTown('Mombasa', 'dropping'),
    bookedSeatLabels: [
      'V2', 'V3', 'V4', 'V5', 'V6',
      '1', '2', '3', '5', '6', '8', '9', '10', '12', '13', '14', '16', '20', '21', '22', '30',
    ],
    amenities: ['Free Wi-Fi', 'Power Outlets', 'Extra Legroom', 'VIP Seating'],
  },
  {
    id: 'dl-nbo-msa-0800',
    routeCode: 'NBO - MSA',
    from: 'Nairobi',
    to: 'Mombasa',
    departureTime: '08:00 AM',
    departurePeriod: 'morning',
    arrivalTime: '04:30 PM',
    duration: '8h 30m',
    coachName: 'Dreamline Day Express',
    rating: 4.6,
    vipFare: 2100,
    businessFare: 1850,
    normalFare: 1600,
    seatsLeft: 14,
    isHighway: true,
    boardingPoints: getPointsForTown('Nairobi', 'boarding'),
    droppingPoints: getPointsForTown('Mombasa', 'dropping'),
    bookedSeatLabels: ['V2', 'V4', 'V6', '1', '2', '5', '6', '9', '10', '13', '14', '17', '21', '22', '25', '29'],
    amenities: ['Free Wi-Fi', 'Power Outlets', 'Extra Legroom', 'VIP Seating'],
  },
  {
    id: 'dl-nbo-msa-1030',
    routeCode: 'NBO - MSA',
    from: 'Nairobi',
    to: 'Mombasa',
    departureTime: '10:30 AM',
    departurePeriod: 'morning',
    arrivalTime: '07:00 PM',
    duration: '8h 30m',
    coachName: 'EXECUTIVE MD',
    rating: 4.3,
    vipFare: 2000,
    businessFare: 1800,
    normalFare: 1600,
    seatsLeft: 12,
    isHighway: true,
    boardingPoints: getPointsForTown('Nairobi', 'boarding'),
    droppingPoints: getPointsForTown('Mombasa', 'dropping'),
    bookedSeatLabels: ['V3', 'V5', '1', '3', '5', '7', '9', '11', '13', '15', '19', '21', '25', '29', '33'],
    amenities: ['Free Wi-Fi', 'Power Outlets', 'VIP Seating'],
  },
  {
    id: 'dl-nbo-msa-1430',
    routeCode: 'NBO - MSA',
    from: 'Nairobi',
    to: 'Mombasa',
    departureTime: '02:30 PM',
    departurePeriod: 'afternoon',
    arrivalTime: '11:00 PM',
    duration: '8h 30m',
    coachName: 'Futura 43',
    rating: 4.1,
    vipFare: 2200,
    businessFare: 1900,
    normalFare: 1700,
    seatsLeft: 16,
    isHighway: true,
    boardingPoints: getPointsForTown('Nairobi', 'boarding'),
    droppingPoints: getPointsForTown('Mombasa', 'dropping'),
    bookedSeatLabels: ['V2', 'V3', '2', '6', '8', '10', '12', '14', '16', '20', '22', '26', '30'],
    amenities: ['Free Wi-Fi', 'Power Outlets', 'Extra Legroom'],
  },
  {
    id: 'dl-nbo-msa-2200',
    routeCode: 'KSM - MSA',
    from: 'Nairobi',
    to: 'Mombasa',
    departureTime: '10:00 PM',
    departurePeriod: 'evening',
    arrivalTime: '06:15 AM',
    duration: '8h 15m',
    coachName: 'Dream Sleeper VIP',
    rating: 4.7,
    vipFare: 2500,
    businessFare: 2100,
    normalFare: 1800,
    seatsLeft: 11,
    isHighway: true,
    boardingPoints: getPointsForTown('Nairobi', 'boarding'),
    droppingPoints: getPointsForTown('Mombasa', 'dropping'),
    bookedSeatLabels: ['V2', 'V3', 'V5', 'V6', '1', '2', '3', '5', '6', '8', '9', '10', '12', '14', '16', '20', '22', '24', '26', '28', '30'],
    amenities: ['Free Wi-Fi', 'Power Outlets', 'Extra Legroom', 'VIP Seating'],
  },
  {
    id: 'dl-nbo-msa-2245',
    routeCode: 'ELD - MSA',
    from: 'Nairobi',
    to: 'Mombasa',
    departureTime: '10:45 PM',
    departurePeriod: 'evening',
    arrivalTime: '07:05 AM',
    duration: '8h 20m',
    coachName: 'EXECUTIVE MD',
    rating: 4.2,
    vipFare: 2100,
    businessFare: 1850,
    normalFare: 1650,
    seatsLeft: 7,
    isHighway: true,
    boardingPoints: getPointsForTown('Nairobi', 'boarding'),
    droppingPoints: getPointsForTown('Mombasa', 'dropping'),
    bookedSeatLabels: ['V1', 'V2', 'V3', 'V4', 'V5', '1', '2', '3', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '25', '26', '29', '30'],
    amenities: ['Free Wi-Fi', 'Power Outlets', 'Extra Legroom', 'VIP Seating'],
  },
];

// Seat deck template matching screenshot 4 exactly:
// Top VIP section: V1 (L1), V2 (R1), V3 (R2); V4 (L1), V5 (R1), V6 (R2)
// Main deck:
// Row 2..11 Left: (1,2), (5,6), (9,10), (13,14), (17,18), (21,22), (25,26), (29,30), (33,34), (37,38)
// Row 2..10 Right: (3,4), (7,8), (11,12), (15,16), (19,20), (23,24), (27,28), (31,32), (35,36)
export const SEAT_DECK_TEMPLATE: Array<{
  label: string;
  seatClass: SeatClass;
  row: number;
  col: 'L1' | 'L2' | 'R1' | 'R2';
}> = [
  // VIP rows
  { label: 'V1', seatClass: 'VIP', row: 0, col: 'L1' },
  { label: 'V2', seatClass: 'VIP', row: 0, col: 'R1' },
  { label: 'V3', seatClass: 'VIP', row: 0, col: 'R2' },
  { label: 'V4', seatClass: 'VIP', row: 1, col: 'L1' },
  { label: 'V5', seatClass: 'VIP', row: 1, col: 'R1' },
  { label: 'V6', seatClass: 'VIP', row: 1, col: 'R2' },

  // Row 2
  { label: '1', seatClass: 'Business', row: 2, col: 'L1' },
  { label: '2', seatClass: 'Business', row: 2, col: 'L2' },
  { label: '3', seatClass: 'Business', row: 2, col: 'R1' },
  { label: '4', seatClass: 'Business', row: 2, col: 'R2' },

  // Row 3
  { label: '5', seatClass: 'Business', row: 3, col: 'L1' },
  { label: '6', seatClass: 'Business', row: 3, col: 'L2' },
  { label: '7', seatClass: 'Business', row: 3, col: 'R1' },
  { label: '8', seatClass: 'Business', row: 3, col: 'R2' },

  // Row 4
  { label: '9', seatClass: 'Business', row: 4, col: 'L1' },
  { label: '10', seatClass: 'Business', row: 4, col: 'L2' },
  { label: '11', seatClass: 'Business', row: 4, col: 'R1' },
  { label: '12', seatClass: 'Business', row: 4, col: 'R2' },

  // Row 5
  { label: '13', seatClass: 'Business', row: 5, col: 'L1' },
  { label: '14', seatClass: 'Business', row: 5, col: 'L2' },
  { label: '15', seatClass: 'Business', row: 5, col: 'R1' },
  { label: '16', seatClass: 'Business', row: 5, col: 'R2' },

  // Row 6
  { label: '17', seatClass: 'Business', row: 6, col: 'L1' },
  { label: '18', seatClass: 'Business', row: 6, col: 'L2' },
  { label: '19', seatClass: 'Business', row: 6, col: 'R1' },
  { label: '20', seatClass: 'Business', row: 6, col: 'R2' },

  // Row 7
  { label: '21', seatClass: 'Business', row: 7, col: 'L1' },
  { label: '22', seatClass: 'Business', row: 7, col: 'L2' },
  { label: '23', seatClass: 'Business', row: 7, col: 'R1' },
  { label: '24', seatClass: 'Business', row: 7, col: 'R2' },

  // Row 8
  { label: '25', seatClass: 'Business', row: 8, col: 'L1' },
  { label: '26', seatClass: 'Business', row: 8, col: 'L2' },
  { label: '27', seatClass: 'Normal', row: 8, col: 'R1' },
  { label: '28', seatClass: 'Normal', row: 8, col: 'R2' },

  // Row 9
  { label: '29', seatClass: 'Normal', row: 9, col: 'L1' },
  { label: '30', seatClass: 'Normal', row: 9, col: 'L2' },
  { label: '31', seatClass: 'Normal', row: 9, col: 'R1' },
  { label: '32', seatClass: 'Normal', row: 9, col: 'R2' },

  // Row 10
  { label: '33', seatClass: 'Normal', row: 10, col: 'L1' },
  { label: '34', seatClass: 'Normal', row: 10, col: 'L2' },
  { label: '35', seatClass: 'Normal', row: 10, col: 'R1' },
  { label: '36', seatClass: 'Normal', row: 10, col: 'R2' },

  // Row 11 (back left pair)
  { label: '37', seatClass: 'Normal', row: 11, col: 'L1' },
  { label: '38', seatClass: 'Normal', row: 11, col: 'L2' },
];

export function buildSeatsForTrip(trip: BusTrip, extraBookedLabels: string[] = []): SeatDefinition[] {
  const bookedSet = new Set([...trip.bookedSeatLabels, ...extraBookedLabels]);
  return SEAT_DECK_TEMPLATE.map((tpl) => {
    const price =
      tpl.seatClass === 'VIP'
        ? trip.vipFare
        : tpl.seatClass === 'Business'
        ? trip.businessFare
        : trip.normalFare;
    return {
      id: `${trip.id}-${tpl.label}`,
      label: tpl.label,
      seatClass: tpl.seatClass,
      booked: bookedSet.has(tpl.label),
      row: tpl.row,
      col: tpl.col,
      price,
    };
  });
}

export interface PromoBannerSlide {
  id: string;
  headline: string;
  subline: string;
  badge: string;
  bgGradient: string;
  accentColor: string;
}

export const PROMO_SLIDES: PromoBannerSlide[] = [
  {
    id: 'slide-1',
    headline: 'Coast & Upcountry Express',
    subline: 'Daily luxury departures connecting Nairobi, Mombasa, Kisumu & Lamu',
    badge: 'DREAMLINE EXECUTIVE',
    bgGradient: 'from-[#F5B700] via-[#FFD147] to-[#D97706]',
    accentColor: '#7C2D12',
  },
  {
    id: 'slide-2',
    headline: 'The Home of Good Travel',
    subline: 'Earn Travler loyalty rewards every time you book online',
    badge: 'TRAVLER REWARDS',
    bgGradient: 'from-[#B91C1C] via-[#DC2626] to-[#991B1B]',
    accentColor: '#FEF2F2',
  },
  {
    id: 'slide-3',
    headline: 'VIP Sleeper & Recliner Fleet',
    subline: 'Complimentary Wi-Fi, 240V USB charging & extra legroom',
    badge: 'VIP CLASS',
    bgGradient: 'from-[#1E293B] via-[#334155] to-[#0F172A]',
    accentColor: '#F8FAFC',
  },
  {
    id: 'slide-4',
    headline: 'Instant M-Pesa Checkout',
    subline: 'Zero queues — receive your SMS & printable e-ticket in seconds',
    badge: 'POWERED BY VOLTIC',
    bgGradient: 'from-[#0F766E] via-[#0D9488] to-[#115E59]',
    accentColor: '#F0FDFA',
  },
  {
    id: 'slide-5',
    headline: 'Lamu & Malindi Coastal Link',
    subline: 'Direct coaches to Kilifi, Malindi, Witu, Mpeketoni & Mokowe',
    badge: 'COASTAL ROUTE',
    bgGradient: 'from-[#9A3412] via-[#C2410C] to-[#7C2D12]',
    accentColor: '#FFF7ED',
  },
];
