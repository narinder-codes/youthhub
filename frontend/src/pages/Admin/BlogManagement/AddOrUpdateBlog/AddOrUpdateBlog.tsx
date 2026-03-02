import React, { useEffect, useState } from "react";
import { MdArrowBack } from "react-icons/md";
import { AddOrUpdateBlogProps } from "../BlogList/blogListTypes";
import { Button, TextInput } from "@mantine/core";
import { Dropzone } from "@mantine/dropzone";
import imagePlaceholder from "../../../../assets/images/image_placeholder.svg";
import ImageCropper from "../../../../components/common/ImageCropper/ImageCropper";
import blogValidations from "./blogsValidation";
import { useForm, yupResolver } from "@mantine/form";
import { useLogger } from "../../../../hooks";
import { LogLevel } from "../../../../enums";
import addOrUpdateBlogService from "./addOrUpdateBlogService";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

const AddOrUpdateBlog: React.FC<AddOrUpdateBlogProps> = ({
  setAddBlogPage,
  blogId,
}) => {
  const [image, setImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [showCropper, setShowCropper] = useState<boolean>(false);
  const { log } = useLogger();
  const validationSchema = blogValidations.validateCreateBlogs();
  const form = useForm({
    initialValues: {
      file: null as string | null,
      blog_title: "",
      blog_description: "",
    },
    validate: yupResolver(validationSchema),
  });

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

  const handleSubmit = async (values: {
    file: string | null;
    blog_title: string;
    blog_description: string;
  }) => {
    try {
      if (blogId) {
        const formData = new FormData();
        formData.append("blog_title", values.blog_title);
        formData.append("blog_description", values.blog_description);
        if (file) formData.append("file", file);

        if (blogId) formData.append("blog_id", blogId.toString());
        const response = await addOrUpdateBlogService.updateBlog(formData);

        if (response.status === 200) {
          setAddBlogPage(false);
          form.reset();
          setImage(null);
          setFile(null);
        }
      } else if (file) {
        const formData = new FormData();
        formData.append("blog_title", values.blog_title);
        formData.append("blog_description", values.blog_description);
        if (file) formData.append("file", file);
        const response = await addOrUpdateBlogService.createBlog(formData);

        if (response.status === 200) {
          setAddBlogPage(false);
          form.reset();
          setImage(null);
          setFile(null);
        }
      } else if (!file) {
        setFileError("Please upload an image");
      }
    } catch (error) {
      log(LogLevel.ERROR, "AddOrUpdateBlog :: handleSubmit", error);
    }
  };

  const getBlogById = async (blogId: number) => {
    try {
      const response = await addOrUpdateBlogService.getBlogById(blogId);
      if (response.status === 200) {
        const { blog_title, blog_description, blog_image_url } =
          response.data.data;
        form.setValues({
          blog_title,
          blog_description,
        });
        setImage(blog_image_url);
      }
    } catch (error) {
      log(LogLevel.ERROR, "AddOrUpdateBlog :: getBlogById", blogId, error);
    }
  };

  useEffect(() => {
    if (blogId) getBlogById(blogId);
  }, [blogId]);

  return (
    <div>
      <h1 className="flex items-center text-2xl font-[500]">
        <FontAwesomeIcon
          className="mr-2 cursor-pointer"
          onClick={() => setAddBlogPage(false)}
          icon={faArrowLeft}
        />
        Blog Management
      </h1>
      <form className="my-10" onSubmit={form.onSubmit(handleSubmit)}>
        <div className="grid grid-cols-2 gap-8 md:gap-5">
          <div className="space-y-5">
            <TextInput
              label="Blog Title"
              placeholder="Enter Blog Title"
              error={form.errors.blog_title}
              {...form.getInputProps("blog_title")}
            />
            {/* <TextInput label="Blog Author" placeholder="Enter Author Name" /> */}
            <div className="mt-10 min-h-44 ">
              <textarea
                className="w-full outline-none border border-[#C2C2C2] text-sm p-3 rounded min-h-44"
                placeholder="Enter Blog Description"
                error={form.errors.blog_description}
                {...form.getInputProps("blog_description")}
              />
            </div>
          </div>
          <div className="border border-[#d9d9d9] h-40 w-60 flex flex-col items-center justify-end rounded-2xl overflow-hidden">
            {image ? (
              <img src={image} alt="Uploaded" className="" />
            ) : (
              <img
                src={imagePlaceholder}
                alt="Placeholder"
                className="w-20 h-20"
              />
            )}
            <Dropzone
              onDrop={handleFileChange}
              accept={["image/*", "application/pdf"]}
            >
              <div className="w-full h-full flex items-center justify-center">
                <p className="text-[#D05A15] text-sm underline decoration-[#D05A15] underline-offset-4 my-2 cursor-pointer">
                  Upload Blog Image
                </p>
              </div>
              {fileError && !file && (
                <p className="text-red-500 text-sm mt-2">{fileError}</p>
              )}
            </Dropzone>

            <ImageCropper
              isOpen={showCropper}
              onClose={() => setShowCropper(false)}
              imageSrc={file ? URL.createObjectURL(file) : ""}
              onSave={handleSaveCroppedImage}
            />
          </div>
        </div>
        <Button
          type="submit"
          className="mt-10"
          style={{ background: "#990007" }}
        >
          {blogId ? "Save Blog" : "Add Blog"}
        </Button>
      </form>
    </div>
  );
};

export default AddOrUpdateBlog;
