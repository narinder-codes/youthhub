import { ApiResponse, get } from "../../../../api";

const receiptViewService = {
  getReceipt: async (bookingId: string): Promise<ApiResponse<any>> => {
    return await get(`/api/v1/admin/sevaBookings/${bookingId}`);
  },

  getdownloadReceipt: async (bookingId: string): Promise<ApiResponse<any>> => {
    return await 
    get(
      `/api/v1/admin/sevaBookings/bookings/${bookingId}/export-pdf`,
      { responseType:
         "blob" }
    );
  },
};

export default receiptViewService;
