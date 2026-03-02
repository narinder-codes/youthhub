import React, { useState, useEffect } from "react";
import { Button, Modal, TextInput, Textarea } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useNavigate } from "react-router-dom";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";
import searchIcon from "../../../../assets/search-icon.svg";
import { ITenant, TenantListProps, AddTenantFormData } from "./tenantListTypes";
import { debounce } from "lodash";
import tenantListService from "./tenantListService";
import { useLogger, useToast } from "../../../../hooks";
import { LogLevel, ToastType } from "../../../../enums";

const TenantList: React.FC<TenantListProps> = ({ access }) => {
  const [tenants, setTenants] = useState<ITenant[]>([]);
  const [allTenants, setAllTenants] = useState<ITenant[]>([]);
  const [searchFilter, setSearchFilter] = useState<string>("");
  const pageSize = 10;
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [opened, { open: openModal, close: closeModal }] = useDisclosure(false);
  const [formData, setFormData] = useState<AddTenantFormData>({
    tenantName: "",
    description: "",
  });
  const [formErrors, setFormErrors] = useState<Partial<AddTenantFormData>>({});
  const { log } = useLogger();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const columns = [
    { label: "Tenant Name", key: "tenantName" },
    { label: "Description", key: "description" },
  ];

  // Fetch tenants from API
  const fetchTenants = async () => {
    try {
      const response = await tenantListService.getTenants(
        pageSize,
        currentPage,
        searchFilter,
      );
      log(LogLevel.INFO, "TenantList :: fetchTenants", response);

      if (response?.data?.data) {
        const tenantsData = response.data.data.map((tenant: any) => ({
          id: tenant.id,
          tenantName: tenant.tenantName || "--",
          description: tenant.description || "--",
          tenantId: tenant.tenant_id || `tenant_${tenant.tenantName}`,
        }));
        setTenants(tenantsData);
        setAllTenants(tenantsData);
      }
    } catch (error) {
      log(LogLevel.ERROR, "TenantList :: fetchTenants", error);
      showToast("Error fetching tenants", ToastType.ERROR);
    }
  };

  useEffect(() => {
    fetchTenants();
  }, []);

  const handleSearch = (value: string) => {
    if (value.length > 0) {
      setSearchFilter(value.toLowerCase());
      const filtered = allTenants.filter(
        (tenant: ITenant) =>
          tenant.tenantName.toLowerCase().includes(value.toLowerCase()) ||
          tenant.description.toLowerCase().includes(value.toLowerCase()),
        // || tenant.tenantId.toLowerCase().includes(value.toLowerCase())
      );
      setTenants(filtered);
    } else {
      setSearchFilter("");
      setTenants(allTenants);
    }
  };

  const debouncedHandleSearch = debounce(handleSearch, 300);

  const validateForm = (): boolean => {
    const errors: Partial<AddTenantFormData> = {};

    // Only tenant name is mandatory
    if (!formData.tenantName.trim()) {
      errors.tenantName = "Tenant name is required";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddTenant = async () => {
    if (validateForm()) {
      try {
        const payload = {
          tenantName: formData.tenantName,
          description: formData.description,
        };

        const response = await tenantListService.createTenant(payload);
        log(LogLevel.INFO, "TenantList :: handleAddTenant", response);

        if (response?.status === 201 || response?.data?.message) {
          showToast("Tenant created successfully", ToastType.SUCCESS);

          await fetchTenants();

          setFormData({
            tenantName: "",
            description: "",
          });
          setFormErrors({});
          closeModal();
        }
      } catch (error: any) {
        log(LogLevel.ERROR, "TenantList :: handleAddTenant", error);
        showToast(
          error?.response?.data?.message || "Error creating tenant",
          ToastType.ERROR,
        );
      }
    }
  };

  const handleCloseModal = () => {
    setFormData({
      tenantName: "",
      description: "",
    });
    setFormErrors({});
    closeModal();
  };

  return (
    <div>
      <Modal
        opened={opened}
        onClose={handleCloseModal}
        title="Add New Tenant"
        size="lg"
        centered
      >
        <div className="space-y-4">
          <TextInput
            label="Tenant Name"
            placeholder="Enter tenant name"
            value={formData.tenantName}
            onChange={(e) =>
              setFormData({ ...formData, tenantName: e.target.value })
            }
            error={formErrors.tenantName}
            required
          />

          {/* <TextInput
              label="Tenant ID"
              placeholder="Enter tenant ID (Optional)"
              value={formData.tenantId}
              onChange={(e) =>
              setFormData({ ...formData, tenantId: e.target.value })
              }
              error={formErrors.tenantId}
              /> 
          */}

          <Textarea
            label="Description"
            placeholder="Enter tenant description (Optional)"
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
            <Button style={{ background: "#0000FF" }} onClick={handleAddTenant}>
              Add Tenant
            </Button>
          </div>
        </div>
      </Modal>

      <h5 className="font-[500] text-2xl">Tenant Management</h5>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 mt-5">
        <div className="border border-[#C2C2C2] rounded-full px-3 py-1 flex items-center">
          <input
            type="search"
            className="w-full outline-none"
            placeholder="Search for Tenants"
            onChange={(e) => debouncedHandleSearch(e.target.value)}
          />
          <img src={searchIcon} alt="search-icon" />
        </div>
        <div className="flex justify-end">
          <Button style={{ background: "#0000FF" }} onClick={openModal}>
            Add New Tenant
          </Button>
        </div>
      </div>

      <CommonDataTable
        columns={columns}
        data={tenants}
        totalCount={tenants.length}
        renderActions={() => <></>}
        pageSize={10}
        isPagination={false}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        showChevron={true}
        onRowClick={(row) => {
          console.log("%c Line:220 🌮 row", "color:#6ec1c2", row);
          log(LogLevel.INFO, "TenantList :: Row clicked", row);
          navigate(`/tenants/${row.tenantId}`);
        }}
      />
    </div>
  );
};

export default TenantList;
