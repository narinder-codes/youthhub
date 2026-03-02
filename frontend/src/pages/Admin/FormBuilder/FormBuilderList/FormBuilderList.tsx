import React, { forwardRef, useEffect, useRef, useState } from "react";
import CommonDrawer from "../../../../components/common/Drawer/CommonDrawer";
import { IconX } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import { useLogger, useToast } from "../../../../hooks";
import { debounce } from "lodash";
import { Button, Tooltip } from "@mantine/core";
import editIcon from "../../../../assets/User_List_Icons/edit.svg";
import deleteIcon from "../../../../assets/User_List_Icons/delete.svg";
import searchIcon from "../../../../assets/search-icon.svg";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";
import { Column } from "../../../../components/common/DataTable/commonDataTableTypes";
import AddOrUpdateFormBuilder from "../AddOrUpdateFormBuilder/AddOrUpdateFormBuilder";
import { LogLevel, ToastType } from "../../../../enums";
import formBuilderService from "../AddOrUpdateFormBuilder/formBuilderService";
import { FormBuilderStatus } from "./FormBuildersListEnum";

const FormBuilderList = forwardRef<{
  refresh: () => void;
}>(() => {
  const [opened, { open: openDrawer, close: closeDrawer }] =
    useDisclosure(false);
  const [listFormBuilders, setListFormBuilders] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [formBuilderCount, setFormBuilderCount] = useState<number>(0);
  const [projectId, setProjectId] = useState<string>("");
  const { showToast } = useToast();

  const pageSize = 10;
  const { log } = useLogger();

  const columns: Column[] = [
    { label: "Project Name", key: "formName" },
    { label: "Date", key: "dateUpdated" },
    { label: "Actions", key: "actions" },
  ];

  const handleUpdateFormBuilderStatus = async (
    projectId: number,
    status: FormBuilderStatus,
  ) => {
    try {
      log(
        LogLevel.INFO,
        "FormBuilderList :: handleUpdateFormBuilderStatus",
        {},
      );
      const response = await formBuilderService.updateFormBuilderStatus(
        projectId,
        status,
      );

      if (response.status === 200) {
        handleListFormBuilders();
        showToast(
          "Form Builder deleted successfully",
          "Success",
          ToastType.SUCCESS,
        );
      }
    } catch (error) {
      log(
        LogLevel.ERROR,
        "FormBuilderList :: handleUpdateFormBuilderStatus :: Error",
        error,
      );
    }
  };

  const handleEditFormBuilder = async (projectId: string) => {
    setProjectId(projectId);
    openDrawer();
  };

  const closeSlider = () => {
    closeDrawer();
    setProjectId("");
    handleListFormBuilders();
  };

  const handleSearch = (value: string) => {
    if (value.length > 3) {
      setSearchQuery(value);
    } else if (value.length === 0) {
      setSearchQuery("");
    }
  };

  const debouncedHandleSearch = debounce(handleSearch, 300);

  const handleListFormBuilders = async () => {
    try {
      log(LogLevel.INFO, "FormBuilderList :: handleListFormBuilders", {});
      const response = await formBuilderService.listFormBuilders({
        pagesize: pageSize,
        currentPage: currentPage,
        searchFilter: searchQuery,
      });
      if (response.status === 200) {
        const udatedFormBuilderListData = response.data.data.formBuilders.map(
          (formBuilderData: any) => ({
            ...formBuilderData,
            dateUpdated: formBuilderData?.dateUpdated
              ?.split("T")[0]
              ?.split("-")
              ?.reverse()
              ?.join("-"),
          }),
        );

        setListFormBuilders(udatedFormBuilderListData);
        setFormBuilderCount(response.data.data.formBuildersCount);
      }
    } catch (error) {
      log(
        LogLevel.ERROR,
        "FormBuilderList :: handleListFormBuilders :: Error",
        error,
      );
    }
  };

  useEffect(() => {
    handleListFormBuilders();
  }, [currentPage, searchQuery]);

  console.log("listFormBuilders", listFormBuilders);

  return (
    <div className="">
      <CommonDrawer
        opened={opened}
        onClose={() => closeSlider()}
        closeButtonProps={{
          icon: <IconX size={20} stroke={2} />,
        }}
        title={projectId ? "Update Form" : "Add Form"}
      >
        <AddOrUpdateFormBuilder projectId={projectId} close={closeSlider} />
      </CommonDrawer>
      <h5 className="font-[500] text-2xl">Form Management</h5>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 mt-5">
        <div className="border border-[#C2C2C2] rounded-full px-3 py-1 flex items-center">
          <input
            type="search"
            className="w-full outline-none"
            placeholder="Search for forms"
            onChange={(e) => debouncedHandleSearch(e.target.value)}
          />
          <img src={searchIcon} alt="search-icon" />
        </div>
        <div className="flex justify-end">
          <Button style={{ background: "#0000FF" }} onClick={openDrawer}>
            Add Form
          </Button>
        </div>
      </div>
      <CommonDataTable
        columns={columns}
        data={listFormBuilders}
        totalCount={formBuilderCount}
        renderActions={(formBuilder: any) => (
          <div className="flex space-x-2">
            <Tooltip
              label="Edit"
              withArrow
              arrowPosition="center"
              color="#0000FF"
            >
              <img
                src={editIcon}
                alt="Edit"
                className="cursor-pointer"
                onClick={() => handleEditFormBuilder(formBuilder.projectId)}
              />
            </Tooltip>
            <Tooltip
              label="Delete"
              withArrow
              arrowPosition="center"
              color="#0000FF"
            >
              <img
                src={deleteIcon}
                alt="Delete"
                className="cursor-pointer"
                onClick={() =>
                  handleUpdateFormBuilderStatus(
                    formBuilder.projectId,
                    FormBuilderStatus.DELETED,
                  )
                }
              />
            </Tooltip>
          </div>
        )}
        pageSize={pageSize}
        isPagination={true}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
});

export default FormBuilderList;
