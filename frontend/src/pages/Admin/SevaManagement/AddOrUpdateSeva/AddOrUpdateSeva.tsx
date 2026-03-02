import React, { useEffect, useState } from "react";
import { TextInput, Textarea, Select, Button, Image } from "@mantine/core";
import imagePlaceholder from "../../../../assets/images/image_placeholder.svg";
import ImageCropper from "../../../../components/common/ImageCropper/ImageCropper";
import { Dropzone } from "@mantine/dropzone";
import { AddOrUpdateSevaProps } from "../SevaList/sevaListTypes";
import { useForm, yupResolver } from "@mantine/form";
import sevaListService from "../SevaList/sevaListService";
import { ICategory } from "../../CategoryManagement/CategoryList/categoryListTypes";
import { useLogger } from "../../../../hooks";
import categoryListService from "../../CategoryManagement/CategoryList/categoryListService";
import { LogLevel } from "../../../../enums";
import Scheduler from "material-ui-cron";
import sevaValidations from "./addOrUpdateSevaValidation";
import { MdArrowBack } from "react-icons/md";
import "./AddOrUpdateSeva.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
const AddOrUpdateSeva: React.FC<AddOrUpdateSevaProps> = ({
  setAddSevaPage,
  sevaId,
}) => {
  const [image, setImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [showCropper, setShowCropper] = useState<boolean>(false);
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [cronExp, setCronExp] = React.useState("0 0 * * *");
  const [cronError, setCronError] = React.useState("");
  const { log } = useLogger();

  const validationSchema = sevaValidations.validateCreateSeva();
  const form = useForm({
    initialValues: {
      sevaName: "",
      sevaCategory: null,
      sevaPrice: "",
      sevaImage: null as string | null,
      sevaCron: "",
      sevaDescription: "",
    },
    validate: yupResolver(validationSchema),
  });

  const handleFileChange = (files: File[]) => {
    if (files && files.length > 0) {
      const selectedFile = files[0];
      setFile(selectedFile);
      setShowCropper(true);
    }
  };

  const handleSaveCroppedImage = (croppedFile: File) => {
    setFile(croppedFile);
    const croppedUrl = URL.createObjectURL(croppedFile);
    setImage(croppedUrl);
    setShowCropper(false);
  };

  const handleSubmit = async (values: {
    sevaImage: string | null;
    sevaName: string;
    sevaCategory: number | null;
    sevaPrice: string;
    sevaCron: string;
    sevaDescription: string;
  }) => {
    try {
      if (!sevaId && !file) {
        setFileError("Please upload an image");
        return;
      }

      if (sevaId) {
        const formData = new FormData();
        formData.append("sevaName", values.sevaName);
        if (values.sevaCategory)
          formData.append("sevaCategory", values.sevaCategory.toString());
        formData.append("sevaPrice", values.sevaPrice);
        formData.append("sevaCron", cronExp);
        formData.append("sevaDescription", values.sevaDescription);

        if (file) formData.append("sevaImage", file);

        if (sevaId) formData.append("sevaId", sevaId.toString());
        const response = await sevaListService.updateSeva(formData);

        if (response.status === 200) {
          setAddSevaPage(false);
          form.reset();
          setImage(null);
          setFile(null);
        }
      } else if (file) {
        const formData = new FormData();
        formData.append("sevaName", values.sevaName);
        if (values.sevaCategory)
          formData.append("sevaCategory", values.sevaCategory.toString());
        formData.append("sevaPrice", values.sevaPrice);
        formData.append("sevaCron", cronExp);
        formData.append("sevaDescription", values.sevaDescription);
        if (file) formData.append("sevaImage", file);
        const response = await sevaListService.createSeva(formData);

        if (response.status === 200) {
          setAddSevaPage(false);
          form.reset();
          setImage(null);
          setFile(null);
        }
      } else if (!file) {
        setFileError("Please upload an image");
      }
    } catch (error) {
      log(LogLevel.ERROR, "Sevalist :: handleSubmit", error);
    }
  };

  const handleListCategories = async () => {
    try {
      const response = await categoryListService.listActiveCategories();
      log(LogLevel.INFO, "CategoryList :: handleListCategories", response.data);
      setCategories(response.data.data.categories);
    } catch (error) {
      log(LogLevel.ERROR, "CategoryList :: handleListCategories", error);
    }
  };

  const getSevaById = async (sevaId: string) => {
    try {
      const response = await sevaListService.getSeva(sevaId);
      if (response.status === 200) {
        const {
          sevaName,
          sevaCategory,
          sevaPrice,
          sevaImageUrl,
          sevaCron,
          sevaDescription,
        } = response.data.data;
        form.setValues({
          sevaName,
          sevaCategory: sevaCategory?.toString() || null,
          sevaPrice,
          sevaCron,
          sevaDescription,
        });
        setImage(sevaImageUrl);
        setCronExp(sevaCron);
      }
    } catch (error) {
      log(LogLevel.ERROR, "Sevalist :: getSevaById", error);
    }
  };

  useEffect(() => {
    if (sevaId) getSevaById(sevaId);
  }, [sevaId]);

  useEffect(() => {
    handleListCategories();
  }, []);

  return (
    <>
      <div className="px-10">
        <h1 className="flex items-center text-2xl font-[500]">
          <FontAwesomeIcon
            size="lg"
            className="mr-2 cursor-pointer"
            onClick={() => setAddSevaPage(false)}
            icon={faArrowLeft}
          />
          Seva Management
        </h1>
        <div>
          <form onSubmit={form.onSubmit(handleSubmit)}>
            <div className="flex flex-wrap justify-between flex-row-reverse">
              <div className="w-full lg:w-2/5 mb-6">
                <div className="border border-[#d9d9d9] h-64 flex flex-col items-center justify-center rounded-2xl mb-6">
                  {image ? (
                    <img src={image} alt="Uploaded" className="w-52 h-44" />
                  ) : (
                    <img
                      src={imagePlaceholder}
                      alt="Placeholder"
                      className="w-20 h-20"
                    />
                  )}
                  <Dropzone
                    onDrop={handleFileChange}
                    onReject={(files) => console.log("Rejected files:", files)}
                    accept={["image/*", "application/pdf"]}
                    className=""
                  >
                    <div className=" w-full h-full flex items-center justify-center">
                      <p className="text-[#D05A15] text-sm underline decoration-[#D05A15] underline-offset-4 mt-2 cursor-pointer">
                        Upload Seva Image
                      </p>
                    </div>
                  </Dropzone>
                  {fileError && (
                    <p className="text-red-500 text-sm mt-2">{fileError}</p>
                  )}
                </div>
              </div>

              <div className="w-full lg:w-3/5 mb-6 pe-6">
                <div className="mb-6">
                  <label className="text-sm">Seva Name*</label>
                  <TextInput
                    radius="md"
                    placeholder="Enter Seva Name"
                    className="mt-2"
                    {...form.getInputProps("sevaName")}
                    error={form.errors.sevaName}
                  />
                </div>

                <div className="mb-6">
                  <label className="text-sm">Seva Category*</label>
                  <Select
                    placeholder="Select Category"
                    data={categories.map((category) => ({
                      value: category.category_id.toString(),
                      label: category.category_name,
                    }))}
                    className="mt-2"
                    {...form.getInputProps("sevaCategory")}
                    error={form.errors.sevaCategory}
                  />
                </div>
                <div className="mb-6">
                  <label className="text-sm">Seva Price*</label>
                  <TextInput
                    radius="md"
                    placeholder="Enter Seva Price"
                    className="mt-2"
                    {...form.getInputProps("sevaPrice")}
                    error={form.errors.sevaPrice}
                  />
                </div>

                <div className="mb-6">
                  <label className="text-sm">Seva Repetition</label>
                  <div
                    className="mt-2 border border-gray-300 rounded-lg p-4"
                    style={{
                      boxShadow: cronError ? "0 0 5px red" : undefined,
                    }}
                  >
                    <Scheduler
                      cron={"* * * * *"}
                      setCron={setCronExp}
                      setCronError={setCronError}
                      isAdmin={true}
                    />
                    {form.errors.sevaCron && (
                      <p className="text-red-500 text-sm mt-2">
                        {form.errors.sevaCron}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="text-sm">Seva Description*</label>
                  <Textarea
                    placeholder="Enter Seva Description"
                    className="mt-2"
                    rows={6}
                    {...form.getInputProps("sevaDescription")}
                    error={form.errors.sevaDescription}
                  />
                </div>
              </div>
            </div>
            <div className="w-full lg:w-3/5 pe-6">
              <div className="w-full lg:w-3/5 pe-6">
                <Button
                  type="submit"
                  className="mt-10"
                  style={{ background: "#990007" }}
                >
                  {sevaId ? "Save Seva" : "Add Seva"}
                </Button>
              </div>
            </div>
          </form>
        </div>

        <ImageCropper
          isOpen={showCropper}
          onClose={() => setShowCropper(false)}
          imageSrc={file ? URL.createObjectURL(file) : ""}
          onSave={handleSaveCroppedImage}
        />
      </div>
    </>
  );
};

export default AddOrUpdateSeva;
