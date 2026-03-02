import React, { useEffect, useState } from "react";
import { Column } from "../../../../../components/common/DataTable/commonDataTableTypes";
import CommonDataTable from "../../../../../components/common/DataTable/CommonDataTable";
import searchIcon from "../../../../../assets/search-icon.svg";
import filterIcon from "../../../../../assets/filter_alt.svg";
import { Text, Checkbox, Button, Title, Image } from "@mantine/core";
import devoteeListService from "../../../DevoteeManagement/DevoteeList/devoteeListService";
import { IDevotee } from "../../../DevoteeManagement/DevoteeList/devoteeListTypes";
import { LogLevel } from "../../../../../enums";
import { debounce } from "react-advanced-cropper";
import { useLogger } from "../../../../../hooks";
import moment from "moment";
import { useDisclosure } from "@mantine/hooks";
import notificationService from "../notificationService";
import { ISevaBooking } from "../../../ReceiptManagement/ReceiptList/receiptListTypes";
import FilterBy from "../../../ReceiptManagement/ReceiptList/FilterBy/FilterBy";
import CommonDrawer from "../../../../../components/common/Drawer/CommonDrawer";
import backArrow from "../../../../../assets/backArrow.svg";
import {
  BookingStatus,
  BookingTypeLabels,
} from "../../../ReceiptManagement/ReceiptList/receiptListEnum";

interface UserGroupProps {
  payload: any;
  setPayload: React.Dispatch<React.SetStateAction<any>>;
}

const UserGroup: React.FC<UserGroupProps> = ({ payload, setPayload }) => {
  const [opened, { open: openDrawer, close: closeDrawer }] =
    useDisclosure(false);
  const [selectAll, setSelectAll] = useState(false);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [bookings, setBookings] = useState<ISevaBooking[]>([]);
  const [devoteesCount, setDevoteesCount] = useState<number>(0);
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [filters, setFilters] = useState<any>(null);
  const [bookingsCount, setBookingsCount] = useState<number>(0);
  const [status, setStatus] = useState<string>();
  const pageSize = 10;


  const { log } = useLogger();

  const handleOpenDrawer = () => {
    console.log("Opening drawer"); 
    openDrawer();
  };

  const columns: Column[] = [
    { label: "Devotee Name", key: "devoteeName" },
    { label: "Mobile Number", key: "devoteeMobileNumber" },
    { label: "Email ID", key: "devoteeEmail" },
    { label: "Seva Name", key: "sevaName" },

    { label: "Pooja Date", key: "poojaDate" },
    { label: "", key: "checkbox" },
  ];

  const getSevaBookings = async (
    defaultPage?: number,
    dateRange?: { startDate: Date; endDate: Date }
  ) => {
    try {
      const formattedStartDate = dateRange?.startDate
        ? moment(dateRange.startDate).format("YYYY-MM-DD")
        : filters?.startDate
        ? moment(filters.startDate).format("YYYY-MM-DD")
        : undefined;
      const formattedEndDate = dateRange?.endDate
        ? moment(dateRange.endDate).format("YYYY-MM-DD")
        : filters?.endDate
        ? moment(filters.endDate).format("YYYY-MM-DD")
        : undefined;
  
      const response = await notificationService.getSevaBookingList(
        pageSize,
        defaultPage || currentPage,
        searchFilter,
        formattedStartDate,
        formattedEndDate,
        filters?.sevaId,
        filters?.mobileNumber,
        filters?.bookingType ? String(filters.bookingType) : undefined
      );
 
      const transformedBookings = response.data.data.bookings.map((booking: any) => ({
        ...booking,
        bookingType: BookingTypeLabels[booking.bookingType] || "Unknown",
      }));
  
      setBookings(transformedBookings);
      setBookingsCount(response.data.data.bookingsCount);
    } catch (error) {
      log(LogLevel.ERROR, "ReceiptList :: getSevaBookings", error);
    }
  };

  useEffect(() => {
    if (filters) {
      getSevaBookings(1);
    }
  }, [filters]);

  const handleApplyFilter = (newFilters: any) => {
    setFilters(newFilters);
  };

  useEffect(() => {
    getSevaBookings();
  }, [currentPage, searchFilter]);

  const closeSlider = () => {
    closeDrawer();
  };

  const handleSearch = (value: string) => {
    if (value.length > 3) {
      setSearchFilter(value);
    } else if (value.length === 0) {
      setSearchFilter("");
    }
  };

  const handleSelectRow = (devoteeId: number) => {
    setSelectedRows((prevSelectedRows: number[]) => {
      let updatedSelectedRows: number[];

      if (prevSelectedRows.includes(devoteeId)) {
        updatedSelectedRows = prevSelectedRows.filter((id) => id !== devoteeId);
      } else {
        updatedSelectedRows = [...prevSelectedRows, devoteeId];
      }

      console.log("Selected devotee IDs:", updatedSelectedRows);
      setPayload((prevPayload: any) => {
        const updatedPayload = {
          ...prevPayload,
          notifiedTo: updatedSelectedRows,
        };
        console.log("Updated payload:", updatedPayload);
        return updatedPayload;
      });

      return updatedSelectedRows;
    });
  };
  console.log(selectedRows, "kk");

  return (
    <>
      <div className="bg-white p-4 rounded-xl shadow-md mt-10">
        <Text className="font-medium text-2xl" size="lg" mb="md">
          Select User
        </Text>
        <div className="flex items-center mt-5 space-x-3">
          <div className="flex items-center border border-[#C2C2C2] rounded-full px-3 py-1 w-full">
            <input
              type="search"
              className="w-full outline-none"
              placeholder="Search for name/mobile number/seva booked/booking date"
              onChange={(e) => handleSearch(e.target.value)}
            />
            <img src={searchIcon} alt="search-icon" className="ml-2" />
          </div>
          <img
            src={filterIcon}
            onClick={openDrawer}
            alt="filter-icon"
            className="cursor-pointer"
          />
        </div>
        <CommonDataTable
          columns={columns}
          data={
            Array.isArray(bookings)
              ? bookings.map((booking: any) => ({
                  ...booking,
                  checkbox: (
                    <Checkbox
                      checked={payload.notifiedTo.includes(booking.devoteeId)}
                      onChange={() => handleSelectRow(booking.devoteeId)}
                      styles={{ input: { borderColor: "black" } }}
                    />
                  ),
                }))
              : []
          }
          totalCount={bookingsCount}
          renderActions={(row: any) => <></>}
          pageSize={pageSize}
          isPagination={true}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />

        <CommonDrawer
          opened={opened}
          onClose={closeSlider}
          title={
            <div className="flex items-center">
              <Image
                src={backArrow}
                alt="Back Arrow"
                className="w-5 h-5 pe-2 cursor-pointer"
                onClick={closeSlider}
              />
              <span style={{ fontSize: "1.68rem", fontWeight: "500" }}>
                Filter By
              </span>
            </div>
          }
          withCloseButton={false}
        >
          <FilterBy onApplyFilter={handleApplyFilter} />
        </CommonDrawer>
      </div>
    </>
  );
};

export default UserGroup;
