import { Button, TextInput, Modal } from "@mantine/core";
import React, { useEffect, useState } from "react";
import DropDown from "../../../../components/common/DropDown/DropDown";
import { useForm, yupResolver } from "@mantine/form";
import { useLogger, useToast } from "../../../../hooks";
import { LogLevel, ToastType } from "../../../../enums";
import formBulderValidations from "./formBulderValidations";
import formBuilderService from "./formBuilderService";
import { IconTrash } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";

interface AddOrUpdateFormBuilderProps {
  projectId: string | null;
  formId?: string | null;
  tenantId?: string | null;
  close: () => void;
}

interface IFormField {
  label: string;
  fieldType: string;
  placeholder: string;
  requiredField: boolean;
  options?: string[];
}

const AddOrUpdateFormBuilder: React.FC<AddOrUpdateFormBuilderProps> = ({
  projectId,
  formId,
  tenantId,
  close,
}) => {
  const [requiredField, setRequiredField] = useState<
    { label: string; value: string }[]
  >([
    { label: "Select Required Field", value: "" },
    { label: "Yes", value: "true" },
    { label: "No", value: "false" },
  ]);

  const [fieldType, setFieldType] = useState<
    { label: string; value: string }[]
  >([
    { label: "Select Field Type", value: "" },
    { label: "Text", value: "text" },
    { label: "Number", value: "number" },
    { label: "Password", value: "password" },
    { label: "Date", value: "date" },
    { label: "Email", value: "email" },
    { label: "Dropdown", value: "dropdown" },
    { label: "Checkbox", value: "checkbox" },
    { label: "Radio", value: "radio" },
    { label: "Textarea", value: "textarea" },
    { label: "File", value: "file" },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [fields, setFields] = useState<IFormField[]>([]);
  const [isProjectCreated, setIsProjectCreated] = useState(false);
  const [previewOpened, { open: openPreview, close: closePreview }] =
    useDisclosure(false);
  const { log } = useLogger();
  const { showToast } = useToast();

  const validationSchema = formBulderValidations.validateFormBuilder();

  const form = useForm({
    initialValues: {
      formName: "",
      label: "",
      fieldType: "",
      placeHolder: "",
      requiredField: "",
      options: "",
      minLength: "",
      maxLength: "",
      regExPattern: "",
      regExValidationMessage: "",
      fileSize: "",
      fileType: "",
    },
    validate: yupResolver(validationSchema),
  });

  const canSubmit =
    fields.length > 0 && form.values.formName.trim().length > 0 && !isLoading;
  const handleAddForm = async () => {
    setIsLoading(true);

    const sanitizedFields = fields.map((f: any) => {
      const next: any = { ...f };
      if (Array.isArray(next.options)) {
        next.options = next.options
          .map((opt: any) => String(opt).trim())
          .filter((opt: string) => opt.length > 0);
      }
      return next;
    });

    const payload = {
      tenantId: tenantId,
      projectId: projectId,
      formName: form.values.formName,
      fields: sanitizedFields,
    };

    try {
      const response = await formBuilderService.createFormBuilder(payload);

      if (response.status === 201) {
        showToast(
          "Project form submitted successfully",
          "Success",
          ToastType.SUCCESS,
        );
        setIsProjectCreated(false);
        setFields([]);
        form.setValues({
          formName: "",
          label: "",
          fieldType: "",
          placeHolder: "",
          requiredField: "",
          options: "",
          minLength: "",
          maxLength: "",
          regExPattern: "",
          regExValidationMessage: "",
          fileSize: "",
          fileType: "",
        });
        close();
      }
    } catch (error) {
      log(
        LogLevel.ERROR,
        "AddOrUpdateFormBuilder :: handleAddFormClick",
        error,
      );
      showToast("Failed to submit project", "Error", ToastType.ERROR);
    } finally {
      setIsLoading(false);
    }
  };

  // const handleUpdateForm = async () => {
  //   console.log("Form Values:", form.values);
  //   setIsLoading(true);

  //   console.log(fields);

  //   const payload = {
  //     projectId: projectId,
  //     formName: form.values.formName,
  //     fields,
  //   };

  //   try {
  //     const response = await formBuilderService.updateFormBuilder(payload);

  //     if (response.status === 200) {
  //       showToast(
  //         "Project form updated successfully",
  //         "Success",
  //         ToastType.SUCCESS,
  //       );
  //       setIsProjectCreated(false);
  //       setFields([]);
  //       form.setValues({
  //         formName: "",
  //         label: "",
  //         fieldType: "",
  //         placeHolder: "",
  //         requiredField: "",
  //         options: "",
  //         minLength: 0,
  //         maxLength: 0,
  //         regExPattern: "",
  //         regExValidationMessage: "",
  //         fileSize: null,
  //         fileType: null,
  //       });
  //       close();
  //     }
  //   } catch (error) {
  //     log(LogLevel.ERROR, "AddOrUpdateFormBuilder :: handleUpdateForm", error);
  //     showToast("Failed to submit project", "Error", ToastType.ERROR);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const handleUpdateForm = async () => {
    setIsLoading(true);

    const cleanedFields = fields.map((field: any) => {
      const cleanedField: any = {
        label: field.label,
        fieldType: field.fieldType,
        placeholder: field.placeholder,
        requiredField: field.requiredField,
      };

      Object.entries(field).forEach(([key, value]) => {
        if (
          value !== "" &&
          value !== null &&
          value !== undefined &&
          !["label", "fieldType", "placeholder", "requiredField"].includes(key)
        ) {
          cleanedField[key] = value;
        }
      });

      return cleanedField;
    });

    const sanitizedFields = cleanedFields.map((f: any) => {
      const next: any = { ...f };
      if (Array.isArray(next.options)) {
        next.options = next.options
          .map((opt: any) => String(opt).trim())
          .filter((opt: string) => opt.length > 0);
      }
      return next;
    });

    const payload = {
      tenantId,
      projectId,
      formName: form.values.formName,
      fields: sanitizedFields,
    };

    try {
      const response = await formBuilderService.updateFormBuilder(payload);

      if (response.status === 200) {
        showToast(
          "Project form updated successfully",
          "Success",
          ToastType.SUCCESS,
        );

        setIsProjectCreated(false);
        setFields([]);
        form.setValues({
          formName: "",
          label: "",
          fieldType: "",
          placeHolder: "",
          requiredField: "",
          options: "",
          minLength: "",
          maxLength: "",
          regExPattern: "",
          regExValidationMessage: "",
          fileSize: "",
          fileType: "",
        });

        close();
      }
    } catch (error) {
      log(LogLevel.ERROR, "AddOrUpdateFormBuilder :: handleUpdateForm", error);
      showToast("Failed to submit project", "Error", ToastType.ERROR);
    } finally {
      setIsLoading(false);
    }
  };

  // const handleAddFormField = () => {
  //   console.log("Form Values:", form.values);
  //   const errors = form.validate();
  //   if (Object.keys(errors.errors).length > 0) {
  //     showToast(
  //       "Please fix the validation errors.",
  //       "Validation Error",
  //       ToastType.WARNING,
  //     );
  //     return;
  //   }

  //   const newField = {
  //     label: form.values.label,
  //     fieldType: form.values.fieldType,
  //     placeholder: form.values.placeHolder,
  //     requiredField: form.values.requiredField === "true" ? true : false,
  //     options: form.values.options
  //       ? form.values.options.split(",").map((opt) => opt.trim())
  //       : [],
  //     minLength: form.values.minLength,
  //     maxLength: form.values.maxLength,
  //     regExPattern: form.values.regExPattern,
  //     regExValidationMessage: form.values.regExValidationMessage,
  //     fileSize: form.values.fileSize,
  //     fileType: form.values.fileType,
  //   };

  //   setFields((prev) => [...prev, newField]);

  //   if (!isProjectCreated) {
  //     setIsProjectCreated(true);
  //   }

  //   form.setValues({
  //     ...form.values,
  //     label: "",
  //     fieldType: "",
  //     placeHolder: "",
  //     requiredField: "",
  //     options: "",
  //     minLength: 0,
  //     maxLength: 0,
  //     regExPattern: "",
  //     regExValidationMessage: "",
  //     fileSize: null,
  //     fileType: null,
  //   });
  // };

  const handleAddFormField = () => {
    console.log("Form Values:", form.values);

    const errors = form.validate();
    if (Object.keys(errors.errors).length > 0) {
      showToast(
        "Please fix the validation errors.",
        "Validation Error",
        ToastType.WARNING,
      );
      return;
    }

    // Required fields (always present)
    const baseField: IFormField & Record<string, any> = {
      label: form.values.label,
      fieldType: form.values.fieldType,
      placeholder: form.values.placeHolder,
      requiredField: form.values.requiredField === "true",
    };

    // Optional fields
    const optionalFields = {
      options: form.values.options
        ? form.values.options
            .split(",")
            .map((opt) => opt.trim())
            .filter((opt) => opt.length > 0)
        : undefined,
      minLength: form.values.minLength || undefined,
      maxLength: form.values.maxLength || undefined,
      regExPattern: form.values.regExPattern || undefined,
      regExValidationMessage: form.values.regExValidationMessage || undefined,
      fileSize: form.values.fileSize ?? undefined,
      fileType: form.values.fileType ?? undefined,
    };

    // Remove empty optional fields
    Object.entries(optionalFields).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        baseField[key] = value;
      }
    });

    // guard: for dropdown/radio/checkbox, ensure non-empty options
    if (
      ["dropdown", "radio", "checkbox"].includes(baseField.fieldType) &&
      (!Array.isArray(baseField.options) || baseField.options.length === 0)
    ) {
      showToast(
        "Please enter at least one option.",
        "Validation Error",
        ToastType.WARNING,
      );
      return;
    }

    setFields((prev) => [...prev, baseField]);

    if (!isProjectCreated) {
      setIsProjectCreated(true);
    }

    form.setValues({
      ...form.values,
      label: "",
      fieldType: "",
      placeHolder: "",
      requiredField: "",
      options: "",
      minLength: "",
      maxLength: "",
      regExPattern: "",
      regExValidationMessage: "",
      fileSize: "",
      fileType: "",
    });
  };

  const handleDeleteField = (index: number) => {
    setFields((prev) => prev.filter((_, i) => i !== index));
    showToast("Field removed", "Warning", ToastType.WARNING);
  };

  const renderPreviewField = (field: any) => {
    if (!field) return null;
    const required = field.requiredField ? true : false;
    if (["text", "email", "password"].includes(field.fieldType)) {
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-800 mb-1">
            {field.label}{" "}
            {required ? <span className="text-red-600">*</span> : null}
          </label>
          <input
            type={field.fieldType}
            placeholder={field.placeholder}
            required={required}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>
      );
    }
    if (field.fieldType === "textarea") {
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-800 mb-1">
            {field.label}{" "}
            {required ? <span className="text-red-600">*</span> : null}
          </label>
          <textarea
            placeholder={field.placeholder}
            required={required}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>
      );
    }
    if (field.fieldType === "dropdown") {
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-800 mb-1">
            {field.label}{" "}
            {required ? <span className="text-red-600">*</span> : null}
          </label>
          <select
            required={required}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          >
            {(field.options || []).map((opt: string) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      );
    }
    if (field.fieldType === "checkbox") {
      const opts = Array.isArray(field.options)
        ? field.options
            .map((o: any) => String(o).trim())
            .filter((o: string) => o.length > 0)
        : [];
      if (opts.length > 0) {
        return (
          <div className="mb-4">
            <p className="block text-sm font-medium text-gray-800 mb-1">
              {field.label}{" "}
              {required ? <span className="text-red-600">*</span> : null}
            </p>
            <div className="flex flex-wrap gap-3">
              {opts.map((opt: string) => (
                <label
                  key={opt}
                  className="inline-flex items-center text-sm text-gray-800"
                >
                  <input type="checkbox" value={opt} className="mr-2" />
                  {opt}
                </label>
              ))}
            </div>
          </div>
        );
      } else {
        return (
          <div className="mb-4">
            <label className="inline-flex items-center text-sm font-medium text-gray-800">
              <input type="checkbox" className="mr-2" />
              {field.label}
            </label>
          </div>
        );
      }
    }
    if (field.fieldType === "radio") {
      return (
        <div className="mb-4">
          <p className="block text-sm font-medium text-gray-800 mb-1">
            {field.label}{" "}
            {required ? <span className="text-red-600">*</span> : null}
          </p>
          <div className="flex flex-wrap gap-3">
            {(field.options || []).map((opt: string) => (
              <label
                key={opt}
                className="inline-flex items-center text-sm text-gray-800"
              >
                <input
                  type="radio"
                  name={field.label}
                  value={opt}
                  className="mr-2"
                />
                {opt}
              </label>
            ))}
          </div>
        </div>
      );
    }
    if (field.fieldType === "file") {
      return (
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-800 mb-1">
            {field.label}{" "}
            {required ? <span className="text-red-600">*</span> : null}
          </label>
          <input
            type="file"
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>
      );
    }
    return (
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-800 mb-1">
          {field.label}{" "}
          {required ? <span className="text-red-600">*</span> : null}
        </label>
        <input
          placeholder={field.placeholder}
          required={required}
          className="w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>
    );
  };

  const getFormBuilderDetails = async (projectId: string) => {
    try {
      const response =
        await formBuilderService.getFormBuilderByProjectId(projectId);
      if (response.status === 200) {
        setFields(response.data.data.fields);
        form.setValues({
          formName: response.data.data.formName,
        });
      }
    } catch (error) {
      log(
        LogLevel.ERROR,
        "FormBuilderList :: handleEditFormBuilder :: Error",
        error,
      );
    }
  };
  // Remember to uncomment this useEffect when integrating with existing projectId and replace it with formId
  // useEffect(() => {
  //   if (!projectId) {
  //     getFormBuilderDetails(projectId);
  //   }
  // }, [projectId]);

  return (
    <>
      <div className="mb-4 bg-gray-50 border border-gray-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-sm text-gray-800 mt-1">
              Design fields and create a reusable form for this project.
            </p>
          </div>
          {(tenantId || projectId) && (
            <div className=" text-sm text-gray-700">
              {tenantId && (
                <div>
                  <span className="font-bold">Tenant:</span> {tenantId}
                </div>
              )}
              {projectId && (
                <div>
                  <span className="font-bold">Project:</span> {projectId}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <form>
        <div className="mb-6">
          <label className="text-base font-medium text-gray-800">
            Form Name <span className="text-red-600">*</span>
          </label>
          <TextInput
            radius="md"
            placeholder="Enter form name"
            className="mt-2"
            {...form.getInputProps("formName")}
            // readOnly={isProjectCreated || projectId !== ""}
          />
        </div>

        <div className="mb-6">
          <label className="text-base font-medium text-gray-800">
            Label <span className="text-red-600">*</span>
          </label>
          <TextInput
            radius="md"
            placeholder="Enter label"
            className="mt-2"
            {...form.getInputProps("label")}
          />
        </div>

        <div className="mb-6">
          <label className="text-base font-medium text-gray-800">
            Required Field <span className="text-red-600">*</span>
          </label>
          <DropDown
            value={form.values.requiredField}
            error={form.errors.requiredField}
            onChange={(value: string) =>
              form.setFieldValue("requiredField", value)
            }
            options={requiredField}
          />
        </div>

        <div className="mb-6">
          <label className="text-base font-medium text-gray-800">
            Placeholder <span className="text-red-600">*</span>
          </label>
          <TextInput
            radius="md"
            placeholder="Enter placeholder"
            className="mt-2"
            {...form.getInputProps("placeHolder")}
          />
        </div>

        <div className="mb-6">
          <label className="text-base font-medium text-gray-800">
            Field Type <span className="text-red-600">*</span>
          </label>
          <DropDown
            value={form.values.fieldType}
            error={form.errors.fieldType}
            onChange={(value: string) => form.setFieldValue("fieldType", value)}
            options={fieldType}
          />
        </div>

        {(form.values.fieldType === "dropdown" ||
          form.values.fieldType === "radio" ||
          form.values.fieldType === "checkbox") && (
          <div className="mb-6">
            <label className="text-base">
              Options <span className="text-red-600">*</span>
            </label>
            <TextInput
              radius="md"
              placeholder={
                form.values.fieldType === "dropdown"
                  ? "Enter drop down options separated by commas"
                  : form.values.fieldType === "radio"
                    ? "Enter radio button options separated by commas"
                    : "Enter checkbox options separated by commas"
              }
              className="mt-2"
              {...form.getInputProps("options")}
            />
          </div>
        )}

        {(form.values.fieldType === "text" ||
          form.values.fieldType === "email" ||
          form.values.fieldType === "textarea" ||
          form.values.fieldType === "password") && (
          <>
            <div className="mb-6">
              <label className="text-base font-medium text-gray-800">
                Min Length <span className="text-red-600">*</span>
              </label>
              <TextInput
                radius="md"
                placeholder="Enter minimum length"
                className="mt-2"
                {...form.getInputProps("minLength")}
                onInput={(e) => {
                  const input = e.target as HTMLInputElement;
                  input.value = input.value.replace(/\D/g, "").slice(0, 10);
                }}
              />
            </div>

            <div className="mb-6">
              <label className="text-base font-medium text-gray-800">
                Max Length <span className="text-red-600">*</span>
              </label>
              <TextInput
                radius="md"
                placeholder="Enter maximum length"
                className="mt-2"
                {...form.getInputProps("maxLength")}
                onInput={(e) => {
                  const input = e.target as HTMLInputElement;
                  input.value = input.value.replace(/\D/g, "").slice(0, 10);
                }}
              />
            </div>

            <div className="mb-6">
              <label className="text-base font-medium text-gray-800">
                Pattern <span className="text-red-600">*</span>
              </label>
              <TextInput
                radius="md"
                placeholder="Enter regex pattern"
                className="mt-2"
                {...form.getInputProps("regExPattern")}
              />
            </div>
          </>
        )}

        {form.values.fieldType === "file" && (
          <>
            <div className="mb-6">
              <label className="text-base font-medium text-gray-800">
                File Size <span className="text-red-600">*</span>
              </label>
              <TextInput
                maxLength={5}
                radius="md"
                placeholder="Enter file size (MB)"
                className="mt-2"
                {...form.getInputProps("fileSize")}
                onInput={(e) => {
                  const input = e.target as HTMLInputElement;
                  input.value = input.value.replace(/\D/g, "").slice(0, 10);
                }}
              />
            </div>

            <div className="mb-6">
              <label className="text-base font-medium text-gray-800">
                File Type <span className="text-red-600">*</span>
              </label>
              <TextInput
                radius="md"
                placeholder="jpg, png, pdf"
                className="mt-2"
                {...form.getInputProps("fileType")}
              />
            </div>
          </>
        )}

        {(form.values.fieldType === "file" ||
          form.values.fieldType === "text" ||
          form.values.fieldType === "email" ||
          form.values.fieldType === "textarea" ||
          form.values.fieldType === "password") && (
          <div className="mb-6">
            <label className="text-base font-medium text-gray-800">
              Pattern Validation Message
              <span className="text-red-600">*</span>
            </label>
            <TextInput
              radius="md"
              placeholder="Enter validation message for regex"
              className="mt-2"
              {...form.getInputProps("regExValidationMessage")}
            />
          </div>
        )}

        <div className="flex justify-end items-center gap-3 !mt-5">
          <Button
            type="button"
            style={{ background: "#0000FF" }}
            onClick={handleAddFormField}
          >
            Add Field
          </Button>
          <Button
            variant="outline"
            color="gray"
            onClick={() => {
              setFields([]);
              setIsProjectCreated(false);
            }}
          >
            Clear Fields
          </Button>
        </div>
      </form>
      {fields.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base text-gray-800  font-semibold">
              Added Fields
            </h3>
            <div className="flex items-center gap-3">
              <Button
                variant="filled"
                style={{ background: "#0000FF" }}
                onClick={openPreview}
              >
                Preview
              </Button>
              <span className="text-sm text-gray-600">
                {fields.length} field(s)
              </span>
            </div>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {fields.map((field: any, index) => (
              <li
                key={index}
                className="p-4 rounded-lg border border-gray-200 bg-white flex justify-between  gap-5"
              >
                <div className="text-sm space-y-2 w-full">
                  <p className="text-gray-900 text-base font-medium">
                    {field.label}
                  </p>

                  <p className="text-gray-600">
                    <span className="font-medium">Type:</span> {field.fieldType}{" "}
                    <span className="mx-2">•</span>
                    <span className="font-medium">Required:</span>{" "}
                    {field.requiredField ? "Yes" : "No"}
                  </p>

                  <p className="text-gray-600">
                    <span className="font-medium">Placeholder:</span>{" "}
                    {field.placeholder}
                  </p>

                  {field.options?.length > 0 && (
                    <p className="text-gray-600">
                      <span className="font-medium">Options:</span>{" "}
                      {field.options.join(", ")}
                    </p>
                  )}

                  {(field.minLength || field.maxLength) && (
                    <p className="text-gray-600">
                      <span className="font-medium">Input Length:</span> Min{" "}
                      {field.minLength ?? "-"} — Max {field.maxLength ?? "-"}
                    </p>
                  )}

                  {field.regExPattern && (
                    <p className="text-gray-600 break-all">
                      <span className="font-medium">Pattern:</span>{" "}
                      {field.regExPattern}
                    </p>
                  )}

                  {field.regExValidationMessage && (
                    <p className="text-gray-600">
                      <span className="font-medium">Validation Message:</span>{" "}
                      {field.regExValidationMessage}
                    </p>
                  )}

                  {field.fieldType === "file" && (
                    <>
                      <p className="text-gray-600">
                        <span className="font-medium">File Size:</span>{" "}
                        {field.fileSize} MB
                      </p>

                      <p className="text-gray-600">
                        <span className="font-medium">File Type:</span>{" "}
                        {field.fileType}
                      </p>
                    </>
                  )}
                </div>

                <div
                  className="cursor-pointer"
                  onClick={() => handleDeleteField(index)}
                >
                  <IconTrash size={20} color="red" />
                </div>
              </li>
            ))}
          </ul>
          <Modal
            opened={previewOpened}
            onClose={closePreview}
            title={`Preview: ${form.values.formName || "Untitled Form"}`}
            centered
            size="lg"
          >
            <div className="mt-2">
              {fields.map((field, idx) => (
                <div key={`${field.label}-${idx}`}>
                  {renderPreviewField(field)}
                </div>
              ))}
              {fields.length === 0 && (
                <p className="text-sm text-gray-600">No fields to preview.</p>
              )}
              <div className="flex justify-end mt-4">
                <Button variant="outline" onClick={closePreview}>
                  Close
                </Button>
              </div>
            </div>
          </Modal>
        </div>
      )}
      <div className="w-full sticky bottom-0 bg-white border-t border-gray-200 mt-6 py-3">
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={close}>
            Cancel
          </Button>
          <Button
            type="button"
            style={{ background: "#0000FF" }}
            loading={isLoading}
            disabled={!canSubmit}
            onClick={formId ? handleUpdateForm : handleAddForm}
          >
            {formId ? "Update Form" : "Create Form"}
          </Button>
        </div>
      </div>
    </>
  );
};

export default AddOrUpdateFormBuilder;
