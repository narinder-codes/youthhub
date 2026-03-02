import React, { useEffect, useState } from "react";
import { Radio, Text, Button, rem } from "@mantine/core";
import { DatePickerInput, TimeInput } from "@mantine/dates";
import { IconClock } from "@tabler/icons-react";
import { IconCalendar } from "@tabler/icons-react";

interface ScheduleNotificationProps {
  setPayload: React.Dispatch<React.SetStateAction<any>>;
  payload: any;
  setScheduleOption: any;
  scheduleOption: any;
}

const ScheduleNotification: React.FC<ScheduleNotificationProps> = ({
  setPayload,
  payload,
  setScheduleOption,
  scheduleOption,
}) => {
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string>("");

  const icon = (
    <IconCalendar style={{ width: rem(18), height: rem(18) }} stroke={1.5} />
  );
  const icon2 = (
    <IconClock style={{ width: rem(16), height: rem(16) }} stroke={1.5} />
  );

  const handleScheduleChange = () => {
    if (scheduleOption === "later" && date && time) {
      const [hours, minutes] = time.split(":");
      const scheduledDate = new Date(date);
      scheduledDate.setHours(parseInt(hours, 10));
      scheduledDate.setMinutes(parseInt(minutes, 10));
      scheduledDate.setSeconds(0);
      scheduledDate.setMilliseconds(0);

      setPayload((prev: any) => ({
        ...prev,
        isScheduled: true,
        scheduledTime: scheduledDate.toISOString(),
      }));
    } else {
      setPayload((prev: any) => ({
        ...prev,
        isScheduled: false,
        scheduledTime: "",
      }));
    }
  };

  useEffect(() => {
    handleScheduleChange();
  }, [scheduleOption, date, time]);

  return (
    <>
      <div className="bg-white p-6 rounded-xl shadow-md mt-10 max-w-xl h-auto mx-auto">
        <Text className="text-center font-medium mb-4" size="lg">
          Schedule Notification
        </Text>
        <Radio.Group
          value={scheduleOption}
          onChange={setScheduleOption}
          className="space-y-4"
        >
          <Radio
            value="immediately"
            label={<Text size="md">Immediately</Text>}
            className="mb-4"
          />
          <Radio
            value="later"
            label={<Text size="md">Schedule for later</Text>}
          />
        </Radio.Group>

        {scheduleOption === "later" && (
          <div className="mt-6 pl-12 space-y-4">
            <DatePickerInput
              leftSection={icon}
              leftSectionPointerEvents="none"
              value={date}
              onChange={setDate}
              placeholder="Pick a date"
              label="Select Date"
              className="w-1/2"
            />
            <TimeInput
              placeholder="Pick a time"
              label="Select Time"
              className="w-1/2"
              leftSection={icon2}
              leftSectionPointerEvents="none"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default ScheduleNotification;