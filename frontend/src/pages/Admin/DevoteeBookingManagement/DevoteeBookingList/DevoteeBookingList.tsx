import React, { useCallback, useEffect, useState } from "react";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";
import { Column } from "../../../../components/common/DataTable/commonDataTableTypes";
import { Tooltip } from "@mantine/core";
import searchIcon from "../../../../assets/search-icon.svg";
import filterIcon from "../../../../assets/filterIcon.svg";
import { Tabs } from "@mantine/core";
import debounce from "lodash/debounce";
import { useNavigate } from "react-router-dom";

const DevoteeBookingList: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 10;
  const columns: Column[] = [
    { label: "Devotee Name", key: "name" },
    { label: "Mobile Number", key: "mobileNumber" },
    { label: "Seva Booked", key: "sevaBooked" },
    { label: "Booking Date", key: "bookingDate" },
    { label: "Total Price", key: "totalPrice" },
    { label: "Actions", key: "actions" },
  ];

  const data = [
    {
      name: "Rajesh1",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh2",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh3",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh4",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh5",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh6",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh7",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh8",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh9",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh10",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh11",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh12",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh13",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh14",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh15",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh16",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh17",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh18",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh19",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh20",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh21",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh22",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh23",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh24",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
    {
      name: "Rajesh25",
      mobileNumber: "123456789",
      sevaBooked: "Kumkuma Archana",
      bookingDate: "25th Sep, 2024",
      totalPrice: "$21",
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState(data);
  const navigate = useNavigate();

  const debouncedSearch = debounce((term) => {
    if (term.trim() === "") {
      setFilteredData(data);
    } else {
      const lowercasedTerm = term.toLowerCase();
      const filteredResults = data.filter(
        (item) =>
          item.name.toLowerCase().includes(lowercasedTerm) ||
          item.mobileNumber.includes(term)
      );
      setFilteredData(filteredResults);
    }
  }, 500);

  const handleSearchChange = (e: any) => {
    setSearchTerm(e.target.value);
    debouncedSearch(e.target.value);
  };

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, []);

  const openViewReceiptDetails = () => {
    navigate("/devotee-booking/view-receipt", {
      state: true,
    });
  };

  return (
    <div className="">
      <h5 className="font-[500] text-xl tracking-wide">Devotee Bookings</h5>

      <Tabs color="#990007" defaultValue="currentBookings" className="mt-4">
        <Tabs.List>
          <Tabs.Tab value="currentBookings" className="tracking-wide">
            Current Bookings
          </Tabs.Tab>
          <Tabs.Tab value="completedBookings">Completed Bookings</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="currentBookings">
          <div className="grid grid-cols-10 gap-5 mt-3 items-center">
            <div className="border border-[#C2C2C2] rounded-md p-2 flex items-center col-span-9">
              <img src={searchIcon} alt="search-icon" className="w-5" />
              <input
                type="search"
                className="w-full outline-none text-sm ps-3"
                placeholder="Search for name/ mobile number"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
            <Tooltip
              label="Filter"
              withArrow
              arrowPosition="center"
              color="#990007"
            >
              <img src={filterIcon} alt="Edit" className="cursor-pointer w-6" />
            </Tooltip>
          </div>
          <CommonDataTable
            columns={columns}
            data={filteredData}
            renderActions={(row) => (
              <div className="flex space-x-2">
                <button
                  type="button"
                  className="text-red-600 border-red-600 border rounded-md px-3 py-1 text-xs"
                  onClick={() => openViewReceiptDetails()}
                >
                  View
                </button>
              </div>
            )}
            pageSize={pageSize}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalCount={pageSize}
            isPagination={true}
          />
        </Tabs.Panel>

        <Tabs.Panel value="completedBookings">
          <div className="grid grid-cols-10 gap-5 mt-3 items-center">
            <div className="border border-[#C2C2C2] rounded-md p-2 flex items-center col-span-9">
              <img src={searchIcon} alt="search-icon" className="w-5" />
              <input
                type="search"
                className="w-full outline-none text-sm ps-3"
                placeholder="Search for name/ mobile number"
                value={searchTerm}
                onChange={handleSearchChange}
              />
            </div>
            <Tooltip
              label="Filter"
              withArrow
              arrowPosition="center"
              color="#990007"
            >
              <img src={filterIcon} alt="Edit" className="cursor-pointer w-6" />
            </Tooltip>
          </div>
          <CommonDataTable
            columns={columns}
            data={filteredData}
            renderActions={(row) => (
              <div className="flex space-x-2">
                <button
                  type="button"
                  className="text-red-600 border-red-600 border rounded-md px-3 py-1 text-xs"
                  onClick={() => openViewReceiptDetails()}
                >
                  View
                </button>
              </div>
            )}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalCount={pageSize}
            pageSize={pageSize}
            isPagination={true}
          />
        </Tabs.Panel>
      </Tabs>
    </div>
  );
};

export default DevoteeBookingList;
