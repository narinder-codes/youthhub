import React, { useEffect, useState } from "react";
import CommonDrawer from "../../../../components/common/Drawer/CommonDrawer";
import { IconX } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import { Button, Tooltip, Switch, Image } from "@mantine/core";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";
import { Column } from "../../../../components/common/DataTable/commonDataTableTypes";
import editIcon from "../../../../assets/User_List_Icons/edit.svg";
import deleteIcon from "../../../../assets/User_List_Icons/delete.svg";
import AddOrUpdateBroadcast from "../AddOrUpdateBroadcast/AddOrUpdateBroadcast";
import backArrow from "../../../../assets/backArrow.svg";
import { BroadcastStatus } from "./broadcastListEnum";
import broadcastListService from "./broadcastListService";
import { LogLevel } from "../../../../enums";
import { useLogger } from "../../../../hooks";
import searchIcon from "../../../../assets/search-icon.svg";
import { IBroadcast } from "./broadcastListTypes";
import { debounce } from "lodash";

const BroadcastList: React.FC = () => {
  const [opened, { open: openDrawer, close: closeDrawer }] =
    useDisclosure(false);
  const [broadcasts, setBroadcasts] = useState<IBroadcast[]>([]);
  const [broadcastsCount, setBroadcastsCount] = useState<number>(0);
  const [activePage, setActivePage] = useState<number>(1);
  const [broadcastId, setBroadcastId] = useState<string>("");
  const [searchInput, setSearchInput] = useState<string>("");
  const [searchFilter, setSearchFilter] = useState<string>("");
  const pageSize = 10;
  const { log } = useLogger();

  const columns: Column[] = [
    { label: "Video Title", key: "broadcastName" },
    { label: "Video Link", key: "broadcastUrl" },
    // { label: "Status", key: "status" },
    { label: "Actions", key: "actions" },
  ];

  const handleEdit = (broadcastId: string) => {
    openDrawer();
    setBroadcastId(broadcastId);
  };

  const handleListBroadcast = async (defaultPage?: number) => {
    try {
      const response = await broadcastListService.listBroadcasts(
        defaultPage || activePage,
        pageSize,
        searchFilter
      );
      log(LogLevel.INFO, "BroadcastList :: handleListBroadcast", response.data);
      setBroadcasts(response.data.data.broadcastDetails);
      setBroadcastsCount(response.data.data.broadcastsCount);
    } catch (error) {
      log(LogLevel.ERROR, "BroadcastList :: handleListBroadcast", error);
    }
  };

  const handleUpdateBroadcastStatus = async (
    broadcastId: string,
    status: BroadcastStatus
  ) => {
    try {
      const response = await broadcastListService.updateStatus(
        broadcastId,
        status
      );
      log(
        LogLevel.INFO,
        "BroadcastList :: handleUpdateBroadcastStatus",
        response.data
      );
   
      setBroadcasts((prevRoles) => {
        if (status === BroadcastStatus.DELETED) {
          return prevRoles.filter((role) => role.broadcastId !== broadcastId);
        } else {
          return prevRoles.map((role) =>
            role.broadcastId === broadcastId ? { ...role, status } : role
          );
        }
      });
    } catch (error) {
      log(
        LogLevel.ERROR,
        "BroadcastList :: handleUpdateBroadcastStatus",
        error
      );
    }
  };

  const closeSlider = () => {
    closeDrawer();
    setBroadcastId("");
    handleListBroadcast();
  };

  const handleSearch = (value: string) => {
    setSearchInput(value);
    
    if (value.length >= 3) {
      setSearchFilter(value);
    } else {
      setSearchFilter("");
    }
  
    setActivePage(1);
  };

  const debouncedHandleSearch = debounce(handleSearch, 300);

 
  useEffect(() => {
    handleListBroadcast();
  }, [activePage, searchFilter]);

  return (
    <div>
      <h5 className="font-[500] text-2xl">Broadcast Management</h5>
      <CommonDrawer
        opened={opened}
        onClose={closeSlider}
        closeButtonProps={{
          icon: <IconX size={20} stroke={2} />,
        }}
        title={
          <div className="flex items-center">
            <Image src={backArrow} alt="Back Arrow" className="w-5 h-5 pe-2" />
            <span style={{ fontSize: "1.68rem", fontWeight: "500" }}>
              Add Video Link
            </span>
          </div>
        }
      >
        <AddOrUpdateBroadcast
          broadcastId={broadcastId}
          closeSlider={closeSlider}
        />
      </CommonDrawer>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 mt-5">
        <div className="border border-[#C2C2C2] rounded-full px-3 py-1 flex items-center">
          <input
            type="search"
            className="w-full outline-none"
            placeholder="Search by title"
            value={searchInput}
            onChange={(e) => {
              const value = e.target.value;
              setSearchInput(value);
              debouncedHandleSearch(value);
            }}
          />
          <img src={searchIcon} alt="search-icon" />
        </div>
        <div className="flex justify-end">
          <Button style={{ background: "#990007" }} onClick={openDrawer}>
            Add Video Link
          </Button>
        </div>
      </div>

      <CommonDataTable
        columns={columns}
        data={broadcasts}
        renderActions={(row: any) => (
          <div className="flex space-x-4">
            <Switch
              size="xs"
              key={row.broadcastId}
              className="mt-1 cursor-pointer"
              checked={row.status === BroadcastStatus.ACTIVE}
              onChange={() =>
                handleUpdateBroadcastStatus(
                  row.broadcastId,
                  row.status === BroadcastStatus.ACTIVE
                    ? BroadcastStatus.INACTIVE
                    : BroadcastStatus.ACTIVE
                )
              }
              color="#11B685"
            />
            <Tooltip
              label="Edit"
              withArrow
              arrowPosition="center"
              color="#990007"
            >
              <img
                src={editIcon}
                alt="Edit"
                className="cursor-pointer"
                onClick={() => handleEdit(row.broadcastId)}
              />
            </Tooltip>
            <Tooltip
              label="Delete"
              withArrow
              arrowPosition="center"
              color="#990007"
            >
              <img
                src={deleteIcon}
                alt="Delete"
                className="cursor-pointer"
                onClick={() =>
                  handleUpdateBroadcastStatus(
                    row.broadcastId,
                    BroadcastStatus.DELETED
                  )
                }
              />
            </Tooltip>
          </div>
        )}
        pageSize={pageSize}
        isPagination
        totalCount={broadcastsCount}
        currentPage={activePage}
        setCurrentPage={setActivePage}
      />
    </div>
  );
};

export default BroadcastList;