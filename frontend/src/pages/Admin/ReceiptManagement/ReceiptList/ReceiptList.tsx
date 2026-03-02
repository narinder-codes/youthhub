import { Button, Image, Tabs } from "@mantine/core";
import React, { useEffect, useState } from "react";
import searchIcon from "../../../../assets/search-icon.svg";
import CommonDrawer from "../../../../components/common/Drawer/CommonDrawer";
import { Column } from "../../../../components/common/DataTable/commonDataTableTypes";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";
import { useNavigate } from "react-router-dom";
import receiptListService from "./receiptListService";
import { BookingStatus, BookingTypeLabels } from "./receiptListEnum";
import editIcon from "../../../../assets/User_List_Icons/edit.svg";
import filterIcon from "../../../../assets/filterIcon.svg";
import AddOrUpdateReceipt from "../AddOrUpdateReceipt/AddOrUpdateReceipt";
import { ISevaBooking } from "./receiptListTypes";
import { useLogger } from "../../../../hooks";
import { LogLevel } from "../../../../enums";
import { useDisclosure } from "@mantine/hooks";
import moment from "moment";
import backArrow from "../../../../assets/backArrow.svg";
import FilterBy from "./FilterBy/FilterBy";
import { debounce } from "lodash";
import { DateInput } from "@mantine/dates";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileExport } from "@fortawesome/free-solid-svg-icons";

