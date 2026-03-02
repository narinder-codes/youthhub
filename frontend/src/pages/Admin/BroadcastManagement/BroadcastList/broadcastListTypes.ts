import { BroadcastStatus, } from "./broadcastListEnum";

export interface IBroadcast {
  broadcastId: string;
  broadcastUrl: string;
  broadcastName: string;
  broadcastDescription: string;
  dateCreated: string;
  dateUpdated: string;
  status: BroadcastStatus;
  createdBy: number | undefined;
  updatedBy: number | undefined;
}