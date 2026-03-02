import React, { useEffect, useState } from "react";
import { Button, Switch } from "@mantine/core";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";
import { Column } from "../../../../components/common/DataTable/commonDataTableTypes";
import editIcon from "../../../../assets/User_List_Icons/edit.svg";
import deleteIcon from "../../../../assets/User_List_Icons/delete.svg";
import searchIcon from "../../../../assets/search-icon.svg";
import AddOrUpdateBlog from "../AddOrUpdateBlog/AddOrUpdateBlog";
import blogsListService from "./blogListService";
import { debounce } from "lodash";
import { IBlog } from "./blogListTypes";
import { useLogger } from "../../../../hooks";
import { LogLevel } from "../../../../enums";
import { BlogStatus } from "./blogListEnum";

const BlogList: React.FC = () => {
  const [addBlogPage, setAddBlogPage] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [blogId, setBlogId] = useState<number | null>(null);
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [blogs, setBlogs] = useState<IBlog[]>([]);
  const [blogsCount, setBlogsCount] = useState<number>(0);
  const { log } = useLogger();
  const pageSize = 6;
  const [optimisticStatus, setOptimisticStatus] = useState<{
    [key: number]: BlogStatus;
  }>({});

  console.log(blogs, "blogslist");
  

  const columns: Column[] = [
    { label: "Title", key: "blog_title", tag: "blogTitle" },
    { label: "Image", key: "blog_image_url", tag: "imageUrl" },
    { label: "Description", key: "blog_description", tag: "blogDescription" },
    { label: "Actions", key: "actions", tag: "actions" },
  ];

  const handleToggle = async (blog_id: number, status: BlogStatus) => {
    try {
      await blogsListService.updateStatus(blog_id, status);
     

      setBlogs((prevBlogs) => {
        if (status === BlogStatus.DELETED) {
          return prevBlogs.filter((blog) => blog.blog_id !== blog_id);
        } else {
          return prevBlogs.map((blog) =>
            blog.blog_id === blog_id ? { ...blog, status } : blog
          );
        }
      });
    } catch (error) {
      log(LogLevel.ERROR, "BlogList :: HandleToggle", error);
    }
  };

  const handleEdit = (blogId: number) => {
    setAddBlogPage(true);
    setBlogId(blogId);
  };

  const getBlogs = async (defaultPage?: number) => {
    try {
      const response = await blogsListService.getBlogs(
        defaultPage || currentPage,
        pageSize,
        searchFilter
      );
      setBlogs(response.data.data.blogs);
      setBlogsCount(response.data.data.blogsCount);
      log(LogLevel.DEBUG, "BlogList :: getBlogs", response.data);
    } catch (error) {
      log(LogLevel.ERROR, "BlogList :: getBlogs", error);
    }
  };

  const handleSearch = (value: string) => {
    if (value.length > 3) {
      setSearchFilter(value);
    } else if (value.length === 0) {
      setSearchFilter("");
    }
  };

  const debouncedHandleSearch = debounce(handleSearch, 300);

  const handleClose = () => {
    setAddBlogPage(false);
    setBlogId(null);
    getBlogs(currentPage);
  };

  useEffect(() => {
    getBlogs();
  }, [currentPage, searchFilter]);

  return (
    <>
      {addBlogPage ? (
        <AddOrUpdateBlog setAddBlogPage={() => handleClose()} blogId={blogId} />
      ) : (
        <>
          <h5 className="font-[500] text-2xl">Blog Management</h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 mt-5">
            <div className="border border-[#C2C2C2] rounded-full px-3 py-1 flex items-center ">
              <input
                type="search"
                className="w-full outline-none"
                placeholder="Search for Blog"
                // value={searchFilter}
                onChange={(e) => debouncedHandleSearch(e.target.value)}
              />
              <img src={searchIcon} alt="search-icon" />
            </div>
            <div className="flex justify-end">
              <Button
                style={{ background: "#990007" }}
                onClick={() => setAddBlogPage(true)}
              >
                Add Blog
              </Button>
            </div>
          </div>
          <CommonDataTable
            columns={columns}
            data={blogs}
            totalCount={blogsCount}
            renderActions={(row: IBlog) => (
              <div className="flex space-x-4">
                <Switch
                  key={row.blog_id}
                  size="xs"
                  className="mt-1 cursor-pointer"
                  checked={row.status === 1}
                  onChange={() =>
                    handleToggle(row.blog_id, row.status === 1 ? 0 : 1)
                  }
                />
                <img
                  src={editIcon}
                  alt="Edit"
                  className="cursor-pointer"
                  onClick={() => handleEdit(row.blog_id)}
                />

                <img
                  src={deleteIcon}
                  alt="Delete"
                  className="cursor-pointer"
                  onClick={() => handleToggle(row.blog_id, 2)}
                />
              </div>
            )}
            pageSize={pageSize}
            isPagination={true}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </>
      )}
    </>
  );
};

export default BlogList;
