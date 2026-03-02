import * as Yup from "yup";

export const eventValidations = {
  validateCreateEvent: () => {
    return Yup.object().shape({
      eventName: Yup.string().required("Event Name is required"),
      eventDate: Yup.string().required("Please select event date"),
      eventDescription: Yup.string().required("Event Description is required"),
    });
  },
};

export default eventValidations;
