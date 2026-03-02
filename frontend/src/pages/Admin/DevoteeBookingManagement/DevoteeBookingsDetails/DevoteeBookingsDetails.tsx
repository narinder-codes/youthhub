import React, { useState } from "react";
import backArrow from "../../../../assets/backArrow.svg";
import { useNavigate } from "react-router-dom";
import { Column } from "../../../../components/common/DataTable/commonDataTableTypes";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";

const DevoteeBookingsDetails: React.FC = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 10;
  const columns: Column[] = [
    { label: "Name", key: "name" },
    { label: "Nakshathra", key: "nakshathra" },
    { label: "Rashi", key: "rashi" },
    { label: "Gothra", key: "gothra" },
  ];

  const orderDetails = [
    {
      product: "Ashlesha Bali Pooja",
      date: "25th Sep, 2024",
      quantity: "x1",
      subtotal: "$500",
    },
    {
      product: "Kumkuma Archane - Vishnu",
      date: "28th Sep, 2024",
      quantity: "x1",
      subtotal: "$21",
    },
  ];

  const devoteeDetails = [
    {
      label: "First Name",
      value: "Rajesh",
    },
    {
      label: "Last Name",
      value: "Awasthi",
    },
    {
      label: "Nakshatra",
      value: "Pushya",
    },
    {
      label: "Rashi",
      value: "Karkata",
    },
    {
      label: "Gothra",
      value: "Gargeya",
    },
    {
      label: "Phone",
      value: "1234567890",
    },
    {
      label: "Email Address",
      value: "rajeshawasthi@gmail.com",
    },
  ];

  const billingDetails = [
    {
      label: "Town/City",
      value: "Sikanderpur",
    },
    {
      label: "State",
      value: "UP",
    },
    {
      label: "Country",
      value: "India",
    },
    {
      label: "Postcode",
      value: "201305",
    },
    {
      label: "Street Address",
      value: "Xavier, Tower, 5, 1304, GS Nagar",
    },
  ];

  const additionalDetails = [
    {
      Name: "Sunita",
      nakshathra: "Pushya",
      rashi: "Karkata",
      gothra: "Gargeya",
    },
    {
      Name: "Rohit",
      nakshathra: "Pushya",
      rashi: "Karkata",
      gothra: "Gargeya",
    },
  ];

  return (
    <div className="bg-[#FFF2E9] py-6 ps-4">
      <div className="flex items-center">
        <img
          src={backArrow}
          alt="backArrow"
          className="w-5 mr-3 cursor-pointer"
          onClick={() => navigate("/devotee-booking")}
        />
        <h5 className="font-medium text-xl tracking-wide">Booking Details</h5>
      </div>

      <div className="mx-10 mt-5">
        <span className="text-md tracking-wide">Order Details</span>
        <table className="table-auto w-full shadow-sm rounded-2xl p-5 mt-3 bg-white">
          <thead>
            <tr className="border-b text-sm">
              <th className="font-normal text-gray-500 py-2 text-left ps-6">
                Product
              </th>
              <th className="font-normal text-gray-500 py-2">Quantity</th>
              <th className="font-normal text-gray-500 py-2">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {orderDetails.map((item, index) => (
              <tr key={index} className="border-b text-sm">
                <td className="py-8 text-left ps-6">
                  <div className="flex flex-col">
                    <span>{item.product}</span>{" "}
                    <span className="text-xs text-gray-700">{item.date}</span>
                  </div>
                </td>
                <td className="py-8 text-center">{item.quantity}</td>
                <td className="py-8 text-center">{item.subtotal}</td>
              </tr>
            ))}
            <tr className="text-sm">
              <td className="py-8 text-center"> Subtotal(2 items) : $521</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="m-10">
        <span className="text-md tracking-wide">Devotee Details</span>
        <div className="shadow-sm rounded-2xl p-5 mt-3 bg-white text-sm">
          {devoteeDetails.map((item, index) => (
            <div key={index} className="py-2">
              {item.label} : {item.value}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-10">
        <span className="text-md tracking-wide">Booking Details</span>
        <div className="shadow-sm rounded-2xl p-5 mt-3 bg-white text-sm">
          {billingDetails.map((item, index) => (
            <div key={index} className="py-2">
              {item.label} : {item.value}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-10 mt-5">
        <span className="text-md tracking-wide">
          Additional Information of other Devotees
        </span>
        <CommonDataTable
          columns={columns}
          data={additionalDetails}
          renderActions={(row) => <></>}
          pageSize={pageSize}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalCount={pageSize}
          isPagination={false}
        />
      </div>
    </div>
  );
};

export default DevoteeBookingsDetails;
