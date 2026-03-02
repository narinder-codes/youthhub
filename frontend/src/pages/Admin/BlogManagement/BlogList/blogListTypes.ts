import { BlogStatus } from "./blogListEnum";

export interface AddOrUpdateBlogProps {
  setAddBlogPage: React.Dispatch<React.SetStateAction<boolean>>;
  blogId: number | null;
}

export interface IBlog {
  blog_id: number;
  blog_title: string;
  blog_description: string;
  blog_image_url: string;
  created_by: number;
  updated_by: number;
  date_created: string;
  date_updated: string;
  status: BlogStatus;
}