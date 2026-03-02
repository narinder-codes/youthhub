import React, { useEffect, useState } from "react";
import { useForm, yupResolver } from "@mantine/form";
import { Button, FileInput, Select } from "@mantine/core";
import { IconXboxX } from "@tabler/icons-react";
import { LogLevel, ToastType } from "../../../../enums";
import { useDisclosure } from "@mantine/hooks";
import { useAuth, useLogger, useToast } from "../../../../hooks";
import CommonDrawer from "../../../../components/common/Drawer/CommonDrawer";
import ImageUploader from "../../../../components/common/ImageUploader/ImageUploader";
import imagePlaceholder from "../../../../assets/images/image_placeholder.svg";
import addOrUpdateGalleryImageValidation from "./addOrUpdateGalleryImageValidation";
import { addOrUpdateGalleryImageService } from "./addOrUpdateGalleryImagesServices";

const AddOrUpdateGalleryImage: React.FC<{
  galleryImageId: number | null;
  close: () => void;
  getListGallery: () => void;
}> = ({ galleryImageId, close, getListGallery }) => {
  const { showToast } = useToast();
  const { log } = useLogger();
  const { userDetails } = useAuth();
  

  const [file, setFile] = useState<File | null>(null);
  const [existingImageUrl, setExistingImageUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const [
    isImageUploaderOpened,
    { open: openImageUploader, close: closeImageUploader },
  ] = useDisclosure(false);

  const form = useForm({
    initialValues: {
      file: "",
      imageTag: "",
    },
    validate: yupResolver(
      addOrUpdateGalleryImageValidation.validateAddOrUpdateGalleryImage()
    ),
  });

  const handleFileChange = (file: File | null) => {
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setFileError("File size must be less than 5MB");
        return;
      }
      if (!["image/jpeg", "image/png"].includes(file.type)) {
        setFileError("Only JPEG and PNG formats are allowed");
        return;
      }
      setFileError(null); 
      setFile(file);
      setExistingImageUrl(null);
      openImageUploader();
    } else {
      setFile(null);
    }
  };

  const handleImageUploaderClose = () => {
    closeImageUploader();
    if (!file) {
      setFile(null);
    }
  };

  const handleSubmit = async (values: { imageTag: string }) => {
    setIsLoading(true);
    try {
      if (fileError) return;

      const formData = new FormData();
      formData.append("image_tag", String(Number(values.imageTag)));
      
      if (file) {
        formData.append("file", file);
      }

      if (galleryImageId) {
        formData.append("gallery_image_id", galleryImageId.toString());
        const response = await addOrUpdateGalleryImageService.updateGalleryImage(formData);
        if (response.status === 200) {
          showToast(
            "Gallery image updated successfully",
            "Success",
            ToastType.SUCCESS
          );
          log(
            LogLevel.INFO,
            "Gallery image updated successfully",
            response.data
          );
        } else {
          showToast("Failed to update gallery image", "Error", ToastType.ERROR);
        }
      } else {
        if (!file) {
          setFileError("Please upload an image");
          return;
        }
        const response = await addOrUpdateGalleryImageService.addGalleryImage(
          formData
        );
        if (response.status === 200) {
          showToast(
            "Gallery image added successfully",
            "Success",
            ToastType.SUCCESS
          );
          log(LogLevel.INFO, "Gallery image added successfully", response.data);
        } else {
          showToast("Failed to add gallery image", "Error", ToastType.ERROR);
        }
      }

      close();
      getListGallery();
    } catch (error) {
      showToast("An unexpected error occurred", "Error", ToastType.ERROR);
      log(LogLevel.ERROR, "Gallery Image Submit Error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getGalleryImagesById = async (galleryImageId: number) => {
    try {
      const response = await addOrUpdateGalleryImageService.getGalleryImage(
        galleryImageId
      );
      if (response.status === 200) {
        const { image_tag, gallery_image_url } = response.data.data;
        form.setValues({
          imageTag: String(image_tag),
        });
        setExistingImageUrl(gallery_image_url);
        setFile(null);
      }
    } catch (error) {
      log(
        LogLevel.ERROR,
        "AddOrUpdateGallery :: getGalleryById",
        galleryImageId,
        error
      );
    }
  };

  useEffect(() => {
    setFile(null);
    setExistingImageUrl(null);
    
    if (galleryImageId) {
      getGalleryImagesById(galleryImageId);
    }
  }, [galleryImageId]);

  return (
    <div className="add-or-update-gallery-image">
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <div className="mb-4 flex flex-col items-center justify-center border-2 border-gray-300 p-4 h-[50vh] rounded-2xl py-6">
          <div className="flex flex-col items-center space-y-3 text-center">
            <img
              src={
                file 
                  ? URL.createObjectURL(file)
                  : existingImageUrl || imagePlaceholder
              }
              alt="Current Gallery Image"
              className="h-60 w-70 object-cover rounded-lg"
            />
            <FileInput
              onChange={handleFileChange}
              accept="image/png,image/jpeg"
              placeholder="Upload Image"
              className="cursor-pointer text-center"
              error={fileError}
            />
          </div>

          <CommonDrawer
            opened={isImageUploaderOpened}
            onClose={handleImageUploaderClose}
            position="right"
            title="Upload Gallery Image"
            closeButtonProps={{
              icon: <IconXboxX size={20} stroke={1.5} />,
            }}
          >
            <ImageUploader
              setFile={handleFileChange}
              file={file} 
              allowedTypes={["image/png", "image/jpeg"]}
              close={closeImageUploader}
              maxSize={5}
              cropHeight={200}
              cropWidth={200}
            />
          </CommonDrawer>
        </div>
        <div className="mb-3">
          <Select
            label="Image Tag*"
            placeholder="Select Image Tag"
            data={[
              { label: "Gallery Images", value: "1" },
              { label: "Social Activities", value: "2" },
            ]}
            className="mt-2"
            {...form.getInputProps("imageTag")}
          />
        </div>
        <div>
          <Button
            color="#990007"
            fullWidth
            disabled={isLoading}
            onClick={() => form.onSubmit((values) => handleSubmit(values))()}
          >
            {isLoading
              ? galleryImageId
                ? "Updating..."
                : "Adding..."
              : galleryImageId
              ? "Update Gallery Image"
              : "Add Gallery Image"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AddOrUpdateGalleryImage;