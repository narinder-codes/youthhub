import React, { useEffect, useState } from "react";
import { Button, Switch } from "@mantine/core";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";
import { Column } from "../../../../components/common/DataTable/commonDataTableTypes";
import editIcon from "../../../../assets/User_List_Icons/edit.svg";
import deleteIcon from "../../../../assets/User_List_Icons/delete.svg";
import searchIcon from "../../../../assets/search-icon.svg";
import AddOrUpdateCategory from "../AddOrUpdateCategory/AddOrUpdateCategory";
import categoryListService from "./categoryListService";
import { debounce } from "lodash";
import { ICategory } from "./categoryListTypes";
import { useLogger } from "../../../../hooks";
import { LogLevel } from "../../../../enums";
import { CategoryStatus } from "./categoryListEnum";

const CategoryList: React.FC = () => {
  const [addCategoryPage, setAddCategoryPage] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [categoriesCount, setCategoriesCount] = useState<number>(0);
  const { log } = useLogger();
  const pageSize = 10;

  const columns: Column[] = [
    { label: "Name", key: "category_name", tag: "categoryName" },
    { label: "Description", key: "category_description", tag: "categoryDescription" },
    { label: "Actions", key: "actions", tag: "actions" },
  ];

  const handleToggle = async (categoryId: number, status: CategoryStatus) => {
    try {
      await categoryListService.updateCategoryStatus(categoryId, status);
      getCategories(1);
    } catch (error) {
      log(LogLevel.ERROR, "CategoryList :: HandleToggle", error);
    }
  };

  const handleEdit = (categoryId: number) => {
    setAddCategoryPage(true);
    setCategoryId(categoryId);
  };

  const getCategories = async (defaultPage?: number) => {
    try {
      const response = await categoryListService.listCategories(defaultPage || currentPage, pageSize, searchFilter);
      setCategories(response.data.data.categories);
      setCategoriesCount(response.data.data.categoriesCount);
      log(LogLevel.DEBUG, "CategoryList :: getCategories", response.data);
    } catch (error) {
      log(LogLevel.ERROR, "CategoryList :: getCategories", error);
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
    setAddCategoryPage(false);
    setCategoryId(null);
    getCategories(currentPage);
  };

  useEffect(() => {
    getCategories();
  }, [currentPage, searchFilter]);

  return (
    <>
      {addCategoryPage ? (
        <AddOrUpdateCategory
          close={handleClose}
          categoryId={categoryId}
          setAddSevaPage={setAddCategoryPage}
        />
      ) : (
        <>
          <h5 className="font-[500] text-2xl">Category Management</h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 mt-5">
            <div className="border border-[#C2C2C2] rounded-full px-3 py-1 flex items-center">
              <input
                type="search"
                className="w-full outline-none"
                placeholder="Search for Categories"
                onChange={(e) => debouncedHandleSearch(e.target.value)}
              />
              <img src={searchIcon} alt="search-icon" />
            </div>
            <div className="flex justify-end">
              <Button
                style={{ background: "#990007" }}
                onClick={() => setAddCategoryPage(true)}
              >
                Add Category
              </Button>
            </div>
          </div>
          <CommonDataTable
            columns={columns}
            data={categories}
            totalCount={categoriesCount}
            renderActions={(row: ICategory) => (
              <div className="flex space-x-4">
                <Switch
                  key={row.category_id}
                  size="xs"
                  className="mt-1 cursor-pointer"
                  checked={row.status === 1}
                  onChange={() =>
                    handleToggle(row.category_id, row.status === 1 ? 0 : 1)
                  }
                />
                <img
                  src={editIcon}
                  alt="Edit"
                  className="cursor-pointer"
                  onClick={() => handleEdit(row.category_id)}
                />
                <img
                  src={deleteIcon}
                  alt="Delete"
                  className="cursor-pointer"
                  onClick={() => handleToggle(row.category_id, 2)}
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

export default CategoryList;
