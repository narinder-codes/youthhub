export enum BookingType {
  Online = 1,
  Offline = 2,
}

export const BookingTypeLabels: { [key: number]: string } = {
  [BookingType.Online]: "Online",
  [BookingType.Offline]: "Offline",
};

export enum BookingStatus {
  PAYMENT_PENDING = 0,
  BOOKING_PLACED = 1,
  BOOKING_COMPLETED = 2,
  BOOKING_CANCELLED = 3,
}

export enum PaymentType {
  CARD = 1,
  CASH = 2,
  UPI = 3
}


export enum GotraStatus {
  INACTIVE = 0,
  ACTIVE = 1
}

export enum RashiStatus {
  INACTIVE = 0,
  ACTIVE = 1
}

export enum NakshatraStatus {
  INACTIVE = 0,
  ACTIVE = 1
}