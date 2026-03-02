import { EventStatus } from "./eventListEnum";

export interface IEvent {
  eventId: string;
  eventImageUrl: string;
  eventName: string;
  eventDescription: string;
  eventDate: string;
  dateCreated: string;
  dateUpdated: string;
  status: EventStatus;
  createdBy: number | undefined;
  updatedBy: number | undefined;
}