import React from "react";
import { Text, Textarea, Button } from "@mantine/core";

interface MessageDescriptionProps {
  payload: any;
  setPayload: React.Dispatch<React.SetStateAction<any>>;
}

const MessageDescription: React.FC<MessageDescriptionProps> = ({
  payload,
  setPayload,
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setPayload((prev: any) => ({
      ...prev,
      notificationDescription: event.target.value,
    }));
  };

  return (
    <>
      <div className="bg-white p-6 rounded-xl shadow-md mt-10 max-w-4xl h-96 mx-auto">
        <Text className="text-center font-medium " size="lg" mb="md">
          Message Description
        </Text>
        <Textarea
          placeholder="Enter the message to Broadcast to the users"
          className="mt-4 h-full"
          radius="md"
          size="md"
          value={payload.notificationDescription}
          onChange={handleChange}
          autosize
          minRows={11}
          maxRows={10}
          styles={{
            input: {
              borderColor: "#E2E8F0",
              borderWidth: "3px",
              width: "100%",
              height: "100%",
            },
          }}
        />
      </div>
      <div className="fixed bottom-5 w-full flex items-center justify-between px-5">
        {/* <div>
          <Button variant="filled" color="#990007" radius="md">
            Previous
          </Button>
        </div>
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
          }}
        >
          <Button variant="filled" color="#990007" radius="md">
            Next
          </Button>
        </div> */}
      </div>
    </>
  );
};

export default MessageDescription;
