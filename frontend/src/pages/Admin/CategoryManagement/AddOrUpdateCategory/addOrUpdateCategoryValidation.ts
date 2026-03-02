import * as Yup from 'yup';

const addOrUpdateCategoryValidation = {
  validateAddOrUpdateCategory: () => {
    return Yup.object().shape({
      category_name: Yup.string()
        .required("Category Name is required")
        .min(3, "Category Name must be at least 3 characters")
        .max(50, "Category Name can't exceed 50 characters"),

      category_description: Yup.string()
        .required("Category Description is required")
        .min(10, "Category Description must be at least 10 characters")
        .max(150, "Category Description can't exceed 200 characters"),
    });
  },
};

export default addOrUpdateCategoryValidation;
