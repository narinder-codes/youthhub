import { MenuAccess } from "../../../../enums";
import {
  BookingStatus,
  BookingType,
  GotraStatus,
  NakshatraStatus,
  PaymentType,
  RashiStatus,
} from "./receiptListEnum";

export interface SevaBookingListProps {
  access: MenuAccess;
  handleUpdateSevaBooking: (orderid: number) => void;
}

export interface AddOrUpdateSevaProps {
  setAddSevaBookingPage: React.Dispatch<React.SetStateAction<boolean>>;
  bookingId: string | null;
  userData: any;
  payLoad: any;
}

export interface ISevaBooking {
  bookingId: string;
  devoteeId?: string;
  sevaName?: string;
  sevaId?: string;
  bookingType: BookingType;
  devoteeName: string;
  devoteeEmail: string;
  devoteeMobileNumber: string;
  devoteeAddress: string;
  gotra: number;
  rashi: number;
  nakshatra: number;
  status: BookingStatus;
  paymentType: number;
  dateCreated: string;
  dateUpdated: string;
  totalPrice: number;
  createdBy?: number;
  updatedBy?: number;
}

export interface IGotra {
  gotra_id: number;
  gotra_name: string;
  status: GotraStatus;
  dateCreated: string;
  dateUpdated: string;
}

export interface IRashi {
  rashi_id: number;
  rashi_name: string;
  status: RashiStatus;
  dateCreated: string;
  dateUpdated: string;
}

export interface INakshatra {
  nakshatra_id: number;
  nakshatra_name: string;
  status: NakshatraStatus;
  dateCreated: string;
  dateUpdated: string;
}
