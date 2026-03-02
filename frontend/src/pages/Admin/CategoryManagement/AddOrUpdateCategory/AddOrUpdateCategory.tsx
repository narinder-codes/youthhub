import { useEffect } from "react";
import { TextInput, Textarea, Button } from "@mantine/core";
import { useLogger, useToast } from "../../../../hooks";
import { useForm, yupResolver } from "@mantine/form";
import addOrUpdateCategoryValidation from "./addOrUpdateCategoryValidation";
import addOrUpdateCategoryService from "./addOrUpdateCategoryService";
import { LogLevel, ToastType } from "../../../../enums";
import { AddOrUpdateCategoryProps } from "./addOrUpdateCategoryTypes";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";


const AddOrUpdateCategory: React.FC<AddOrUpdateCategoryProps> = ({
  setAddSevaPage,
  categoryId,
  close,
}) => {
  const { log } = useLogger();
  const { showToast } = useToast();
   const navigate = useNavigate();
  const form = useForm({
    initialValues: {
      category_name: "",
      category_description: "",
    },
    validate: yupResolver(
      addOrUpdateCategoryValidation.validateAddOrUpdateCategory()
    ),
  });

  const handleChange = (name: string, value: string | number | boolean) => {
    form.setValues({
      ...form.values,
      [name]: value,
    });
  };

  const handleGetCategory = async () => {
    try {
      if (!categoryId) return;
      const response = await addOrUpdateCategoryService.getCategory(categoryId);
      log(LogLevel.INFO, "CategoryList :: handleGetCategory", response.data);
      if (response.data) {
        form.setValues({
          category_name: response.data.data.category_name,
          category_description: response.data.data.category_description,
        });
      }
    } catch (error) {
      log(LogLevel.ERROR, "AddOrUpdateCategory :: handleGetCategory", error);
    }
  };

  const handleSubmit = async (values: {
    category_name: string;
    category_description: string;
  }) => {
    try {
      if (categoryId) {
        const response = await addOrUpdateCategoryService.updateCategory(
          categoryId,
          values.category_name,
          values.category_description
        );
        if (response.status === 200)
          showToast("Category Updated", "Success", ToastType.SUCCESS);
      } else {
        const response = await addOrUpdateCategoryService.addCategory(
          values.category_name,
          values.category_description
        );
        if (response.status === 200)
          showToast("Category Added", "Success", ToastType.SUCCESS);
      }
      setTimeout(async () => {
        close();
      }, 1000);
    } catch (error) {
      log(LogLevel.ERROR, "AddOrUpdateCategory :: handleSubmit", error);
    }
  };

  useEffect(() => {
    handleGetCategory();
  }, [categoryId]);

  return (
    <>
      <div className="mb-6">
        <div className="flex items-center text-2xl font-[500]">
          <FontAwesomeIcon
            size="sm"
            className="mr-2 cursor-pointer"
            icon={faArrowLeft}
            onClick={() => setAddSevaPage(false)}
            
          />
          <h1 className="text-base">Category Name</h1>
        </div>
        <TextInput
          radius="md"
          placeholder="Enter Category Name"
          className="mt-2"
          value={form.values.category_name}
          error={form.errors.category_name}
          onChange={(e: any) => handleChange("category_name", e.target.value)}
          name="category_name"
        />
      </div>
      <div className="mb-6">
        <label className="text-base">Category Description</label>
        <Textarea
          radius="md"
          placeholder="Enter Category Description"
          className="mt-2"
          rows={6}
          value={form.values.category_description}
          error={form.errors.category_description}
          onChange={(e: any) =>
            handleChange("category_description", e.target.value)
          }
          name="category_description"
        />
      </div>
      <div className="fixed bottom-5 w-[25.5rem]  justify-center">
        <Button
          color="#990007"
          className=""
          fullWidth
          onClick={() => form.onSubmit((values) => handleSubmit(values))()}
        >
          Add Category
        </Button>
      </div>
    </>
  );
};

export default AddOrUpdateCategory;
