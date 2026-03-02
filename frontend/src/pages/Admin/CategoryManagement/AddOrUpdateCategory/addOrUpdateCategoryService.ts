import { ApiResponse, post, get, put } from "../../../../api";

const addOrUpdateCategoryService = {
    addCategory: async (categoryName: string, categoryDescription: string): Promise<ApiResponse<any>> => {
        return await post("/api/v1/admin/categories/add", { category_name: categoryName, category_description: categoryDescription });
    },
    updateCategory: async (categoryId: number, categoryName: string, categoryDescription: string): Promise<ApiResponse<any>> => {
        return await put("/api/v1/admin/categories/update", { category_id: categoryId, category_name: categoryName, category_description: categoryDescription });
    },
    getCategory: async (categoryId: number): Promise<ApiResponse<any>> => {
        return await get(`/api/v1/admin/categories/${categoryId}`);
    }
};

export default addOrUpdateCategoryService;