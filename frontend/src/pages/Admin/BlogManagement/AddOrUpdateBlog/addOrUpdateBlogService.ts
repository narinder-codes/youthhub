import { ApiResponse, post, get, put } from "../../../../api";

const addOrUpdateBlogService = {
    createBlog: async (values: FormData): Promise<ApiResponse<any>> => {
        return await post("/api/v1/admin/blogs/create", values);
    },
    updateBlog: async (values: FormData): Promise<ApiResponse<any>> => {
        return await put("/api/v1/admin/blogs/update", values);
    },
    getBlogById: async (blogId: number): Promise<ApiResponse<any>> => {
        return await get(`/api/v1/admin/blogs/${blogId}`);
    },
};

export default addOrUpdateBlogService;