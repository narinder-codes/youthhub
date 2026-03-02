import { ApiResponse, get, patch } from "../../../../api";
import { CategoryStatus } from "./categoryListEnum";


const categoryListService = {
    listCategories: async (currentPage: number, pageSize: number, searchFilter?: string): Promise<ApiResponse<any>> => {
        const params = new URLSearchParams();
        params.append("currentPage", currentPage.toString());
        params.append("pageSize", pageSize.toString());
        if (searchFilter) params.append("searchFilter", searchFilter.toString());
        const queryString = params.toString() ? `?${params.toString()}` : "";
        return await get(`/api/v1/admin/categories/listByPagination${queryString}`);
    },
    updateCategoryStatus: async (categoryId: number, status: CategoryStatus): Promise<ApiResponse<any>> => {
        return await patch("/api/v1/admin/categories/updateStatus", { category_id: categoryId, status });
    },
    listActiveCategories: async (): Promise<ApiResponse<any>> => {
        return await get(`/api/v1/admin/categories/listActive`);
    },
};

export default categoryListService;
