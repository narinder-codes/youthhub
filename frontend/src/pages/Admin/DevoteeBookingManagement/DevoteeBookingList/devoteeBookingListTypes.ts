import { DevoteeBookingStatus } from "./devoteeBookingListEnum";

export interface IBooking {
  role_id: number;
  role_name: string;
  role_description: string;
  status: DevoteeBookingStatus;
}
