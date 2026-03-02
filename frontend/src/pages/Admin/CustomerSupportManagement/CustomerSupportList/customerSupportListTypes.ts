import { SupportRequestStatus } from "./customerSupportListEnum";
export interface ISupportRequest {
  requestId: string;
  firstName: string;
  lastName: string;
  subject?: string;
  message: string;
  emailId: string;
  status: SupportRequestStatus;
  dateCreated: string;
  dateUpdated: string;
}