const ReceiptList: React.FC = () => {
  const [opened, { open: openDrawer, close: closeDrawer }] =
    useDisclosure(false);
  const [addSevaBookingPage, setAddSevaBookingPage] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const navigate = useNavigate();
  const [userData, setUserData] = useState({});
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [bookings, setBookings] = useState<ISevaBooking[]>([]);
  const [bookingsCount, setBookingsCount] = useState<number>(0);
  const [status, setStatus] = useState<BookingStatus | undefined>();
  const [searchFilter, setSearchFilter] = useState<string>("");
  const { log } = useLogger();
  const pageSize = 9;
  const [filters, setFilters] = useState<any>(null);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [isDateFilterActive, setIsDateFilterActive] = useState<boolean>(false);

  const handleReceiptviewClick = async (row: any) => {
    navigate("/seva-receipt/view-receipt", {
      state: {
        data: row,
      },
    });
  };

  const closeSlider = () => {
    closeDrawer();
  };

  const columns: Column[] = [
    { label: "Seva Name", key: "sevaName" },
    { label: "Devotee Name", key: "devoteeName" },
    { label: "Mobile Number", key: "devoteeMobileNumber" },
    { label: "Booking By", key: "createdBy" },
    { label: "Booking Type", key: "bookingType" },
    { label: "Seva Date", key: "poojaDate" },
    { label: "Total Price", key: "totalPrice" },
    { label: "Actions", key: "actions" },
  ];

  const payLoad = {
    currentPage,
    pageSize,
  };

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
  
      const response = await receiptListService.getSevaBookingList(
        pageSize,
        defaultPage || currentPage,
        status,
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

  const handleDownloadReport = async () => {
    try {
      const reportStartDate = startDate ? moment(startDate).format("YYYY-MM-DD") : 
        filters?.startDate ? moment(filters.startDate).format("YYYY-MM-DD") : undefined;
      const reportEndDate = endDate ? moment(endDate).format("YYYY-MM-DD") : 
        filters?.endDate ? moment(filters.endDate).format("YYYY-MM-DD") : undefined;

      const response = await receiptListService.getSevaBookingReport(
        reportStartDate,
        reportEndDate,
        filters?.sevaId,
        filters?.mobileNumber,
        filters?.bookingType ? String(filters.bookingType) : undefined
      );

      const disposition = response.headers["content-disposition"];
      let filename =
        reportStartDate && reportEndDate
          ? `devotees_report_${reportStartDate}_to_${reportEndDate}.xlsx`
          : `devotees_report_${moment().format("YYYY-MM-DD")}.xlsx`;

      if (disposition) {
        const filenameMatch = disposition.match(/filename="(.+)"/);
        if (filenameMatch && filenameMatch.length > 1) {
          filename = filenameMatch[1];
        }
      }

      handleDownloadFile(response.data, filename);
    } catch (error) {
      console.error("Export error:", error);
      log(LogLevel.ERROR, "DevoteeList :: handleDownloadReport", error);
      alert("Failed to export data. Please try again.");
    }
  };

  const handleDownloadFile = (data: any, filename: string) => {
    const url = window.URL.createObjectURL(new Blob([data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  };

  const handleEdit = (rowData: any, bookingId: string) => {
    setAddSevaBookingPage(true);
    setBookingId(bookingId);
    setUserData(rowData);
  };

  const handleSearch = (value: string) => {
    if (value.length > 3) {
      setSearchFilter(value);
      setCurrentPage(1);
    } else if (value.length === 0) {
      setSearchFilter("");
      setCurrentPage(1);
    }
  };

  useEffect(() => {
    if (filters) {
      const dateRange =
        startDate && endDate ? { startDate, endDate } : undefined;
      getSevaBookings(1, dateRange);
    }
  }, [filters]);

  const handleApplyFilter = () => {
    if (!isDateFilterActive) {
      if (startDate && endDate) {
        setIsDateFilterActive(true);
        const updatedFilters = filters ? { ...filters, startDate, endDate } : { startDate, endDate };
        setFilters(updatedFilters);
        getSevaBookings(1, { startDate, endDate });
      }
    } else {
      setStartDate(null);
      setEndDate(null);
      setIsDateFilterActive(false);
      const { startDate, endDate, ...remainingFilters } = filters || {};
      setFilters(remainingFilters);
      
      getSevaBookings(1);
    }
  };

  const handleFilterByApply = (filterData: any) => {
    const newFilters = {
      ...filterData,
      ...(isDateFilterActive && startDate && endDate
        ? {
            startDate,
            endDate,
          }
        : {}),
    };
    setFilters(newFilters);
  };

  const debouncedHandleSearch = debounce(handleSearch, 300);

  useEffect(() => {
    getSevaBookings();
  }, [currentPage, searchFilter]);

  const handleClose = () => {
    setAddSevaBookingPage(false);
    setBookingId(null);
    getSevaBookings(currentPage);
  };

  useEffect(() => {
    if (status !== undefined) {
      setCurrentPage(1);
      getSevaBookings(1);
    } else {
      getSevaBookings(currentPage);
    }
  }, [status]);

  return (
    <>
      {addSevaBookingPage ? (
        <AddOrUpdateReceipt
          setAddSevaBookingPage={() => handleClose()}
          bookingId={bookingId}
          userData={userData}
          payLoad={payLoad}
        />
      ) : (
        <>
          <div>
            <h5 className="font-[500] text-2xl">Seva Receipt</h5>
            <Tabs color="#990007" defaultValue="current" className="mt-4">
              <div className="w-full flex flex-col sm:flex-row sm:justify-between">
                <Tabs.List className="w-full sm:w-auto">
                  <Tabs.Tab
                    onClick={() => setStatus(undefined)}
                    value="current"
                  >
                    Upcoming Bookings
                  </Tabs.Tab>
                  <Tabs.Tab
                    onClick={() => setStatus(BookingStatus.BOOKING_COMPLETED)}
                    value="completed"
                  >
                    Completed Bookings
                  </Tabs.Tab>
                </Tabs.List>
                <div className="flex flex-col sm:flex-row items-center gap-4 mt-2 sm:mt-0 md:ml-auto md:mr-4">
                  <DateInput
                    placeholder="Start Date"
                    value={startDate}
                    onChange={setStartDate}
                    maxDate={new Date()}
                    className="px-3 py-2 rounded-md w-full sm:w-auto"
                  />
                  <DateInput
                    placeholder="End Date"
                    value={endDate}
                    onChange={setEndDate}
                    maxDate={new Date()}
                    className="px-3 py-2 rounded-md w-full sm:w-auto"
                  />
                  <Button
                    style={{ background: "#990007" }}
                    onClick={handleApplyFilter}
                  >
                    {isDateFilterActive ? "Remove Filter" : "Apply"}
                  </Button>
                </div>
                <Button
                  style={{ background: "#990007" }}
                  onClick={() => setAddSevaBookingPage(true)}
                  className="mt-2 sm:mt-0 md:mt-2"
                >
                  + Add Offline Booking
                </Button>
              </div>

              <div className="flex justify-between items-center mt-5 gap-4">
                <div className="border border-[#C2C2C2] rounded px-3 py-1 flex items-center w-full">
                  <input
                    type="search"
                    className="w-full outline-none"
                    placeholder="Search by devotee name/ Mobile number "
                    onChange={(e) => debouncedHandleSearch(e.target.value)}
                  />
                  <img src={searchIcon} alt="search-icon" />
                </div>
                <div
                  onClick={handleDownloadReport}
                  className="border border-gray-300 rounded-md p-2 flex items-center justify-center cursor-pointer hover:bg-gray-100 w-full sm:w-auto"
                >
                  <FontAwesomeIcon
                    icon={faFileExport}
                    className="text-2xl text-gray-600"
                  />
                  <p className="text-[#404040] font-medium whitespace-nowrap">
                    Export Bookings
                  </p>
                </div>
                <img
                  src={filterIcon}
                  alt=""
                  className="cursor-pointer"
                  onClick={openDrawer}
                />
              </div>

              <Tabs.Panel value="current">
                <CommonDataTable
                  columns={columns}
                  data={bookings}
                  totalCount={bookingsCount}
                  renderActions={(row: any) => (
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        color="#990007"
                        size="compact-sm"
                        radius="md"
                        style={{ width: "5rem" }}
                        onClick={() => handleReceiptviewClick(row)}
                      >
                        View
                      </Button>
                      <img
                        src={editIcon}
                        alt="Edit"
                        className="cursor-pointer"
                        onClick={() => handleEdit(row, row.bookingId)}
                      />
                    </div>
                  )}
                  pageSize={pageSize}
                  isPagination={true}
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                />
              </Tabs.Panel>

              <Tabs.Panel value="completed">
                <CommonDataTable
                  columns={columns}
                  data={bookings}
                  totalCount={bookingsCount}
                  renderActions={(row: any) => (
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        color="#990007"
                        size="compact-sm"
                        radius="md"
                        style={{ width: "6rem" }}
                      >
                        Completed
                      </Button>
                    </div>
                  )}
                  pageSize={pageSize}
                  isPagination={true}
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                />
              </Tabs.Panel>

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
                <FilterBy onApplyFilter={handleFilterByApply} />
              </CommonDrawer>
            </Tabs>
          </div>
        </>
      )}
    </>
  );
};

export default ReceiptList;