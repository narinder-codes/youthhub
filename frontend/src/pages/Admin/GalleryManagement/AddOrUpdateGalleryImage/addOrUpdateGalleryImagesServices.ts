import { ApiResponse, get, post, put } from "../../../../api";

export const addOrUpdateGalleryImageService = {
    getGalleryImage: async (
      ImageId: number
    ): Promise<ApiResponse<any>> => {
      return await get(`/api/v1/admin/galleryImages/${ImageId}`);
    },
  addGalleryImage: async (formData: FormData): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/galleryImages/add", formData);
  },
  updateGalleryImage: async (formData: FormData): Promise<ApiResponse<any>> => {
    return await post("/api/v1/admin/galleryImages/update", formData);
  },
};
