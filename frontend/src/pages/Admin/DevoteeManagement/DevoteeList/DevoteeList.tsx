import React, { useEffect, useState } from "react";
import { Column } from "../../../../components/common/DataTable/commonDataTableTypes";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";
import { Switch } from "@mantine/core";
import CommonDrawer from "../../../../components/common/Drawer/CommonDrawer";
import { IconX } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import AddOrUpdateDevotee from "../AddOrUpdateDevotee/AddOrUpdateDevotee";
import devoteeListService from "./devoteeListService";
import { LogLevel } from "../../../../enums";
import { useLogger } from "../../../../hooks";
import { DevoteeStatus } from "./devoteeListEnum";
import searchIcon from "../../../../assets/search-icon.svg";
import { IDevotee } from "./devoteeListTypes";
import { debounce } from "lodash";
import deleteIcon from "../../../../assets/User_List_Icons/delete.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileExport } from "@fortawesome/free-solid-svg-icons";
import moment from "moment";

const DevoteeList: React.FC = () => {
  const [opened, { open: openDrawer, close: closeDrawer }] =
    useDisclosure(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [devotees, setDevotees] = useState<IDevotee[]>([]);
  const [devoteesCount, setDevoteesCount] = useState<number>(0);
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [devoteeId, setDevoteeId] = useState<string>("");
  const [date, setDate] = useState<Date | null>(null);
  const pageSize = 10;
  const { log } = useLogger();

  const columns: Column[] = [
    { label: "Name", key: "devoteeName" },
    { label: "Mobile Number", key: "devoteeMobileNumber" },
    { label: "Email Address", key: "devoteeEmail" },
    { label: "Nakshatra ", key: "nakshatra" },
    { label: "Rashi", key: "rashi" },
    { label: "Gothra", key: "gotra" },
    { label: "Actions", key: "actions" },
  ];

  const ExportDevoteesHandler = async (value: any) => {
    try {
      const response = await devoteeListService.exportDevotee(
        date ? moment(date).format("YYYY-MM-DD") : undefined
      );
      const disposition = response.headers["content-disposition"];
      let filename = `Devotees_report_${
        date ? moment(date).format("YYYY-MM-DD") : moment().format("YYYY-MM-DD")
      }.xlsx`;
      if (disposition) {
        const filenameMatch = disposition.match(/filename="(.+)"/);
        if (filenameMatch && filenameMatch.length > 1) {
          filename = filenameMatch[1];
        }
      }

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      log(LogLevel.ERROR, "DevoteeList :: handleDownloadReport", error);
    }
  };

  const handleEdit = (devoteeId: string) => {
    openDrawer();
    setDevoteeId(devoteeId);
  };

  const handleListDevotee = async (defaultPage?: number) => {
    try {
      const response = await devoteeListService.listDevotees(
        defaultPage || currentPage,
        pageSize,
        searchFilter
      );
      log(LogLevel.INFO, "DevoteeList :: handleListDevotee", response.data);
      setDevotees(response.data.data.devotees);
      setDevoteesCount(response.data.data.devoteesCount);
    } catch (error) {
      log(LogLevel.ERROR, "DevoteeList :: handleListDevotee", error);
    }
  };

  const handleUpdateDevoteeStatus = async (
    devoteeId: string,
    status: DevoteeStatus
  ) => {
    try {
      const response = await devoteeListService.updateStatus(devoteeId, status);
      log(
        LogLevel.INFO,
        "DevoteeList :: handleUpdateDevoteeStatus",
        response.data
      );
      setDevotees((prevDevotees) => {
        if (status === DevoteeStatus.DELETED) {
          return prevDevotees.filter(
            (devotee) => devotee.devoteeId !== devoteeId
          );
        } else {
          return prevDevotees.map((devotee) =>
            devotee.devoteeId === devoteeId ? { ...devotee, status } : devotee
          );
        }
      });
      // handleListDevotee(1);
    } catch (error) {
      log(LogLevel.ERROR, "DevoteeList :: handleUpdateDevoteeStatus", error);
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

  useEffect(() => {
    handleListDevotee();
  }, [currentPage, searchFilter]);

  const closeSlider = () => {
    closeDrawer();
    setDevoteeId("");
    handleListDevotee(1);
  };

  return (
    <div>
      <CommonDrawer
        opened={opened}
        onClose={() => closeSlider()}
        closeButtonProps={{
          icon: <IconX size={20} stroke={2} />,
        }}
        title={"Update Devotee Details"}
      >
        <AddOrUpdateDevotee devoteeId={devoteeId} closeSlider={closeSlider} />
      </CommonDrawer>
      <div className="relative">
        <h1 className="text-2xl font-medium">Devotee List</h1>
        <div className="flex justify-between items-center py-2 mt-2">
          <div className="border border-[#C2C2C2] rounded-full px-3 py-2 flex items-center w-2/4 h-[42px]">
            <input
              type="search"
              className="w-full outline-none"
              placeholder="Search by name/mobile no."
              onChange={(e) => debouncedHandleSearch(e.target.value)}
            />
            <img src={searchIcon} alt="search-icon" className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-4">
            <div
              onClick={ExportDevoteesHandler}
              className="border border-[#C2C2C2] rounded-2xl p-3 py-10 flex flex-col items-center justify-center h-[48px]"
            >
              <FontAwesomeIcon
                icon={faFileExport}
                className="text-xl text-gray-600 mb-3 "
              />
              <p className="text-[#404040] font-medium"> Export Devotees</p>
            </div>
            <div className="border border-[#C2C2C2] rounded-2xl p-3 py-10 flex flex-col items-center justify-center h-[48px] bg-white">
              <p className="font-semibold text-2xl">{devoteesCount}</p>
              <p className="text-[#404040] font-medium">Total Devotees</p>
            </div>
          </div>
        </div>
      </div>

      <CommonDataTable
        columns={columns}
        data={devotees}
        totalCount={devoteesCount}
        renderActions={(row: any) => (
          <div className="flex space-x-2">
            <Switch
              key={row.devoteeId}
              size="xs"
              className="mt-1 cursor-pointer"
              checked={row.status !== DevoteeStatus.INACTIVE}
              onChange={() =>
                handleUpdateDevoteeStatus(
                  row.devoteeId,
                  row.status !== DevoteeStatus.INACTIVE
                    ? DevoteeStatus.INACTIVE
                    : DevoteeStatus.ACTIVE
                )
              }
            />
            {/* <img
              src={editIcon}
              alt="Edit"
              className="cursor-pointer"
              onClick={() => handleEdit(row.devoteeId)}
            /> */}
            <img
              src={deleteIcon}
              alt="Delete"
              className="cursor-pointer"
              onClick={() =>
                handleUpdateDevoteeStatus(row.devoteeId, DevoteeStatus.DELETED)
              }
            />
          </div>
        )}
        pageSize={pageSize}
        isPagination={true}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default DevoteeList;
