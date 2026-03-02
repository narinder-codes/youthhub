import * as Yup from "yup";

export const broadcastValidations = {
  validateCreateBroadcast: () => {
    return Yup.object().shape({
      broadcastName: Yup.string().required("Broadcast Title is required"),
      broadcastUrl: Yup.string().required("Broadcast Url is required"),
      broadcastDescription: Yup.string().required("Broadcast Description is required"),
    });
  },
};

export default broadcastValidations;
