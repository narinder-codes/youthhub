import React, { useEffect } from "react";
import { TextInput, Button } from "@mantine/core";
import { useLogger } from "../../../../hooks";
import { LogLevel } from "../../../../enums";
import devoteeListService from "../DevoteeList/devoteeListService";
import { AddOrUpdateDevoteeProps } from "./addOrUpdateDevoteeTypes";
import { useForm } from "@mantine/form";

const AddOrUpdateDevotee: React.FC<AddOrUpdateDevoteeProps> = ({
  devoteeId,
  closeSlider,
}) => {
  const { log } = useLogger();

  const form = useForm({
    initialValues: {
      devoteeName: "",
      devoteeMobileNumber: "",
      devoteeEmail: "",
      nakshatra: "",
      rashi: "",
      gotra: "",
    },
    // Add validation schema if needed
  });

  const handleGetDevotee = async (devoteeId: string) => {
    try {
      const response = await devoteeListService.getDevotee(devoteeId);
      log(LogLevel.INFO, "AddOrUpdateDevotee :: handleGetDevotee", response.data);

      if (response.status === 200 && response.data.data.length > 0) {
        const devoteeData = response.data.data[0]; 
        form.setValues({
          devoteeName: devoteeData.devoteeName || "",
          devoteeMobileNumber: devoteeData.devoteeMobileNumber || "",
          devoteeEmail: devoteeData.devoteeEmail || "",
          nakshatra: devoteeData.nakshatra || "",
          rashi: devoteeData.rashi || "",
          gotra: devoteeData.gotra || "",
        });
      }
    } catch (error) {
      log(LogLevel.ERROR, "AddOrUpdateDevotee :: handleGetDevotee", error);
    }
  };

  useEffect(() => {
    if (devoteeId) handleGetDevotee(devoteeId);
  }, [devoteeId]);

  return (
    <>
      <div className="mb-6">
        <label className="text-base">Name</label>
        <TextInput
          radius="md"
          placeholder="Enter Name"
          className="mt-2"
          {...form.getInputProps("devoteeName")}
        />
      </div>
      <div className="mb-6">
        <label className="text-base">Mobile Number</label>
        <TextInput
          radius="md"
          placeholder="Enter Mobile Number"
          className="mt-2"
          {...form.getInputProps("devoteeMobileNumber")}
        />
      </div>
      <div className="mb-6">
        <label className="text-base">Email Id</label>
        <TextInput
          radius="md"
          placeholder="Enter Email Id"
          className="mt-2"
          {...form.getInputProps("devoteeEmail")}
        />
      </div>
      <div className="mb-6">
        <label className="text-base">Nakshatra</label>
        <TextInput
          radius="md"
          placeholder="Enter Nakshatra"
          className="mt-2"
          {...form.getInputProps("nakshatra")}
        />
      </div>
      <div className="mb-6">
        <label className="text-base">Rashi</label>
        <TextInput
          radius="md"
          placeholder="Enter Rashi"
          className="mt-2"
          {...form.getInputProps("rashi")}
        />
      </div>
      <div className="mb-6">
        <label className="text-base">Gotra</label>
        <TextInput
          radius="md"
          placeholder="Enter Gotra"
          className="mt-2"
          {...form.getInputProps("gotra")}
        />
      </div>

      <div className="fixed bottom-5 w-[25.5rem] justify-center">
        <Button color="#990007" className="" fullWidth>
          Update Details
        </Button>
      </div>
    </>
  );
};

export default AddOrUpdateDevotee;
