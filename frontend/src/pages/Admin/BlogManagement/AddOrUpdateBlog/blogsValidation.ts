import * as Yup from "yup";

export const blogValidations = {
  validateCreateBlogs: () => {
    return Yup.object().shape({
      blog_title: Yup.string().required("Blog Title is required"),
      blog_description: Yup.string().required("Blog Description is required"),
    });
  },
};

export default blogValidations;
