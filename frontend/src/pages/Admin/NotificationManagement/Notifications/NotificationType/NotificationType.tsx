import React from "react";
import { Checkbox, Card, Text, Stack, Button } from "@mantine/core";

interface NotificationTypeProps {
  payload: {
    notificationPlatform: number[];
  };
  setPayload: React.Dispatch<React.SetStateAction<any>>;
}

const NotificationType: React.FC<NotificationTypeProps> = ({ payload, setPayload }) => {
  const handleCheckboxChange = (platformId: number, checked: boolean) => {
    setPayload((prev: { notificationPlatform: any[]; }) => ({
      ...prev,
      notificationPlatform: checked
        ? [...prev.notificationPlatform, platformId]
        : prev.notificationPlatform.filter((id) => id !== platformId),
    }));
  };

  return (
    <div className="flex items-center justify-center mt-32">
      <Card
        shadow="sm"
        padding="lg"
        radius="lg"
        withBorder
        className="space-y-3 w-full max-w-xl"
      >
        <Text className="text-center" size="lg" mb="md">
          Select Notification Type
        </Text>
        <Stack>
          <Checkbox
            label="WhatsApp"
            checked={payload.notificationPlatform.includes(1)}
            onChange={(e) => handleCheckboxChange(1, e.target.checked)}
          />
          <Checkbox
            label="Email"
            checked={payload.notificationPlatform.includes(2)}
            onChange={(e) => handleCheckboxChange(2, e.target.checked)}
          />
        </Stack>
      </Card>
      <div
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
        }}
      >
        {/* <Button variant="filled" color="#990007" radius="md">
          Next
        </Button> */}
      </div>
    </div>
  );
};

export default NotificationType;
