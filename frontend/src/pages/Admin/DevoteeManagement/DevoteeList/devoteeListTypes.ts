import { DevoteeStatus } from "./devoteeListEnum";

export interface IDevotee {
  devoteeId: string;
  devoteeName: string;
  devoteeEmail: string;
  devoteeMobileNumber?: string;
  status: DevoteeStatus;
  nakshatra: number;
  rashi: number;
  gotra: number;
  password: string;
  invalidLoginAttempts: number;
  updatedBy: number;
  dateCreated: string;
  dateUpdated: string;
  passwordLastUpdated: string;
  lastLoggedIn: string;
}
