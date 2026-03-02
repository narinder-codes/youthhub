import * as Yup from 'yup';

const addOrUpdateGalleryImageValidation = {
  validateAddOrUpdateGalleryImage: () =>
    Yup.object().shape({
    //   categoryId: Yup.string()
    //     .required("Category is required"),
    
    }),
};

export default addOrUpdateGalleryImageValidation;
