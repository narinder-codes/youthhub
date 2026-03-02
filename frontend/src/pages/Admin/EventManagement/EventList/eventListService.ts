import { ApiResponse, post, get, patch } from "../../../../api";
import { EventStatus } from "./eventListEnum";

const eventListService = {
  getEvents: async (
    currentPage: number,
    pageSize: number,
    searchFilter: string
  ): Promise<ApiResponse<any>> => {
    const params = new URLSearchParams();
    params.append("currentPage", currentPage.toString());
    params.append("pageSize", pageSize.toString());
    params.append("searchFilter", searchFilter.toString());
    const queryString = params.toString() ? `?${params.toString()}` : "";

    return await get(`/api/v1/admin/events/list${queryString}`, {});
  },

  createEvent: async (values: any): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/events/create", values);
  },

  updateEvent: async (values: any): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/events/update", values);
  },

  getEventById: async (broadcastId: string): Promise<ApiResponse<any>> => {
    return await get(`/api/v1/admin/events/${broadcastId}`);
  },

  updateStatus: async (
    eventId: string,
    status: EventStatus
  ): Promise<ApiResponse<any>> => {
    return await patch("/api/v1/admin/events/updateStatus", {
      eventId,
      status,
    });
  },
};

export default eventListService;
