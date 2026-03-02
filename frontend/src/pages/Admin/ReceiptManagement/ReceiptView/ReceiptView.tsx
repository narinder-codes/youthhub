import { ApiResponse, get } from "../../../../api";
import { Card, Divider, Group, Title, Text, Table, Image } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import React, { useEffect, useState } from "react";
import backArrow from "../../../../assets/backArrow.svg";
import { useNavigate, useLocation } from "react-router-dom";
import { Column } from "../../../../components/common/DataTable/commonDataTableTypes";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";
import receiptViewService from "./receiptViewService";
import { useLogger } from "../../../../hooks";
import { LogLevel } from "../../../../enums";
import { IreceiptDetails } from "./receiptViewTypes";

const ReceiptView: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [bookingsCount, setBookingsCount] = useState<number>(0);
  const [bookings, setBookings] = useState();
  const [viewReceiptDetails, setViewReceiptDetails] =
    useState<IreceiptDetails | null>(null);
  const [otherDevoteeDetails, setOtherDevoteeDetails] = useState([]);
  const navigate = useNavigate();
  const { log } = useLogger();

  const pageSize = 9;
  const location = useLocation();

  const { state } = location;
  const { bookingId } = state.data;

  const getSevaReceiptViewById = async (bookingId: string) => {
    try {
      const response = await receiptViewService.getReceipt(bookingId);
      const receiptDetails = response.data.data;

      console.log(receiptDetails, "receiptDetails chjeck ");
      

      setOtherDevoteeDetails(response.data.data.otherDevoteeDetails);
      setViewReceiptDetails(receiptDetails);

      log(LogLevel.INFO, receiptDetails, "Fetched receipt details");
    } catch (error) {
      log(LogLevel.ERROR, "Failed to fetch receipt details");
    }
  };

  useEffect(() => {
    getSevaReceiptViewById(bookingId);
  }, [bookingId]);

  const columns: Column[] = [
    { label: "Name", key: "devoteeName" },
    { label: "Nakshathra", key: "nakshatra" },
    { label: "Rashi", key: "rashi" },
    { label: "Gothra", key: "gotra" },
  ];

  const paymentTypeMap: Record<number, string> = {
    1: "CARD",
    2: "CASH",
    3: "UPI",
  };

  const downloadSevaReciept = async (bookingId: string) => {
    try {
      const response = await receiptViewService.getdownloadReceipt(bookingId);
      log(LogLevel.INFO, "Fetched receipt details", response.data);
      const binaryData = response?.data;
      if (!binaryData) {
        log(LogLevel.ERROR, "No data received for the receipt");
        return;
      }
      const blob = new Blob([binaryData], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Seva_receipt.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
      log(LogLevel.INFO, "Receipt downloaded successfully");
    } catch (error) {
      log(LogLevel.ERROR, "Failed to fetch or download receipt details", error);
    }
  };

  return (
    <>
      <div className="p-4 mx-auto bg-orange-100">
        <div className="flex justify-between">
          <div className="flex items-center w-full max-w-md mb-4">
            <Image
              src={backArrow}
              alt="Back Arrow"
              className="w-4 h-4 mr-2 cursor-pointer"
              onClick={() => navigate("/seva-bookings")}
            />
            <h5 className="font-[500] text-2xl">Booking Details</h5>
          </div>
          <div>
            <button
              onClick={() => downloadSevaReciept(bookingId)}
              className="bg-[#990007] text-white rounded-lg px-5 py-2 text-sm"
            >
              Download PDF
            </button>
          </div>
        </div>

        <h3 className="text-md font-semibold mt-6 mb-3">Order Details</h3>
        <Card
          shadow="sm"
          radius="md"
          className="w-full max-w-md md:max-w-lg lg:max-w-xl bg-white"
        >
          <Table className="w-full">
            <thead>
              <tr>
                <th className="text-left text-gray-500 font-medium">Product</th>
                <th className="text-left text-gray-500 font-medium">
                  Quantity
                </th>
                <th className="text-left text-gray-500 font-medium">Total</th>
              </tr>
              <tr>
                <th colSpan={3}>
                  <hr className="border-gray-300 w-full my-4" />
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2">
                  <Text size="sm" className="text-gray-900">
                    {viewReceiptDetails?.sevaName}
                  </Text>
                  <Text size="xs" className="text-gray-500">
                    {viewReceiptDetails?.bookingDate}
                  </Text>
                </td>
                <td className="py-2 text-gray-900 font-semibold">x1</td>
                <td className="py-2 text-gray-900 font-semibold">
                  {viewReceiptDetails?.sevaPrice}
                </td>
              </tr>
              <tr>
                <td colSpan={3}>
                  <hr className="border-gray-300 my-4" />
                </td>
              </tr>
              <tr>
                <td
                  colSpan={2}
                  className="text-right font-medium text-gray-800"
                >
                  Total:
                </td>
                <td className="text-right text-gray-900 font-semibold">
                  {viewReceiptDetails?.totalPrice}
                </td>
              </tr>
            </tbody>
          </Table>
        </Card>
        <h3 className="text-md font-semibold mt-8 mb-3">Devotee Details</h3>
        <Card shadow="sm" radius="md" className="w-full max-w-xl mb-4 p-4">
          <div className="flex mb-2">
            <Text className="text-gray-800 font-medium w-32">Devotee Name</Text>
            <Text className="text-gray-800">
              <span className="mx-2">:</span> {viewReceiptDetails?.devoteeName}
            </Text>
          </div>
          <div className="flex mb-2">
            <Text className="text-gray-800 font-medium w-32">Nakshatra</Text>
            <Text className="text-gray-800">
              <span className="mx-2">:</span> {viewReceiptDetails?.nakshatra}
            </Text>
          </div>
          <div className="flex mb-2">
            <Text className="text-gray-800 font-medium w-32">Rashi</Text>
            <Text className="text-gray-800">
              {" "}
              <span className="mx-2">:</span> {viewReceiptDetails?.rashi}
            </Text>
          </div>
          <div className="flex mb-2">
            <Text className="text-gray-800 font-medium w-32">Gothra</Text>
            <Text className="text-gray-800">
              {" "}
              <span className="mx-2">:</span> {viewReceiptDetails?.gotra}
            </Text>
          </div>
          <div className="flex mb-2">
            <Text className="text-gray-800 font-medium w-32">Phone</Text>
            <Text className="text-gray-800">
              <span className="mx-2">:</span>{" "}
              {viewReceiptDetails?.devoteeMobileNumber}
            </Text>
          </div>
          <div className="flex mb-2">
            <Text className="text-gray-800 font-medium w-32">Email</Text>
            <Text className="text-gray-800">
              <span className="mx-2">:</span> {viewReceiptDetails?.devoteeEmail}
            </Text>
          </div>
          <div className="flex mb-2">
            <Text className="text-gray-800 font-medium w-32">Address</Text>
            <Text className="text-gray-800">
              <span className="mx-2">:</span>{" "}
              {viewReceiptDetails?.devoteeAddress}
            </Text>
          </div>
          <div className="flex mb-2">
            <Text className="text-gray-800 font-medium w-32">Booking Type</Text>
            <Text className="text-gray-800">
              <span className="mx-2">:</span>{" "}
              {typeof viewReceiptDetails?.bookingType === "number"
                ? paymentTypeMap[viewReceiptDetails.bookingType] || "Unknown"
                : "N/A"}
            </Text>
          </div>
        </Card>

        <div className="mt-8">
          <h1 className="text-md font-semibold mt-6 mb-3">
            Additional Information of other Devotees
          </h1>
          <CommonDataTable
            columns={columns}
            data={otherDevoteeDetails}
            totalCount={bookingsCount}
            renderActions={(row: any) => <div className="flex space-x-2"></div>}
            pageSize={pageSize}
            isPagination={true}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </div>
      </div>
    </>
  );
};

export default ReceiptView;
