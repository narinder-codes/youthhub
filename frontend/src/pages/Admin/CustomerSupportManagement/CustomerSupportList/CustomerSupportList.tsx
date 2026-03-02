import React, { useEffect, useState } from "react";
import searchIcon from "../../../../assets/search-icon.svg";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";
import { Column } from "../../../../components/common/DataTable/commonDataTableTypes";
import { Button } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { useLogger, useToast } from "../../../../hooks";
import { ISupportRequest } from "./customerSupportListTypes";
import customerSupportListService from "./customerSupportListService";
import { LogLevel } from "../../../../enums";
import { SupportRequestStatus } from "./customerSupportListEnum";
import { debounce } from "lodash";

const CustomerSupportList: React.FC = () => {
  const [requests, setRequests] = useState<ISupportRequest[]>([]);
  const [requestCount, setRequestCount] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [searchInput, setSearchInput] = useState("");
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const pageSize = 8;
  const { log } = useLogger();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const columns: Column[] = [
    { label: "Name", key: "name" },
    { label: "Email Address", key: "emailAddress" },
    { label: "Subject", key: "subject" },
    { label: "Actions", key: "actions" },
  ];

  const getRequestList = async (defaultPage?: number) => {
    setIsLoading(true);
    try {
      const response = await customerSupportListService.requestList(
        defaultPage || currentPage,
        pageSize,
        searchFilter
      );
      setRequests(response.data.data.requests);
      setRequestCount(response.data.data.requestCount);

      setIsLoading(false);
      const { supportRequest, supportRequestCount } = response.data.data;

      const transformedRequests = supportRequest.map((item: any) => {
        const isResolved = item.status === SupportRequestStatus.RESOLVED;

        return {
          name: `${item.firstName || ""} ${item.lastName || ""}`.trim(),
          emailAddress: item.emailId,
          subject: (
            <span
              className="text-red-600 underline hover:text-red-700 cursor-pointer"
              onClick={() =>
                navigate(`/support-requests/query`, {
                  state: { requestDetails: item },
                })
              }
            >
              {item.subject}
            </span>
          ),
          actions: (
            <Button
              style={{
                color: isResolved ? "white" : "#990007",
                border: isResolved ? "2px solid #28a745" : "2px solid #990007",
                borderRadius: "0.5rem",
                background: isResolved ? "#28a745" : "white",
                width: "180px",
              }}
              onClick={() => {
                handleMarkAsResolved(item.requestId, item.status);
              }}
            >
              {isResolved ? "Resolved" : "Mark as Resolved"}
            </Button>
          ),
        };
      });

      setRequests(transformedRequests);
      setRequestCount(supportRequestCount);
    } catch (error) {
      log(LogLevel.ERROR, "RequestList :: getRequestList", error);
    }
  };

  const handleMarkAsResolved = async (
    requestId: string,
    currentStatus: SupportRequestStatus
  ) => {
    try {
      const newStatus =
        currentStatus === SupportRequestStatus.RESOLVED
          ? SupportRequestStatus.PENDING
          : SupportRequestStatus.RESOLVED;

      const response = await customerSupportListService.updateRequestStatus(
        requestId,
        newStatus
      );
      log(LogLevel.INFO, "SupportList :: handleMarkAsResolved", response.data);

      showToast(
        `Request status updated to ${
          newStatus === SupportRequestStatus.RESOLVED ? "Resolved" : "Pending"
        } successfully.`,
        "success"
      );

      getRequestList();
    } catch (error) {
      log(LogLevel.ERROR, "SupportList :: handleMarkAsResolved", error);
      showToast("Failed to update the request status.", "error");
    }
  };

  useEffect(() => {
    getRequestList();
  }, [currentPage, searchFilter]);

  const handleSearch = (value: string) => {
    if (value.length > 3) {
      setSearchFilter(value);
    } else if (value.length === 0) {
      setSearchFilter("");
    }
  };
  const debouncedHandleSearch = debounce(handleSearch, 300);

  // useEffect(() => {
  //   const handler = setTimeout(() => {
  //     const trimmedInput = searchInput.trim();
  //     if (trimmedInput === "") {
  //       setSearchInput("");
  //     } else if (trimmedInput.length >= 4) {
  //       setSearchInput(trimmedInput);
  //     }
  //   }, 300);

  //   return () => {
  //     clearTimeout(handler);
  //   };
  // }, [searchInput]);

  return (
    <div>
      <h5 className="font-[500] text-2xl">Support List</h5>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 mt-5">
        <div className="border border-[#C2C2C2] rounded-full px-3 py-1 flex items-center ">
          <input
            type="search"
            className="w-full outline-none"
            placeholder="Search for Name or Mobile Number"
            onChange={(e) => debouncedHandleSearch(e.target.value)}
          />
          <img src={searchIcon} alt="search-icon" />
        </div>
      </div>
      <CommonDataTable
        columns={columns}
        data={requests}
        totalCount={requestCount}
        renderActions={(row: any) => row.actions}
        pageSize={pageSize}
        isPagination={true}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default CustomerSupportList;
