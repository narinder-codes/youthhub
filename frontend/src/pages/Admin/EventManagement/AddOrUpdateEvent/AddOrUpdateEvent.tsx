import React, { useEffect, useState } from "react";
import { TextInput, Textarea, Button } from "@mantine/core";
import { DateInput } from "@mantine/dates";
import imagePlaceholder from "../../../../assets/images/image_placeholder.svg";
import ImageCropper from "../../../../components/common/ImageCropper/ImageCropper";
import { Dropzone } from "@mantine/dropzone";
import eventValidations from "./eventValidation";
import { useForm, yupResolver } from "@mantine/form";
import { format } from "date-fns";
import eventListService from "../EventList/eventListService";
import { useDisclosure } from "@mantine/hooks";

interface AddOrUpdateEventProps {
  eventId: string;
  closeSlider: () => void;
}

const AddOrUpdateEvent: React.FC<AddOrUpdateEventProps> = ({
  eventId,
  closeSlider,
}) => {
  const [image, setImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [showCropper, setShowCropper] = useState<boolean>(false);

  const validationSchema = eventValidations.validateCreateEvent();
  const form = useForm({
    initialValues: {
      file: null as string | null,
      eventName: "",
      eventDate: null as Date | null,
      eventDescription: "",
    },
    validate: yupResolver(validationSchema),
  });

  const getEventsById = async (eventId: string) => {
    try {
      const response = await eventListService.getEventById(eventId);
      if (response.status === 200) {
        const { eventName, eventDate, eventDescription, eventImageUrl } =
          response.data.data;
        const formattedEventDate = eventDate ? new Date(eventDate) : null;
        form.setValues({
          eventName,
          eventDate: formattedEventDate,
          eventDescription,
        });
        setImage(eventImageUrl);
      }
    } catch (error) {
      console.error("Error fetching event details:", error);
    }
  };

  useEffect(() => {
    if (eventId) getEventsById(eventId);
  }, [eventId]);

  const handleFileChange = (files: File[]) => {
    if (files.length > 0) {
      const selectedFile = files[0];
      if (selectedFile.size > 5 * 1024 * 1024) {
        setFileError("File size must be less than 5MB");
        return;
      }
      if (!["image/jpeg", "image/png"].includes(selectedFile.type)) {
        setFileError("Only JPEG and PNG formats are allowed");
        return;
      }
      setFile(selectedFile);
      setShowCropper(true);
    }
  };

  const handleSaveCroppedImage = (croppedFile: File) => {
    setFile(croppedFile);
    setImage(URL.createObjectURL(croppedFile));
    setShowCropper(false);
  };

  const formatDate = (date: Date | null) =>
    date ? format(date, "yyyy-MM-dd") : "";

  const handleSubmit = async (values: {
    file: string | null;
    eventName: string;
    eventDate: Date | null;
    eventDescription: string;
  }) => {
    try {
      if (eventId) {
        const formData = new FormData();
        formData.append("eventName", values.eventName);
        formData.append("eventDescription", values.eventDescription);
        if (file) formData.append("file", file);
        if (values.eventDate)
          formData.append("eventDate", formatDate(values.eventDate));
        if (eventId) formData.append("eventId", eventId);
        const response = await eventListService.updateEvent(formData);
        if (response.status === 200) {
          closeSlider();
          form.reset();
          setImage(null);
          setFile(null);
        }
      } else if (file) {
        const formData = new FormData();
        formData.append("eventName", values.eventName);
        formData.append("eventDescription", values.eventDescription);
        if (file) formData.append("file", file);
        if (values.eventDate)
          formData.append("eventDate", formatDate(values.eventDate));
        if (eventId) formData.append("eventId", eventId);
        const response = await eventListService.createEvent(formData);
        if (response.status === 200) {
          closeSlider();
          form.reset();
          setImage(null);
          setFile(null);
        }
      } else if (!file) {
        setFileError("Please upload an image");
      }
    } catch (error) {
      console.error("Error submitting event:", error);
    }
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <div className="border border-[#d9d9d9] h-60 flex flex-col items-center justify-center rounded-2xl">
        {image ? (
          <img src={image} alt="Uploaded" className="w-52 h-44" />
        ) : (
          <img src={imagePlaceholder} alt="Placeholder" className="w-20 h-20" />
        )}
        <Dropzone
          onDrop={handleFileChange}
          accept={["image/*", "application/pdf"]}
        >
          <div className="w-full h-full flex items-center justify-center">
            <p className="text-[#D05A15] text-sm underline decoration-[#D05A15] underline-offset-4 mt-2 cursor-pointer">
              Upload Event Image
            </p>
          </div>
          {fileError && !file && (
            <p className="text-red-500 text-sm mt-2">{fileError}</p>
          )}
        </Dropzone>
      </div>

      <div className="my-3">
        <label className="text-sm">Event Name</label>
        <TextInput
          radius="md"
          placeholder="Enter Event Name"
          error={form.errors.eventName}
          {...form.getInputProps("eventName")}
        />
      </div>

      <div>
        <label className="text-sm">Select Event Date</label>
        <DateInput
          minDate={new Date()}
          valueFormat="DD-MM-YYYY"
          placeholder="Select Event Date"
          error={form.errors.eventDate}
          {...form.getInputProps("eventDate")}
        />
      </div>

      <div className="my-3">
        <label className="text-sm">Event Description</label>
        <Textarea
          placeholder="Enter Event Description"
          rows={6}
          error={form.errors.eventDescription}
          {...form.getInputProps("eventDescription")}
        />
      </div>

      <Button color="#990007" fullWidth type="submit">
        {eventId ? "Update Event" : "Add Event"}
      </Button>

      <ImageCropper
        isOpen={showCropper}
        onClose={() => setShowCropper(false)}
        imageSrc={file ? URL.createObjectURL(file) : ""}
        onSave={handleSaveCroppedImage}
      />
    </form>
  );
};

export default AddOrUpdateEvent;
