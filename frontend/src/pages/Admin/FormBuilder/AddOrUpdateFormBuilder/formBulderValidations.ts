import * as Yup from "yup";

export const formBulderValidations = {
  validateFormBuilder: () => {
    return Yup.object().shape({
      formName: Yup.string()
        .min(3, "Form Name must be at least 3 characters")
        .required("Form Name is required"),

      label: Yup.string()
        .min(3, "Label name must be at least 3 characters")
        .required("Label is required"),

      requiredField: Yup.string().required("Required Field is required"),

      placeHolder: Yup.string().required("Place Holder is required"),

      fieldType: Yup.string().required("Field Type is required"),

      options: Yup.string().when("fieldType", {
        is: (value: string) =>
          ["dropdown", "radio", "checkbox"].includes(value),
        then: (schema) =>
          schema.required("Options are required for the selected Field Type"),
        otherwise: (schema) => schema.notRequired().nullable(),
      }),

      minLength: Yup.number()
        .transform((_, originalValue) =>
          originalValue === "" ? null : Number(originalValue),
        )
        .nullable()
        .when("fieldType", {
          is: (value: string) =>
            ["text", "email", "textarea", "password"].includes(value),
          then: (schema) =>
            schema
              .required("Minimum length is required")
              .min(1, "Minimum length must be at least 1"),
          otherwise: (schema) => schema.notRequired().nullable(),
        }),

      maxLength: Yup.number()
        .transform((_, originalValue) =>
          originalValue === "" ? null : Number(originalValue),
        )
        .nullable()
        .when(["fieldType", "minLength"], {
          is: (fieldType: string, minLength: number) =>
            ["text", "email", "textarea", "password"].includes(fieldType) &&
            minLength != null,
          then: (schema) =>
            schema
              .required("Maximum length is required")
              .min(
                Yup.ref("minLength"),
                "Maximum length must be greater than or equal to Minimum length",
              ),
          otherwise: (schema) => schema.notRequired().nullable(),
        }),

      regExPattern: Yup.string().when("fieldType", {
        is: (value: string) =>
          ["text", "email", "textarea", "password"].includes(value),
        then: (schema) => schema.required("RegEx pattern is required"),
        otherwise: (schema) => schema.notRequired().nullable(),
      }),

      regExValidationMessage: Yup.string().when("fieldType", {
        is: (value: string) =>
          ["text", "email", "textarea", "password", "file"].includes(value),
        then: (schema) =>
          schema.required("RegEx validation message is required"),
        otherwise: (schema) => schema.notRequired().nullable(),
      }),

      fileSize: Yup.number()
        .transform((_, originalValue) =>
          originalValue === "" || originalValue === null
            ? null
            : Number(originalValue),
        )
        .nullable()
        .when("fieldType", {
          is: "file",
          then: (schema) =>
            schema
              .required("File size is required")
              .min(1, "File size must be at least 1 MB"),
          otherwise: (schema) => schema.notRequired().nullable(),
        }),

      fileType: Yup.string()
        .nullable()
        .when("fieldType", {
          is: "file",
          then: (schema) =>
            schema.required("File type is required").test(
              "valid-file-types",
              "Allowed file types are jpg, png, pdf",
              (value) =>
                value
                  ?.split(",")
                  .map((v) => v.trim().toLowerCase())
                  .every((v) => ["jpg", "png", "pdf"].includes(v)) ?? false,
            ),
          otherwise: (schema) => schema.notRequired().nullable(),
        }),
    });
  },
};

export default formBulderValidations;
