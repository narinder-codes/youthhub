import { SevaStatus } from "./sevaListEnum";

export interface AddOrUpdateSevaProps {
  setAddSevaPage: React.Dispatch<React.SetStateAction<boolean>>;
  sevaId: string | null;
}


export interface ISeva {sevaId: string;
  sevaName: string;
  sevaCategory: number;
  sevaPrice: number;
  sevaImageUrl: string;
  status: SevaStatus;
  sevaCron: string;
  sevaDescription: string;
  createdBy: number;
  updatedBy: number;
  dateCreated?: string;
  dateUpdated?: string;
}