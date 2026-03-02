import React, { useEffect, useState } from "react";
import { TextInput, Button, Select } from "@mantine/core";
import { DateInput } from "@mantine/dates";
import { ISeva } from "../../../SevaManagement/SevaList/sevaListTypes";
import sevaListService from "../../../SevaManagement/SevaList/sevaListService";
import { BookingType, BookingTypeLabels } from "../receiptListEnum";

const FilterBy: React.FC<{ onApplyFilter: (data: any) => void }> = ({
  onApplyFilter,
}) => {
  const [sevas, setSevas] = useState<ISeva[]>([]);
  const [selectedSeva, setSelectedSeva] = useState<string | null>(null);
  const [mobileNumber, setMobileNumber] = useState("");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [bookingType, setBookingType] = useState<string | null>(null);

  const handleListSevas = async () => {
    try {
      const response = await sevaListService.listActiveSevas();

      if (response && response.data) {
        setSevas(response.data.data);
      }
    } catch (error) {
      console.log("error");
    }
  };

  useEffect(() => {
    handleListSevas();
  }, []);

  const filterData = () => {
    const data = {
      sevaId: selectedSeva,
      mobileNumber: mobileNumber,
      startDate: startDate,
      endDate: endDate,
      bookingType: bookingType ,
    };
    console.log(data);
    onApplyFilter(data);
  };

  const handleClearFilter = () => {
    setSelectedSeva(null);
    setMobileNumber("");
    setStartDate(null);
    setEndDate(null);
    setBookingType(null);
    onApplyFilter({});
  };

  return (
    <form className="mt-2">
      <div className="mb-6">
        <label className="text-sm">Seva</label>
        <Select
          className="w-full"
          placeholder="Select Seva Items"
          required
          searchable
          value={selectedSeva}
          onChange={setSelectedSeva}
          data={sevas.map((seva) => ({
            value: seva.sevaId.toString(),
            label: seva.sevaName,
          }))}
        />
      </div>
      <div className="mb-6">
        <label className="text-sm">Mobile Number</label>
        <TextInput
          radius="md"
          placeholder="Enter Mobile Number"
          className="mt-2 w-full"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.currentTarget.value)}
        />
      </div>
      <div className="mb-6">
        <label className="text-sm">Seva Start Date</label>
        <DateInput
         
          valueFormat="DD-MM-YYYY"
          placeholder="Select Date"
          className="mt-2 w-full"
          value={startDate}
          onChange={setStartDate}
        />
      </div>
      <div className="mb-6">
        <label className="text-sm">Seva End Date</label>
        <DateInput
          
          valueFormat="DD-MM-YYYY"
          placeholder="Select Date"
          className="mt-2 w-full"
          value={endDate}
          onChange={setEndDate}
        />
      </div>
      <div className="mb-6">
        <label className="text-sm">Booking Type</label>
        <Select
          className="w-full"
          placeholder="Booking Type"
          required
          searchable
          data={[
            { value: BookingType.Online.toString(), label: BookingTypeLabels[BookingType.Online] },
            { value: BookingType.Offline.toString(), label: BookingTypeLabels[BookingType.Offline] },
          ]}
          value={bookingType}
          onChange={setBookingType}
          
        />
      </div>
      <div className="fixed bottom-5 w-[25.5rem] flex flex-col">
        <Button
          onClick={() => filterData()}
          type="button"
          color="#990007"
          fullWidth
          className="mt-5"
        >
          Apply Filter
        </Button>
        <Button
          onClick={handleClearFilter}
          type="button"
          color="#990007"
          fullWidth
          className="mt-5"
        >
          Clear Filter
        </Button>
      </div>
    </form>
  );
};

export default FilterBy;