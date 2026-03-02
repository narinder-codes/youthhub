import { ApiResponse, get, post } from "../../../../api";
import { BookingStatus } from "../../ReceiptManagement/ReceiptList/receiptListEnum";

const notificationService = {
  createNotifications: async (payload: {
    notifiedTo: string[];
    notificationDescription: string;
    notificationPlatform: number[];
    isScheduled: boolean;
    scheduledTime: string;
  }): Promise<ApiResponse<any>> => {
    return await post(
      `/api/v1/admin/notifications/createNotification`,
      payload
    );
  },
  

  getSevaBookingList: async (
    pageSize: number,
    currentPage: number,
   
    searchFilter?: string,
    startDate?: string,
    endDate?: string,
    sevaId?: string,
    mobileNumber?: string,
    bookingType?: string
  ): Promise<ApiResponse<any>> => {
    const params = new URLSearchParams();
  
    params.append("currentPage", currentPage.toString());
    params.append("pageSize", pageSize.toString());
  
    if (searchFilter) params.append("searchFilter", searchFilter.toString());
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);
    if (sevaId) params.append("sevaId", sevaId);
    if (mobileNumber) params.append("mobileNumber", mobileNumber);
    if (bookingType) params.append("bookingType", bookingType);
  
    const queryString = params.toString() ? `?${params.toString()}` : "";
    
    return await get(`/api/v1/admin/sevaBookings/list${queryString}`, {});
  },
};

export default notificationService;
