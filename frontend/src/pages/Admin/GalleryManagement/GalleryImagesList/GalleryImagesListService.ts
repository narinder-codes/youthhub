import { ApiResponse, get, patch, post } from "../../../../api";
import { GalleryStatus } from "./galleryImagesListEnum";

export const galleryImagesListService = {
  listGallery: async (
    currentPage: number,
    pageSize: number
  ): Promise<ApiResponse<any>> => {
    const params = new URLSearchParams();
    params.append("currentPage", currentPage.toString());
    params.append("pageSize", pageSize.toString());
    const queryString = params.toString() ? `?${params.toString()}` : "";

    return await get(`/api/v1/admin/galleryImages/list${queryString}`, {});
  },

  updateGalleyStatus: async (
    gallery_image_id: number,
    status: GalleryStatus
  ): Promise<ApiResponse<any>> => {
    return await patch("/api/v1/admin/galleryImages/updateStatus", {
      gallery_image_id,
      status,
    });
  },
};
