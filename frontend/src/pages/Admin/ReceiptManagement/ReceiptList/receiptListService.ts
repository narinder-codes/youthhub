import { start } from "repl";
import { ApiResponse, get, post, put } from "../../../../api";
import { BookingStatus } from "./receiptListEnum";

const receiptListService = {
  // sevaBookingList: async (
  //   currentPage: number,
  //   pageSize: number,
  //   searchQuery?: string
  // ): Promise<ApiResponse<any>> => {
  //   const payload = {
  //     page_size: pageSize,
  //     page_number: currentPage,
  //     search_query: searchQuery || undefined,
  //   };
  //   return await post("/api/v1/admin/sevaBookings/list", payload);
  // },

  getSevaBookingList: async (
    pageSize: number,
    currentPage: number,
    status?: BookingStatus | undefined,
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
  
    if (status) params.append("status", status.toString());
    if (searchFilter) params.append("searchFilter", searchFilter.toString());
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);
    if (sevaId) params.append("sevaId", sevaId);
    if (mobileNumber) params.append("mobileNumber", mobileNumber);
    if (bookingType) params.append("bookingType", bookingType);
  
    const queryString = params.toString() ? `?${params.toString()}` : "";
    
    return await get(`/api/v1/admin/sevaBookings/list${queryString}`, {});
  },
  

  updateSevaBookingStatus: async (
    bookingId: number
  ): Promise<ApiResponse<any>> => {
    return await put("/api/v1/admin/sevaBookings/update", {
      bookingId,
    });
  },

  // updateSevaBookingStatus: async (
  //   orderId: string,
  //   status: ReceiptStatus
  // ): Promise<ApiResponse<any>> => {
  //   return await post(`/api/v1/admin/sevaBookings/updateStatus`, {
  //     orderId: orderId,
  //     status,
  //   });
  // },

  getSevaBooking: async (orderId: number): Promise<ApiResponse<any>> => {
    return await get(`/api/v1/admin/sevaBookings/${orderId}`);
  },
  // addSevaBooking: async (
  //   devoteeName: string,
  //   devoteeEmail: string,
  //   devoteeMobile: string,
  //   devoteeAddress: string,
  //   devoteeGotra: any,
  //   devoteeRashi: string,
  //   devoteeNakshatra: string
  // ): Promise<ApiResponse<any>> => {
  //   return await post("/api/v1/admin/sevaBookings/add", {
  //     devoteeName: devoteeName,
  //     devoteeEmail: devoteeEmail,
  //     devoteeMobile: devoteeMobile,
  //     devoteeAddress: devoteeAddress,
  //     devoteeGotra: devoteeGotra,
  //     devoteeRashi: devoteeRashi,
  //     devoteeNakshatra: devoteeNakshatra,
  //   });
  // },

  addSevaBooking: async (values: any): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/sevaBookings/add", values);
  },
  // updateSevaBooking: async (
  //   orderId: number,
  //   devoteeName: string,
  //   devoteeEmail: string,
  //   devoteeMobile: string,
  //   devoteeAddress: string,
  //   devoteeGotra: string,
  //   devoteeRashi: string,
  //   devoteeNakshatra: string
  // ): Promise<ApiResponse<any>> => {
  //   return await post("/api/v1/admin/sevaBookings/update", {
  //     orderId: orderId,
  //     devoteeName: devoteeName,
  //     devoteeEmail: devoteeEmail,
  //     devoteeMobile: devoteeMobile,
  //     devoteeAddress: devoteeAddress,
  //     devoteeGotra: devoteeGotra,
  //     devoteeRashi: devoteeRashi,
  //     devoteeNakshatra: devoteeNakshatra,
  //   });
  // },

  updateSevaBooking: async (values: any): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/seva/update", values);
  },

  getSevaBookingReport: async (
    startDate?: string,
    endDate?: string,
    sevaId?: string,
    mobileNumber?: string,
    bookingType?: string
  ): Promise<ApiResponse<any>> => {
    const params = new URLSearchParams();
    if (startDate) params.append("startDate", startDate);
    if (endDate) params.append("endDate", endDate);
    if (sevaId) params.append("sevaId", sevaId);
    if (mobileNumber) params.append("mobileNumber", mobileNumber);
    if (bookingType) params.append("bookingType", bookingType);
    const queryString = params.toString() ? `?${params.toString()}` : "";
    return await get(
      `/api/v1/admin/sevaBookings/bookings/export-excel${queryString}`,
      { responseType: "blob" }
    );
  },
};

export default receiptListService;
