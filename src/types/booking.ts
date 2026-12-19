export type TripType = 'one-way' | 'round-trip';

export type SeatClass = 'VIP' | 'Business' | 'Normal';

export type ActiveTab = 'home' | 'print-ticket' | 'help' | 'account';

export type AppScreen = 'home' | 'results' | 'passenger-info' | 'print-ticket' | 'help' | 'account';

export type DepartureWindow = 'all' | 'morning' | 'afternoon' | 'evening';

export interface SearchQuery {
  tripType: TripType;
  from: string;
  to: string;
  travelDate: string; // YYYY-MM-DD
  returnDate: string; // YYYY-MM-DD
  boardingPoint?: string;
  droppingPoint?: string;
}

export interface SeatDefinition {
  id: string;
  label: string;
  seatClass: SeatClass;
  booked: boolean;
  row: number;
  col: 'L1' | 'L2' | 'R1' | 'R2';
  price: number;
}

export interface BusTrip {
  id: string;
  routeCode: string;
  from: string;
  to: string;
  departureTime: string;
  departurePeriod: 'morning' | 'afternoon' | 'evening';
  arrivalTime: string;
  duration: string;
  coachName: string;
  rating: number;
  vipFare: number;
  businessFare: number;
  normalFare: number;
  seatsLeft: number;
  isHighway: boolean;
  boardingPoints: string[];
  droppingPoints: string[];
  bookedSeatLabels: string[];
  amenities: string[];
}

export interface PassengerDetail {
  seatLabel: string;
  seatClass: SeatClass;
  price: number;
  fullName: string;
  idOrPassport: string;
  nationality: string;
  age: string;
  gender: 'Female' | 'Male';
}

export interface ContactDetail {
  email: string;
  countryCode: string;
  phoneNumber: string;
}

export interface BookingRecord {
  bookingRef: string;
  createdAt: string;
  trip: BusTrip;
  tripType?: TripType;
  travelDate: string;
  returnDate?: string;
  boardingPoint: string;
  droppingPoint: string;
  luggageAllowance?: string;
  medicalNeeds?: string;
  passengers: PassengerDetail[];
  contact: ContactDetail;
  totalAmount: number;
  paymentMethod: 'M-Pesa' | 'Card' | 'WhatsApp';
  status: 'Confirmed' | 'Cancelled';
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  idNumber: string;
  signedIn: boolean;
}
