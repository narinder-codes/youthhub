import * as Yup from "yup";

export const sevaValidations = {
  validateCreateSeva: () => {
    return Yup.object().shape({
      sevaName: Yup.string().required("Seva Name is required"),
      sevaCategory: Yup.number().required("Seva Category is required"),
      sevaPrice: Yup.number().min(100).required("Seva Price is required"),
      // sevaImage: Yup.string().required("Seva image is required"),
      // sevaRepetitionCron: Yup.string()
      //   .matches(
      //     /^(\*|([0-5]?[0-9])) (\*|([01]?[0-9]|2[0-3])) (\*|([0-2]?[0-9]|3[0-1])) (\*|([1-9]|[1-7])) (\*|([0-9]|[1-2][0-9]))$/,
      //     "Invalid cron expression"
      //   )
      //   .required("Seva Repetition Cron is required"),
      sevaDescription: Yup.string().required("Seva Description is required"),
    });
  },
};

export default sevaValidations;
