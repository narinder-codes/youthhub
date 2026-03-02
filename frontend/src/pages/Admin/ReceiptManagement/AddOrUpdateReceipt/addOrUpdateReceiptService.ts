import { ApiResponse, get, post, put } from "../../../../api";

const addOrUpdateReceiptService = {
  listGothtras: async (): Promise<ApiResponse<any>> => {
    return await get("/api/v1/devotee/master/listGotras");
  },
  listRashi: async (): Promise<ApiResponse<any>> => {
    return await get("/api/v1/devotee/master/listRashis");
  },
  listNakshtras: async (): Promise<ApiResponse<any>> => {
    return await get("/api/v1/devotee/master/listNakshatras");
  },
  addSevaBooking: async (values: any): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/sevaBookings/add", values);
  },
  updateSevaBooking: async (values: any): Promise<ApiResponse<any>> => {
    return await put("/api/v1/admin/sevaBookings/update", values);
  },
  getSevaBooking: async (bookingId?: string): Promise<ApiResponse<any>> => {
    return await get(`/api/v1/admin/sevaBookings/${bookingId}`);
  },

  getSevaDate: async (sevaId?: string): Promise<ApiResponse<any>> => {
    return await get(`/api/v1/admin/seva/${sevaId}/getSevaCronDates`);
  },

  listDevoteesData: async (searchFilter: string): Promise<ApiResponse<any>> => {
    const params = new URLSearchParams();
    params.append("searchFilter", searchFilter);
    const queryString = params.toString() ? `?${params.toString()}` : "";
    return await post(`/api/v1/admin/devotees/list${queryString}`, {});
  },

  saveAndPrintData: async (values: any): Promise<ApiResponse<any>> => {
    return await post(
      `/api/v1/admin/sevaBookings/bookings/export-pdf`,
      values,
      { responseType: "blob", timeout: 15000 }
    );
  },
};

export default addOrUpdateReceiptService;
