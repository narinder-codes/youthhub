import React, { useState } from "react";
import { Button, Stepper } from "@mantine/core";
import MessageDescription from "./MessageDescription/MessageDescription";
import ScheduleNotification from "./ScheduleNotification/ScheduleNotification";
import NotificationType from "./NotificationType/NotificationType";
import UserGroup from "./UserGroup/UserGroup";
import notificationService from "./notificationService";

const Notifications: React.FC = () => {
  const [active, setActive] = useState(0);
  const [payload, setPayload] = useState({
    notifiedTo: [] as string[],
    notificationDescription: "",
    notificationPlatform: [] as number[],
    isScheduled: false,
    scheduledTime: "",
  });
  const [scheduleOption, setScheduleOption] = useState<string>("immediately");

  const nextStep = () =>
    setActive((current) =>
      current < steps.length - 1 ? current + 1 : current
    );

  const prevStep = () =>
    setActive((current) => (current > 0 ? current - 1 : current));

  const handleNotificationSubmission = async () => {
    try {
      const response = await notificationService.createNotifications(payload);
      console.log("Notification created successfully:", response.data);
      alert("Notification created successfully!");

     
      setActive(0); 
      setPayload({
        notifiedTo: [],
        notificationDescription: "",
        notificationPlatform: [],
        isScheduled: false,
        scheduledTime: "",
      });
      setScheduleOption("immediately"); 
    } catch (error: any) {
      console.error("Error creating notification:", error);
      alert(
        error.response?.data?.message ||
          "Failed to create notification. Please try again."
      );
    }
  };

  const steps = [
    <NotificationType
      key="select-notification-type"
      payload={payload}
      setPayload={setPayload}
    />,
    <UserGroup
      key="select-user-group"
      payload={payload}
      setPayload={setPayload}
    />,
    <MessageDescription
      key="message-description"
      payload={payload}
      setPayload={setPayload}
    />,
    <ScheduleNotification
      key="schedule-notification"
      payload={payload}
      setPayload={setPayload}
      setScheduleOption={setScheduleOption}
      scheduleOption={scheduleOption}
    />,
  ];

  return (
    <div className="px-4">
      <div className="flex items-center cursor-pointer">
        <h2 className="text-xl sm:text-2xl font-medium">
          Notification Management
        </h2>
      </div>

      <div className="max-w-screen-lg mx-auto">
        <Stepper
          active={active}
          size="xs"
          styles={{ steps: { padding: "1rem" } }}
        >
          {steps.map((step, index) => (
            <Stepper.Step
              key={index}
              label={`Step ${index + 1}`}
              styles={{
                step: { position: "relative" },
                stepLabel: {
                  position: "absolute",
                  left: "0",
                  bottom: "-1.5rem",
                  whiteSpace: "nowrap",
                },
              }}
            >
              {step}
            </Stepper.Step>
          ))}
        </Stepper>

        {active < steps.length && (
          <div className="flex justify-between mt-6">
            <Button
              variant="filled"
              color="#990007"
              radius="md"
              disabled={active === 0}
              onClick={prevStep}
            >
              Previous
            </Button>
            {active === 0 ? (
              <Button
                variant="filled"
                color="#990007"
                radius="md"
                disabled={payload?.notificationPlatform.length === 0}
                onClick={() => nextStep()}
              >
                Next
              </Button>
            ) : active === 1 ? (
              <Button
                variant="filled"
                color="#990007"
                radius="md"
                disabled={payload?.notifiedTo.length === 0}
                onClick={() => nextStep()}
              >
                Next
              </Button>
            ) : active === 2 ? (
              <Button
                variant="filled"
                color="#990007"
                radius="md"
                disabled={payload?.notificationDescription === ""}
                onClick={() => nextStep()}
              >
                Next
              </Button>
            ) : (
              <Button
                variant="filled"
                color="#990007"
                radius="md"
                disabled={
                  scheduleOption === "immediately"
                    ? false
                    : payload?.scheduledTime === ""
                }
                onClick={() => handleNotificationSubmission()}
              >
                {active === 3 ? "Send Notification" : "Next"}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;