import React, { useEffect } from "react";
import { TextInput, Select, Button, Textarea } from "@mantine/core";
import { useForm, yupResolver } from "@mantine/form";
import broadcastValidations from "./addOrUpdateBroadcastValidation";
import broadcastListService from "../BroadcastList/broadcastListService";
import { LogLevel } from "../../../../enums";
import { useLogger } from "../../../../hooks";
import { AddOrUpdateBroadcastProps } from "./addOrUpdateBroadcastTypes";

const AddOrUpdateBroadcast: React.FC<AddOrUpdateBroadcastProps> = ({
  broadcastId,
  closeSlider,
}) => {
  const validationSchema = broadcastValidations.validateCreateBroadcast();

  const { log } = useLogger();
  const form = useForm({
    initialValues: {
      broadcastName: "",
      broadcastUrl: "",
      broadcastDescription: "",
    },
    validate: yupResolver(validationSchema),
  });

  const handleSubmit = async (values: {
    broadcastName: string;
    broadcastUrl: string;
    broadcastDescription: string;
  }) => {
    try {
      const formData = new FormData();
      formData.append("broadcastName", values.broadcastName);
      formData.append("broadcastUrl", values.broadcastUrl);
      formData.append("broadcastDescription", values.broadcastDescription);

      if (broadcastId) formData.append("broadcastId", broadcastId);

      const response = broadcastId
        ? await broadcastListService.updateBroadcast(formData)
        : await broadcastListService.createBroadcast(formData);

      if (response.status === 200) {
        closeSlider();
        form.reset();
      }
    } catch (error) {
      log(LogLevel.ERROR, "AddOrUpdateBroadcast :: handleSubmit", error);
    }
  };

  const handleGetBroadcast = async (broadcastId: string) => {
    try {
      const response = await broadcastListService.getBroadcast(broadcastId);
      log(LogLevel.INFO, "BroadcastList :: handleGetBroadcast", response.data);
      if (response.status === 200) {
        const { broadcastName, broadcastUrl, broadcastDescription } =
          response.data.data;
        form.setValues({
          broadcastName,
          broadcastUrl,
          broadcastDescription
        });
      }
    } catch (error) {
      log(LogLevel.ERROR, "AddOrUpdateBroadcast :: handleGetBroadcast", error);
    }
  };

  useEffect(() => {
    if (broadcastId) handleGetBroadcast(broadcastId);
  }, [broadcastId]);

  return (
    <>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <div className="mt-4">
          <div className="mb-6">
            <label className="text-base">Video Title*</label>
            <TextInput
              radius="md"
              placeholder="Enter Video Title"
              className="mt-2"
              error={form.errors.broadcastName}
              {...form.getInputProps("broadcastName")}
            />
          </div>

          <div className="mb-6">
            <label className="text-base">Video Link*</label>
            <TextInput
              radius="md"
              placeholder="Enter Video Link"
              className="mt-2"
              error={form.errors.broadcastUrl}
              {...form.getInputProps("broadcastUrl")}
            />
          </div>

          {/* <div className="mb-6">
            <label className="text-base">Status</label>
            <Select
              placeholder="Select Status"
              data={[
                { label: "Completed", value: "Completed" },
                { label: "In Progress", value: "In Progress" },
                { label: "Not yet started", value: "Not yet started" },
              ]}
              className="mt-2"
              
              {...form.getInputProps("status")}
            />
          </div> */}

          <div className="mb-6">
            <label className="text-base">Video Description*</label>
            <Textarea
              radius="md"
              placeholder="Enter Video Description"
              className="mt-2"
              rows={6}
              error={form.errors.broadcastDescription}
              {...form.getInputProps("broadcastDescription")}
            />
          </div>

          <div className="fixed bottom-5 w-[25.5rem] justify-center">
            <Button color="#990007" fullWidth type="submit">
              {broadcastId ? "Update Video" : "Add Video"}
            </Button>
          </div>
        </div>
      </form>
    </>
  );
};

export default AddOrUpdateBroadcast;
