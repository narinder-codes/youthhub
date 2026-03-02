import {
  Button,
  Group,
  Select,
  Table,
  TextInput,
  Title,
  Image,
} from "@mantine/core";
import React, { useEffect, useState } from "react";
import backArrow from "../../../../assets/backArrow.svg";
import addOrUpdateReceiptService from "./addOrUpdateReceiptService";
import { LogLevel } from "../../../../enums";
import { useLogger } from "../../../../hooks";
import {
  AddOrUpdateSevaProps,
  IGotra,
  INakshatra,
  IRashi,
} from "../ReceiptList/receiptListTypes";
import { useForm } from "@mantine/form";
import * as Yup from "yup";
import { yupResolver } from "@mantine/form";
import { ISeva } from "../../SevaManagement/SevaList/sevaListTypes";
import sevaListService from "../../SevaManagement/SevaList/sevaListService";
import { DateInput } from "@mantine/dates";
import { useNavigate } from "react-router-dom";
import devoteeListService from "../../DevoteeManagement/DevoteeList/devoteeListService";

const AddOrUpdateReceipt: React.FC<AddOrUpdateSevaProps> = ({
  bookingId,
  userData,
  setAddSevaBookingPage,
  payLoad,
}) => {
  const [gotras, setGotras] = useState<IGotra[]>([]);
  const [rashis, setRashis] = useState<IRashi[]>([]);
  const [nakshtras, setNakshtras] = useState<INakshatra[]>([]);
  const [sevas, setSevas] = useState<ISeva[]>([]);
  const [selectedSeva, setSelectedSeva] = useState<string | null>(null);
  const [sevaDates, setSevaDates] = useState<Date[]>([]);
  const [sevaPrice, setSevaPrice] = useState<number | null>(null);
  const { log } = useLogger();
  const navigate = useNavigate();
  const [isPrinting, setIsPrinting] = useState(false);
  const [otherDevotees, setOtherDevotees] = useState<
    {
      id: string;
      devoteeName: string;
      nakshatra: number;
      gotra: string;
      rashi: number;
    }[]
  >([]);

  const handlePhoneNumberChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    try {
      const mobileNumber = event.target.value.trim();
      if (!/^\d*$/.test(mobileNumber)) {
        return;
      }

      if (mobileNumber.length > 10) {
        return;
      }
      form.setFieldValue("devoteeMobileNumber", mobileNumber);

      if (mobileNumber.length < 10) {
        const clearedValues = {
          devoteeName: "",
          devoteeEmail: "",
          devoteeMobileNumber: mobileNumber,
          devoteeAddress: "",
          gotra: "",
          nakshatra: null,
          rashi: null,
        };
        form.setValues(clearedValues);
        setOtherDevotees([]);
        return;
      }
      if (mobileNumber.length === 10) {
        const response = await addOrUpdateReceiptService.listDevoteesData(
          mobileNumber
        );
        const devotee = response?.data?.data?.devotees?.find(
          (d: any) => d.devoteeMobileNumber === mobileNumber
        );
        const updatedValues = devotee
          ? {
              devoteeName: devotee.devoteeName || "",
              devoteeEmail: devotee.devoteeEmail || "",
              devoteeMobileNumber: mobileNumber,
              devoteeAddress: devotee.devoteeAddress || "",
              gotra: devotee.gotra || "",
              nakshatra: devotee.nakshatraId?.toString() || null,
              rashi: devotee.rashiId?.toString() || null,
             
            }
          : {
              devoteeName: "",
              devoteeEmail: "",
              devoteeMobileNumber: mobileNumber,
              devoteeAddress: "",
              gotra: "",
              nakshatra: null,
              rashi: null,
            };

        form.setValues(updatedValues);
        log(LogLevel.INFO, "Updated main devotee values", { updatedValues });

        if (devotee?.otherDevoteeDetails?.length > 0) {
          const formattedOtherDevotees = devotee.otherDevoteeDetails.map(
            (od: any, index: number) => ({
              id: (index + 1).toString(),
              devoteeName: od.devoteeName,
              nakshatra: od.nakshatraId.toString(),
              rashi: od.rashiId.toString(),
              gotra: od.gotra,
            })
          );

          setOtherDevotees(formattedOtherDevotees);
        } else {
          setOtherDevotees([]);
          log(
            LogLevel.INFO,
            "No other devotees found, cleared otherDevotees array",
            { otherDevotees: [] }
          );
        }
      }
    } catch (error) {
      log(
        LogLevel.INFO,
        "AddOrUpdateReceipt :: handlePhoneNumberChange",
        error
      );
    }
  };

  const validationSchema = Yup.object().shape({
    devoteeName: Yup.string().required("Name is required"),
    devoteeEmail: Yup.string().email("Invalid email").nullable(),
    devoteeMobileNumber: Yup.string()
      .matches(/^\d{10}$/, "Mobile number must be 10 digits")
      .nullable(),
    devoteeAddress: Yup.string().required("Address is required"),
    gotra: Yup.string().nullable(),
    nakshatra: Yup.number().nullable(),
    rashi: Yup.number().nullable(),
    poojaDate: Yup.string()
      .matches(/^\d{4}-\d{2}-\d{2}$/, "Invalid Booking Date")
      .required("Booking date is required"),
  });

  const handleSevaChange = (value: string | null) => {
    const selectedValue = value ?? "";
    setSelectedSeva(selectedValue);
    form.setFieldValue("sevaId", selectedValue);
    if (value) {
      const selected = sevas.find((seva) => seva.sevaId === value);
      if (selected) {
        setSevaPrice(selected.sevaPrice);
      }
    }
  };

  const form = useForm({
    initialValues: {
      devoteeName: "",
      devoteeEmail: "",
      devoteeMobileNumber: "",
      devoteeAddress: "",
      gotra: null as string | null,
      nakshatra: null,
      rashi: null,
      sevaId: "",
      poojaDate: "",
      paymentType: null,
      totalPrice: null,
    },
    validate: yupResolver(validationSchema),
  });

  const handleAddDevotee = () => {
    const newDevotee = {
      id: (otherDevotees.length + 1).toString(),
      devoteeName: "",
      nakshatra: 0,
      rashi: 0,
      gotra: "",
    };
    setOtherDevotees((currentDevotees) => [...currentDevotees, newDevotee]);
  };

  const handleDeleteDevotee = (id: string) => {
    setOtherDevotees((currentDevotees) =>
      currentDevotees.filter((devotee) => devotee.id !== id)
    );
  };

  const fetchDropdownData = async () => {
    try {
      const [gotraRes, rashiRes, nakshtraRes] = await Promise.all([
        addOrUpdateReceiptService.listGothtras(),
        addOrUpdateReceiptService.listRashi(),
        addOrUpdateReceiptService.listNakshtras(),
      ]);

      setGotras(gotraRes.data.data || []);
      setRashis(rashiRes.data.data || []);
      setNakshtras(nakshtraRes.data.data || []);
    } catch (error) {
      log(LogLevel.INFO, "AddOrUpdateReceipt :: fetchDropdownData", error);
    }
  };

  const handlePrint = async (event: React.MouseEvent) => {
    event.preventDefault();

    try {
      const formValues = form.values;

      if (!formValues.sevaId) {
        return;
      }
      const printResponse = await addOrUpdateReceiptService.saveAndPrintData({
        ...formValues,
        totalPrice: sevaPrice,
        sevaId: formValues.sevaId,
        gotra: formValues.gotra ? formValues.gotra : "",
        nakshatra: formValues.nakshatra ? Number(formValues.nakshatra) : "",
        rashi: formValues.rashi ? Number(formValues.rashi) : "",
        paymentType: Number(formValues.paymentType),
        otherDevoteeDetails: otherDevotees.map(({ id, ...rest }) => rest),
      });

      if (printResponse.status === 200) {
        const blob = new Blob([printResponse.data], {
          type: "application/pdf",
        });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Seva_receipt.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);

        form.reset();
        setAddSevaBookingPage(false);
      }
    } catch (error) {
      log(LogLevel.ERROR, "AddOrUpdateReceipt :: handlePrint", error);
    }
  };

  const handleSubmit = async (values: {
    devoteeName: string;
    devoteeAddress: string;
    gotra: string | null;
    devoteeMobileNumber: string;
    devoteeEmail: string;
    nakshatra: number | null;
    rashi: number | null;
    paymentType: number | null;
    totalPrice: number | null;
    poojaDate: string;
    sevaId: string;
  }) => {
    try {
      const formattedPoojaDate = values.poojaDate;

      const payload = {
        ...values,
        poojaDate: formattedPoojaDate,
        gotra: values.gotra ? values.gotra : "",
        nakshatra: values.nakshatra ? Number(values.nakshatra) : " ",
        rashi: values.rashi ? Number(values.rashi) : "",
        paymentType: values.paymentType,
        totalPrice: sevaPrice,
        otherDevoteeDetails: otherDevotees.map(({ id, ...rest }) => rest),
      };
      console.log(values);

      if (bookingId) {
        const response = await addOrUpdateReceiptService.updateSevaBooking({
          bookingId,
          ...values,
          sevaId: userData.sevaId,
          gotra: values.gotra ? values.gotra : " ",
          nakshatra: values.nakshatra ? Number(values.nakshatra) : "",
          rashi: values.rashi ? Number(values.rashi) : "",
          paymentType: Number(values.paymentType),
          totalPrice: sevaPrice,

          otherDevoteeDetails: otherDevotees.map(({ id, ...rest }) => rest),
        });

        if (response.status === 200) {
          setAddSevaBookingPage(false);
          form.reset();
        }
      } else {
        const response = await addOrUpdateReceiptService.addSevaBooking({
          ...values,

          totalPrice: sevaPrice,
          sevaId: values.sevaId,
          gotra: values.gotra ? values.gotra : "",
          nakshatra: values.nakshatra ? Number(values.nakshatra) : "",
          rashi: values.rashi ? Number(values.rashi) : "",
          paymentType: Number(values.paymentType),
          otherDevoteeDetails: otherDevotees.map(({ id, ...rest }) => rest),
        });

        if (response.status === 200) {
          setAddSevaBookingPage(false);
        }
      }
    } catch (error) {
      log(LogLevel.INFO, "AddSevaBooking :: handleSubmit", error);
    }
  };

  const handleListSevaDate = async () => {
    try {
      if (!selectedSeva) return;
      const response = await addOrUpdateReceiptService.getSevaDate(
        selectedSeva
      );
      if (response.status === 200 && response.data?.data) {
        const dates = response.data.data.map((date: string) => new Date(date));
        setSevaDates(dates);
      }
    } catch (error) {
      log(LogLevel.INFO, "Sevalist :: handleListSevaDate", error);
    }
  };

  const handleGetBooking = async (bookingId?: string) => {
    try {
      const response = await addOrUpdateReceiptService.getSevaBooking(
        bookingId
      );
      if (response && response.data) {
        setSelectedSeva(response.data.data.sevaId.toString());
        setSevaDates([new Date(response.data.data.poojaDate)]);
        setSevaPrice(response.data.data.sevaPrice);

        form.setValues({
          poojaDate: response.data.data.poojaDate.toString(),
          devoteeName: response.data.data.devoteeName,
          devoteeMobileNumber: response.data.data.devoteeMobileNumber,
          devoteeEmail: response.data.data.devoteeEmail,
          gotra: response.data.data.gotra,
          nakshatra: response.data.data.nakshatraId?.toString() || null,
          rashi: response.data.data.rashiId?.toString() || null,
          paymentType: response.data.data.paymentType.toString(),
          totalPrice: response.data.data.totalPrice.toString(),
          devoteeAddress: response.data.data.devoteeAddress,
        });

        const devotee = response.data.data;
        if (devotee?.otherDevoteeDetails?.length > 0) {
          const formattedOtherDevotees = devotee.otherDevoteeDetails.map(
            (od: any, index: number) => ({
              id: (index + 1).toString(),
              devoteeName: od.devoteeName || "",
              nakshatra: od.nakshatraId?.toString(),
              rashi: od.rashiId?.toString(),
              gotra: od.gotra || "",
            })
          );

          setOtherDevotees(formattedOtherDevotees);
        } else {
          setOtherDevotees([]);
          log(
            LogLevel.INFO,
            "No other devotees found, cleared otherDevotees array",
            { otherDevotees: [] }
          );
        }
      }
    } catch (error) {
      log(LogLevel.INFO, "AddOrUpdateReceipt :: handleGetBooking", error);
    }
  };

  const handleListSevas = async () => {
    try {
      const response = await sevaListService.listActiveSevas();
      if (response && response.data) {
        setSevas(response.data.data);
      }
    } catch (error) {
      log(LogLevel.INFO, "AddOrUpdateReceipt :: handleGetBooking", error);
    }
  };

  useEffect(() => {
    fetchDropdownData();
    handleListSevas();
    if (bookingId) handleGetBooking(bookingId);
  }, []);

  useEffect(() => {
    handleListSevaDate();
  }, [selectedSeva]);

  useEffect(() => {
    form.setFieldValue("poojaDate", "");
  }, [form.values.sevaId]);

  return (
    <>
      <div className="p-4 mx-auto">
        <div className="flex flex-row items-center">
          <Image
            src={backArrow}
            alt="Back Arrow"
            className="w-4 h-4 mr-2 cursor-pointer"
            onClick={() => setAddSevaBookingPage(false)}
          />
          <h5 className="font-[500] text-2xl">
            {bookingId ? "Update Booking Details" : "Add Offline Booking"}
          </h5>
        </div>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <h3 className="text-xl font-semibold my-2">Devotee Details</h3>

          <div className="space-y-5">
            <div className="p-8 border border-gray-300 rounded-3xl space-y-4">
              <div className="flex justify-between flex-wrap gap-4 md:gap-0">
                <div className="flex flex-col items-start gap-2">
                  <label className="text-sm ">Phone Number*</label>
                  <TextInput
                    className="w-64"
                    placeholder="Enter Phone Number"
                    {...form.getInputProps("devoteeMobileNumber")}
                    error={form.errors.devoteeMobileNumber}
                    size="md"
                    onChange={handlePhoneNumberChange}
                  />
                </div>

                <div className="flex flex-col items-start gap-2 ">
                  <label className="text-sm">Devotee Name*</label>
                  <TextInput
                    placeholder="Enter Devotee Name"
                    required
                    className="w-64"
                    {...form.getInputProps("devoteeName")}
                    error={form.errors.devoteeName}
                    size="md"
                  />
                </div>
                <div className="flex flex-col items-start gap-2">
                  <label className="text-sm">Email Address</label>
                  <TextInput
                    placeholder="Enter Email"
                    className="w-64"
                    {...form.getInputProps("devoteeEmail")}
                    error={form.errors.devoteeEmail}
                    size="md"
                  />
                </div>
              </div>

              <div className="flex justify-between flex-wrap gap-4 md:gap-0">
                <div className="flex flex-col items-start gap-2">
                  <label className="text-sm">Address*</label>
                  <TextInput
                    placeholder="Enter Address"
                    className="flex-grow w-64"
                    {...form.getInputProps("devoteeAddress")}
                    error={form.errors.devoteeAddress}
                    size="md"
                  />
                </div>
                <div className="flex flex-col items-start  gap-2">
                  <label className="text-sm">Nakshatra</label>
                  <Select
                    className="w-64"
                    placeholder="Select Nakshatra"
                    searchable
                    data={nakshtras.map((nakshatra) => ({
                      value: nakshatra.nakshatra_id.toString(),
                      label: nakshatra.nakshatra_name,
                    }))}
                    {...form.getInputProps("nakshatra")}
                    size="md"
                  />
                </div>
                <div className="flex flex-col items-start gap-2">
                  <label className="text-sm">Rashi</label>
                  <Select
                    className="w-64"
                    placeholder="Select Rashi"
                    searchable
                    data={rashis.map((rashi) => ({
                      value: rashi.rashi_id.toString(),
                      label: rashi.rashi_name,
                    }))}
                    {...form.getInputProps("rashi")}
                    size="md"
                  />
                </div>
              </div>

              <div className="flex justify-between flex-wrap gap-4 md:gap-0">
                <div className="flex flex-col items-start gap-2">
                  <label className="text-sm">Gotra</label>
                  <div className="relative w-64">
                    <TextInput
                      className="w-64"
                      placeholder="Enter Gotra"
                      {...form.getInputProps("gotra")}
                      error={form.errors.gotra}
                      size="md"
                      list="gotra-list"
                    />
                    <datalist id="gotra-list">
                      {gotras.map(({ gotra_id, gotra_name }) => (
                        <option key={gotra_id} value={gotra_name} />
                      ))}
                    </datalist>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-2">
                  <label className="text-sm">Seva*</label>
                  <Select
                    className="w-64"
                    placeholder="Select Seva Items"
                    required
                    searchable
                    data={sevas.map((seva) => ({
                      value: seva.sevaId.toString(),
                      label: seva.sevaName,
                    }))}
                    {...form.getInputProps("sevaId")}
                    value={selectedSeva}
                    onChange={handleSevaChange}
                    size="md"
                  />
                </div>
                <div className="flex flex-col items-start gap-2">
                  <label className="text-sm">Seva Date*</label>
                  <DateInput
                    className="w-64"
                    {...form.getInputProps("poojaDate")}
                    error={form.errors.poojaDate}
                    placeholder="Select Booking Date"
                    value={
                      form.values.poojaDate
                        ? new Date(form.values.poojaDate)
                        : null
                    }
                    valueFormat="YYYY/MM/DD"
                    size="md"
                    onChange={(value) => {
                      if (value) {
                        const formattedDate = `${value.getFullYear()}-${String(
                          value.getMonth() + 1
                        ).padStart(2, "0")}-${String(value.getDate()).padStart(
                          2,
                          "0"
                        )}`;
                        form.setFieldValue("poojaDate", formattedDate);
                      }
                    }}
                    minDate={new Date()}
                    renderDay={(date) => {
                      const isAvailable = sevaDates.some(
                        (sevaDate) =>
                          sevaDate.toDateString() === date.toDateString()
                      );
                      return (
                        <div
                          style={{
                            pointerEvents: isAvailable ? "auto" : "none",
                            opacity: isAvailable ? 1 : 0.5,
                          }}
                        >
                          {date.getDate()}
                        </div>
                      );
                    }}
                  />
                </div>
              </div>

              <div className="flex justify-between flex-wrap gap-4 md:gap-0">
                <div className="flex flex-col items-start gap-2 w-1/2">
                  <label className="text-sm">Payment Mode*</label>
                  <Select
                    className="w-full md:w-5/6"
                    placeholder="Select Payment mode"
                    required
                    searchable
                    data={[
                      { value: "1", label: "CARD" },
                      { value: "2", label: "CASH" },
                      { value: "3", label: "UPI" },
                    ]}
                    {...form.getInputProps("paymentType")}
                  />
                </div>

                <div className="flex flex-col items-start gap-2 w-1/2">
                  <label className="text-sm">Total Price</label>
                  <Select
                    className="w-full md:w-5/6"
                    placeholder="Select Price"
                    required
                    data={
                      sevaPrice !== null
                        ? [
                            {
                              value: sevaPrice.toString(),
                              label: `₹ ${sevaPrice}`,
                            },
                          ]
                        : []
                    }
                    value={sevaPrice !== null ? sevaPrice.toString() : ""}
                    onChange={(value) => setSevaPrice(Number(value))}
                    size="md"
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex flex-col md:flex-row items-center md:items-center justify-center md:justify-between gap-4">
                <Title order={4}>Other Devotee Details</Title>
                <Button
                  variant="outline"
                  color="#990007"
                  radius="md"
                  onClick={handleAddDevotee}
                  className="md:ml-0 ml-[-10px] sm:whitespace-normal whitespace-nowrap sm:px-4 px-2 sm:min-w-fit min-w-max"
                >
                  + Add More Devotee
                </Button>
              </div>

              <div className="overflow-auto border border-gray-300 rounded-2xl">
                <Table
                  striped
                  highlightOnHover
                  className="rounded-2xl overflow-hidden"
                >
                  <thead className="bg-[#F5C1A3]">
                    <tr>
                      <th className="p-3 text-left">S.No</th>
                      <th className="p-3 text-left">Name</th>
                      <th className="p-3 text-left">Nakshatra</th>
                      <th className="p-3 text-left">Rashi</th>
                      <th className="p-3 text-left">Gotra</th>
                      <th className="p-3 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {otherDevotees.length > 0 &&
                      otherDevotees.map(
                        (devotee, index) =>
                          devotee && (
                            <tr key={devotee.id}>
                              <td className="p-3 text-center">{index + 1}</td>
                              <td className="p-3">
                                <TextInput
                                  placeholder="Enter Name"
                                  value={devotee.devoteeName}
                                  onChange={(e) => {
                                    const updatedDevotees = [...otherDevotees];
                                    updatedDevotees[index].devoteeName =
                                      e.target.value;
                                    setOtherDevotees(updatedDevotees);
                                  }}
                                />
                              </td>
                              <td className="p-3">
                                <Select
                                  className="flex-grow"
                                  placeholder="Nakshatra"
                                  searchable
                                  data={nakshtras.map((nakshatra) => ({
                                    value: nakshatra.nakshatra_id.toString(),
                                    label: nakshatra.nakshatra_name,
                                  }))}
                                  value={devotee.nakshatra?.toString() || null}
                                  onChange={(value) => {
                                    const updatedDevotees = [...otherDevotees];
                                    updatedDevotees[index].nakshatra = value
                                      ? Number(value)
                                      : 0;
                                    setOtherDevotees(updatedDevotees);
                                  }}
                                />
                              </td>
                              <td className="p-3">
                                <Select
                                  className="flex-grow"
                                  placeholder="Rashi"
                                  searchable
                                  data={rashis.map((rashi) => ({
                                    value: rashi.rashi_id.toString(),
                                    label: rashi.rashi_name,
                                  }))}
                                  value={devotee.rashi?.toString() || null}
                                  onChange={(value) => {
                                    const updatedDevotees = [...otherDevotees];
                                    updatedDevotees[index].rashi = value
                                      ? Number(value)
                                      : 0;
                                    setOtherDevotees(updatedDevotees);
                                  }}
                                />
                              </td>
                              <td className="p-3">
                                <TextInput
                                  className="flex-grow"
                                  placeholder="Gotra"
                                  value={devotee.gotra}
                                  error={form.errors.gotra}
                                  onChange={(e) => {
                                    const updatedDevotees = [...otherDevotees];
                                    updatedDevotees[index].gotra =
                                      e.target.value;
                                    setOtherDevotees(updatedDevotees);
                                  }}
                                  list="gotra-list"
                                />
                                <datalist id="gotra-list">
                                  {gotras.map(({ gotra_id, gotra_name }) => (
                                    <option key={gotra_id} value={gotra_name} />
                                  ))}
                                </datalist>
                              </td>

                              <td className="p-3">
                                {otherDevotees.length > 0 && (
                                  <button
                                    onClick={() =>
                                      handleDeleteDevotee(devotee.id)
                                    }
                                    className="text-red-500 hover:text-red-700"
                                  >
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className="h-5 w-5"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                      strokeWidth={2}
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M6 18L18 6M6 6l12 12"
                                      />
                                    </svg>
                                  </button>
                                )}
                              </td>
                            </tr>
                          )
                      )}
                  </tbody>
                </Table>
              </div>
            </div>
            <div className="w-full flex gap-4">
              <Button
                type="submit"
                variant="filled"
                color="#990007"
                radius="md"
                style={{ width: "70%" }}
              >
                {bookingId ? "Update Booking" : "Add Booking"}
              </Button>
              <Button
                type="button"
                variant="filled"
                color="#990007"
                radius="md"
                style={{ width: "30%" }}
                onClick={handlePrint}
              >
                Save & Print
              </Button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddOrUpdateReceipt;
