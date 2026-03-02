import React, { useEffect, useState } from "react";
import CommonDrawer from "../../../../components/common/Drawer/CommonDrawer";
import { IconX } from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import { Button, Switch } from "@mantine/core";
import CommonDataTable from "../../../../components/common/DataTable/CommonDataTable";
import editIcon from "../../../../assets/User_List_Icons/edit.svg";
import deleteIcon from "../../../../assets/User_List_Icons/delete.svg";
import { Column } from "../../../../components/common/DataTable/commonDataTableTypes";
import AddOrUpdateEvent from "../AddOrUpdateEvent/AddOrUpdateEvent";
import searchIcon from "../../../../assets/search-icon.svg";
import eventListService from "./eventListService";
import debounce from "lodash/debounce";
import { useLogger, useToast } from "../../../../hooks";
import { LogLevel, ToastType } from "../../../../enums";
import { EventStatus } from "./eventListEnum";
import { IEvent } from "./eventListTypes";

const EventList: React.FC = () => {
  const [drawerOpened, { open: openDrawer, close: closeDrawer }] =
    useDisclosure(false);
  const [getAllEvents, setGetAllEvents] = useState<IEvent[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [eventId, setEventId] = useState<string>("");
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [searchInput, setSearchInput] = useState<string>("");
  const [activePage, setActivePage] = useState<number>(1);
  const [eventDetailsCount, SeteventDetailsCount] = useState<number>(0);
  const pageSize = 4;
  const { showToast } = useToast();

  const { log } = useLogger();

  const columns: Column[] = [
    { label: "Event Name", key: "eventName", tag: "eventName" },
    { label: "Event Banner Image", key: "eventImageUrl", tag: "imageUrl" },
    {
      label: "Event Description",
      key: "eventDescription",
      tag: "eventDescription",
    },
    { label: "Event Date", key: "eventDate", tag: "eventDate" },
    { label: "Actions", key: "actions", tag: "actions" },
  ];

  const getEvents = async (defaultPage?: number) => {
    try {
      const response = await eventListService.getEvents(
        defaultPage || currentPage,
        pageSize,
        searchFilter
      );
      log(LogLevel.INFO, "EventsList :: getEvents", response.data);
      setGetAllEvents(response.data.data.eventDetails);
      SeteventDetailsCount(response.data.data.eventDetailsCount);
    } catch (error) {
      log(LogLevel.ERROR, "EventsList :: getEvents", error);
    }
  };

  const handleEdit = (eventId: string) => {
    openDrawer();
    setEventId(eventId);
  };

  const closeSlider = () => {
    closeDrawer();
    setEventId("");
    getEvents(currentPage);
  };

  const handleUpdateEventStatus = async (
    eventId: string,
    status: EventStatus
  ) => {
    try {
      if (status === EventStatus.ACTIVE) {
        const isAnotherActiveEvent = getAllEvents.some(
          (event) =>
            event.status === EventStatus.ACTIVE && event.eventId !== eventId
        );

        if (isAnotherActiveEvent) {
          showToast(
            "You can make active one event at a time. Multiple event activation is not allowed.",
            "Error",
            ToastType.ERROR
          );
          return;
        }
      }
      const response = await eventListService.updateStatus(eventId, status);
      log(LogLevel.INFO, "EventList :: handleUpdateEventStatus", response.data);
      showToast(
        "Event status updated successfully",
        "Success",
        ToastType.SUCCESS
      );
      getEvents();
    } catch (error) {
      log(LogLevel.ERROR, "EventList :: handleUpdateEventStatus", error);
      showToast("Failed to update event status", "Error", ToastType.ERROR);
    }
  };

  const handleSearch = (value: string) => {
    if (value.length > 3) {
      setSearchFilter(value);
    } else if (value.length === 0) {
      setSearchFilter("");
    }
  };

  const debouncedHandleSearch = debounce(handleSearch, 300);

  useEffect(() => {
    getEvents();
  }, [currentPage, searchFilter]);

  return (
    <div>
      <h5 className="font-[500] text-2xl">Event Management</h5>

      <CommonDrawer
        opened={drawerOpened}
        onClose={closeSlider}
        closeButtonProps={{
          icon: <IconX size={20} stroke={2} />,
        }}
        title="Add Event"
      >
        <AddOrUpdateEvent eventId={eventId} closeSlider={closeSlider} />
      </CommonDrawer>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-0 mt-5">
        <div className="border border-[#C2C2C2] rounded-full px-3 py-1 flex items-center">
          <input
            type="search"
            className="w-full outline-none"
            placeholder="Search for events"
            // value={searchFilter}
            onChange={(e) => debouncedHandleSearch(e.target.value)}
          />
          <img src={searchIcon} alt="search-icon" />
        </div>
        <div className="flex justify-end">
          <Button style={{ background: "#990007" }} onClick={openDrawer}>
            + Add New Event
          </Button>
        </div>
      </div>

      <CommonDataTable
        columns={columns}
        data={getAllEvents}
        totalCount={eventDetailsCount}
        renderActions={(row: any) => (
          <div className="flex space-x-4">
            <Switch
              key={row.eventId}
              size="xs"
              className="mt-1 cursor-pointer"
              checked={row.status === EventStatus.ACTIVE}
              onChange={() =>
                handleUpdateEventStatus(
                  row.eventId,
                  row.status === EventStatus.ACTIVE
                    ? EventStatus.INACTIVE
                    : EventStatus.ACTIVE
                )
              }
            />

            <img
              src={editIcon}
              alt="Edit"
              className="cursor-pointer"
              onClick={() => handleEdit(row.eventId)}
            />

            <img
              src={deleteIcon}
              alt="Delete"
              className="cursor-pointer"
              onClick={() =>
                handleUpdateEventStatus(row.eventId, EventStatus.DELETED)
              }
            />
          </div>
        )}
        pageSize={pageSize}
        isPagination
        currentPage={activePage}
        setCurrentPage={setActivePage}
      />
    </div>
  );
};

export default EventList;
