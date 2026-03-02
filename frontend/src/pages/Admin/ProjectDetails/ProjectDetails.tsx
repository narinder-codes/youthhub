import React, { useState, useEffect, useCallback } from "react";
import { Button, Drawer, Modal, TextInput } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import CommonDataTable from "../../../components/common/DataTable/CommonDataTable";
import searchIcon from "../../../assets/search-icon.svg";
import editIcon from "../../../assets/User_List_Icons/edit.svg";
import deleteIcon from "../../../assets/User_List_Icons/delete.svg";
import { debounce } from "lodash";
import { useLogger, useToast } from "../../../hooks";
import { LogLevel, ToastType } from "../../../enums";
import AddOrUpdateFormBuilder from "../FormBuilder/AddOrUpdateFormBuilder/AddOrUpdateFormBuilder";
import formBuilderService from "../FormBuilder/AddOrUpdateFormBuilder/formBuilderService";
import { FormStatus } from "../FormBuilder/AddOrUpdateFormBuilder/FormStatusEnum";

interface IForm {
  id: string;
  formId?: string;
  formName: string;
  projectId?: string;
  createdAt: string;
  fieldsCount?: number;
  fields: any[];
}

const ProjectDetails: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const location = useLocation();
  const tenantId =
    (location.state as { tenantId?: string } | null)?.tenantId || null;
  const navigate = useNavigate();
  const [forms, setForms] = useState<IForm[]>([]);
  const [allForms, setAllForms] = useState<IForm[]>([]);
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [
    formBuilderOpened,
    { open: openFormBuilder, close: closeFormBuilder },
  ] = useDisclosure(false);
  const [
    deleteModalOpened,
    { open: openDeleteModal, close: closeDeleteModal },
  ] = useDisclosure(false);
  const [deleteStep, setDeleteStep] = useState<1 | 2>(1);
  const [deleteTarget, setDeleteTarget] = useState<{
    id: string;
    name?: string;
  } | null>(null);
  const [confirmDeleteInput, setConfirmDeleteInput] = useState<string>("");
  const { log } = useLogger();
  const { showToast } = useToast();

  const columns = [
    { label: "Form Name", key: "formName" },
    { label: "Created At", key: "createdAt" },
    { label: "Fields Count", key: "fieldsCount" },
    { label: "Actions", key: "actions" },
  ];

  // Fetch forms from API
  const fetchForms = useCallback(async () => {
    if (!projectId) return;

    try {
      const response =
        await formBuilderService.getAllFormsByProjectId(projectId);
      log(LogLevel.INFO, "ProjectDetails :: fetchForms", response);

      if (response?.data?.data && Array.isArray(response.data.data)) {
        const formsData = response.data.data.map((form: any) => ({
          id: form.formId || form._id,
          formId: form.formId,
          formName: form.formName,
          projectId: form.projectId,
          createdAt: new Date(
            form.createdAt || form.dateCreated,
          ).toLocaleDateString(),
          fieldsCount: form.fields?.length || 0,
          fields: form.fields || [],
        }));
        setForms(formsData);
        setAllForms(formsData);
      }
    } catch (error: any) {
      log(LogLevel.ERROR, "ProjectDetails :: fetchForms", error);
      if (error?.response?.status === 404) {
        setForms([]);
        setAllForms([]);
      } else {
        showToast("Error fetching forms", ToastType.ERROR);
      }
    }
  }, [projectId, log, showToast]);

  useEffect(() => {
    fetchForms();
  }, [fetchForms]);

  const handleSearch = (value: string) => {
    if (value.length > 0) {
      setSearchFilter(value.toLowerCase());
      const filtered = allForms.filter((form: IForm) =>
        form.formName.toLowerCase().includes(value.toLowerCase()),
      );
      setForms(filtered);
    } else {
      setSearchFilter("");
      setForms(allForms);
    }
  };

  const debouncedHandleSearch = debounce(handleSearch, 300);

  const handleCloseDrawer = () => {
    closeFormBuilder();
    // Refresh forms after closing drawer
    fetchForms();
  };

  const openDeleteFormFlow = (row: IForm) => {
    setDeleteTarget({ id: row.formId || row.id, name: row.formName });
    setDeleteStep(1);
    setConfirmDeleteInput("");
    openDeleteModal();
  };

  const performFormDelete = async () => {
    if (!deleteTarget?.id) return;
    try {
      const payload = {
        formId: deleteTarget.id,
        status: FormStatus.DELETED,
      };
      const response = await formBuilderService.deleteForm(payload);
      if (response.status === 200) {
        showToast("Form deleted successfully", "Success", ToastType.SUCCESS);
        closeDeleteModal();
        setDeleteTarget(null);
        setConfirmDeleteInput("");
        setDeleteStep(1);
        fetchForms();
      }
    } catch (error) {
      log(LogLevel.ERROR, "ProjectDetails :: performFormDelete", error);
      showToast("Error deleting form", ToastType.ERROR);
    }
  };

  const renderActions = (row: IForm) => (
    <div className="flex gap-3">
      <img
        src={deleteIcon}
        alt="delete"
        className="cursor-pointer"
        onClick={() => openDeleteFormFlow(row)}
      />
    </div>
  );

  return (
    <div className="p-5">
      {/* Delete Confirmation Modal */}
      <Modal
        opened={deleteModalOpened}
        onClose={() => {
          closeDeleteModal();
          setDeleteStep(1);
          setConfirmDeleteInput("");
          setDeleteTarget(null);
        }}
        title={
          deleteStep === 1 ? "Confirm Deletion" : "Type to Confirm Deletion"
        }
        centered
        size="md"
      >
        {deleteStep === 1 ? (
          <div className="space-y-4">
            <p className="text-gray-700">
              Do you really want to delete{" "}
              <strong>
                {deleteTarget?.name || deleteTarget?.id || "this form"}
              </strong>
              ? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-2 mt-4">
              <Button variant="outline" onClick={closeDeleteModal}>
                Cancel
              </Button>
              <Button
                style={{ background: "#0000FF" }}
                onClick={() => setDeleteStep(2)}
              >
                Continue
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-gray-700">
              To permanently delete{" "}
              <strong>
                {deleteTarget?.name || deleteTarget?.id || "this form"}
              </strong>
              , type <strong>delete</strong> in the field below.
            </p>
            <TextInput
              placeholder="Type delete to confirm"
              value={confirmDeleteInput}
              onChange={(e) => setConfirmDeleteInput(e.target.value)}
            />
            <div className="flex justify-end space-x-2 mt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setDeleteStep(1);
                  setConfirmDeleteInput("");
                }}
              >
                Back
              </Button>
              <Button
                color="red"
                disabled={confirmDeleteInput.trim().toLowerCase() !== "delete"}
                onClick={performFormDelete}
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>
      {/* Back Button and Header */}
      <div className="flex items-center gap-4 mb-5">
        <Button variant="outline" onClick={() => navigate(-1)}>
          ← Back
        </Button>
      </div>

      {/* Project Info */}
      <div className="bg-gray-50 p-4 rounded-lg mb-5">
        <h5 className="font-[500] text-2xl mb-2">Project Details</h5>
        <p className="text-gray-600">Project ID: {projectId || "N/A"}</p>
      </div>

      <h6 className="font-[500] text-xl mb-4">Forms</h6>

      {/* Search and Add Button */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 mt-5">
        <div className="border border-[#C2C2C2] rounded-full px-3 py-1 flex items-center">
          <input
            type="search"
            className="w-full outline-none"
            placeholder="Search for Forms"
            onChange={(e) => debouncedHandleSearch(e.target.value)}
          />
          <img src={searchIcon} alt="search-icon" />
        </div>
        <div className="flex justify-end">
          <Button style={{ background: "#0000FF" }} onClick={openFormBuilder}>
            Add Form
          </Button>
        </div>
      </div>

      {/* Forms Table */}
      <CommonDataTable
        columns={columns}
        data={forms}
        totalCount={forms.length}
        renderActions={renderActions}
        pageSize={10}
        isPagination={false}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {/* Form Builder Drawer */}
      <Drawer
        opened={formBuilderOpened}
        onClose={handleCloseDrawer}
        title="Form Builder"
        position="right"
        size="xl"
        padding="md"
      >
        <AddOrUpdateFormBuilder
          close={handleCloseDrawer}
          projectId={projectId || ""}
          tenantId={tenantId}
        />
      </Drawer>
    </div>
  );
};

export default ProjectDetails;
