import React, { useState, useEffect, useCallback } from "react";
import { Button, Modal, TextInput, Textarea, Drawer } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useParams, useNavigate } from "react-router-dom";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";
import searchIcon from "../../../../assets/search-icon.svg";
import deleteIcon from "../../../../assets/User_List_Icons/delete.svg";
import { IProject, AddProjectFormData } from "./tenantDetailsTypes";
import { debounce } from "lodash";
import tenantDetailsService from "./tenantDetailsService";
import { useLogger, useToast } from "../../../../hooks";
import { LogLevel, ToastType } from "../../../../enums";
import AddOrUpdateFormBuilder from "../../FormBuilder/AddOrUpdateFormBuilder/AddOrUpdateFormBuilder";
import { ProjectStatus } from "./ProjectsListEnum";

const TenantDetails: React.FC = () => {
  const { tenantId } = useParams<{ tenantId: string }>();
  const navigate = useNavigate();
  const [projects, setProjects] = useState<IProject[]>([]);
  const [allProjects, setAllProjects] = useState<IProject[]>([]);
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [opened, { open: openModal, close: closeModal }] = useDisclosure(false);
  const [
    formBuilderOpened,
    { open: openFormBuilder, close: closeFormBuilder },
  ] = useDisclosure(false);
  const [selectedProject, setSelectedProject] = useState<IProject | null>(null);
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
  const [formData, setFormData] = useState<AddProjectFormData>({
    projectId: "",
    projectName: "",
    description: "",
  });
  const [formErrors, setFormErrors] = useState<Partial<AddProjectFormData>>({});
  const { log } = useLogger();
  const { showToast } = useToast();

  const columns = [
    { label: "Project ID", key: "projectId" },
    { label: "Project Name", key: "projectName" },
    { label: "Description", key: "description" },
    // { label: "Actions", key: "actions" },
  ];

  // Fetch projects from API
  const fetchProjects = useCallback(async () => {
    if (!tenantId) return;

    try {
      const response = await tenantDetailsService.getProjects(tenantId);
      log(LogLevel.INFO, "TenantDetails :: fetchProjects", response);

      if (response?.data?.data) {
        const projectsData = response.data.data.map((project: any) => ({
          id: project.id,
          projectId: project.projectId || project.project_id,
          projectName: project.projectName || "--",
          description: project.description || "--",
        }));
        setProjects(projectsData);
        setAllProjects(projectsData);
      }
    } catch (error) {
      log(LogLevel.ERROR, "TenantDetails :: fetchProjects", error);
      showToast("Error fetching projects", ToastType.ERROR);
    }
  }, [tenantId, log, showToast]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleSearch = (value: string) => {
    if (value.length > 0) {
      setSearchFilter(value.toLowerCase());
      const filtered = allProjects.filter(
        (project: IProject) =>
          project.projectName.toLowerCase().includes(value.toLowerCase()) ||
          project.projectId.toLowerCase().includes(value.toLowerCase()) ||
          project.description.toLowerCase().includes(value.toLowerCase()),
      );
      setProjects(filtered);
    } else {
      setSearchFilter("");
      setProjects(allProjects);
    }
  };

  const debouncedHandleSearch = debounce(handleSearch, 300);

  const validateForm = (): boolean => {
    const errors: Partial<AddProjectFormData> = {};

    if (!formData.projectName.trim()) {
      errors.projectName = "Project name is required";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddProject = async () => {
    if (validateForm()) {
      try {
        const payload = {
          tenantId: tenantId,
          projectName: formData.projectName,
        };

        const response = await tenantDetailsService.createProject(payload);
        log(LogLevel.INFO, "TenantDetails :: handleAddProject", response);

        if (response.status === 201) {
          showToast(
            "Project created successfully",
            "Success",
            ToastType.SUCCESS,
          );

          await fetchProjects();

          setFormData({
            projectId: "",
            projectName: "",
            description: "",
          });
          setFormErrors({});
          closeModal();
        } else {
          showToast(
            response?.data?.message || "Failed to create project",
            ToastType.ERROR,
          );
        }
      } catch (error: any) {
        log(LogLevel.ERROR, "TenantDetails :: handleAddProject", error);
        showToast(
          error?.response?.data?.error || "Error creating project",
          ToastType.ERROR,
        );
      }
    }
  };

  const handleCloseModal = () => {
    setFormData({
      projectId: "",
      projectName: "",
      description: "",
    });
    setFormErrors({});
    closeModal();
  };

  const openDeleteProjectFlow = (row: IProject, event: React.MouseEvent) => {
    event.stopPropagation();
    setDeleteTarget({ id: row.projectId, name: row.projectName });
    setDeleteStep(1);
    setConfirmDeleteInput("");
    openDeleteModal();
  };

  const performProjectDelete = async () => {
    if (!deleteTarget?.id) return;
    try {
      const payload = {
        projectId: deleteTarget.id,
        status: ProjectStatus.DELETED,
      };
      const response = await tenantDetailsService.deleteProject(payload);
      if (response.status === 200) {
        log(LogLevel.INFO, "TenantDetails :: performProjectDelete", response);
        showToast("Project deleted successfully", "Success", ToastType.SUCCESS);
        closeDeleteModal();
        setDeleteTarget(null);
        setConfirmDeleteInput("");
        setDeleteStep(1);
        fetchProjects();
      }
    } catch (error) {
      log(LogLevel.ERROR, "TenantDetails :: performProjectDelete", error);
      showToast("Error deleting project", ToastType.ERROR);
    }
  };

  const renderActions = (row: IProject) => (
    <div className="flex gap-3" onClick={(e) => e.stopPropagation()}>
      <img
        src={deleteIcon}
        alt="delete"
        className="cursor-pointer"
        onClick={(e) => openDeleteProjectFlow(row, e)}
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
                {deleteTarget?.name || deleteTarget?.id || "this project"}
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
                {deleteTarget?.name || deleteTarget?.id || "this project"}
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
                onClick={performProjectDelete}
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>
      {/* Add Project Modal */}
      <Modal
        opened={opened}
        onClose={handleCloseModal}
        title="Add New Project"
        size="lg"
        centered
      >
        <div className="space-y-4">
          <TextInput
            label="Project Name"
            placeholder="Enter project name"
            value={formData.projectName}
            onChange={(e) =>
              setFormData({ ...formData, projectName: e.target.value })
            }
            error={formErrors.projectName}
            required
          />

          <Textarea
            label="Description"
            placeholder="Enter project description (Optional)"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            error={formErrors.description}
            minRows={3}
          />

          <div className="flex justify-end space-x-2 mt-6">
            <Button variant="outline" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button
              style={{ background: "#0000FF" }}
              onClick={handleAddProject}
            >
              Add Project
            </Button>
          </div>
        </div>
      </Modal>

      {/* Back Button and Header */}
      <div className="flex items-center gap-4 mb-5">
        <Button variant="outline" onClick={() => navigate("/tenants")}>
          ← Back to Tenants
        </Button>
      </div>

      {/* Tenant Info */}
      <div className="bg-gray-50 p-4 rounded-lg mb-5">
        <h5 className="font-[500] text-2xl mb-2">Tenant Details</h5>
        <p className="text-gray-600">Tenant ID: {tenantId || "N/A"}</p>
      </div>

      <h6 className="font-[500] text-xl mb-4">Projects</h6>

      {/* Search and Add Button */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 mt-5">
        <div className="border border-[#C2C2C2] rounded-full px-3 py-1 flex items-center">
          <input
            type="search"
            className="w-full outline-none"
            placeholder="Search for Projects"
            onChange={(e) => debouncedHandleSearch(e.target.value)}
          />
          <img src={searchIcon} alt="search-icon" />
        </div>
        <div className="flex justify-end">
          <Button style={{ background: "#0000FF" }} onClick={openModal}>
            Add Project
          </Button>
        </div>
      </div>

      {/* Projects Table */}
      <CommonDataTable
        showChevron={true}
        columns={columns}
        data={projects}
        totalCount={projects.length}
        renderActions={renderActions}
        pageSize={10}
        isPagination={false}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onRowClick={(row) => {
          log(LogLevel.INFO, "TenantDetails :: Project row clicked", row);
          navigate(`/projects/${row?.projectId}`, { state: { tenantId } });
        }}
      />
    </div>
  );
};

export default TenantDetails;
