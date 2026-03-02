import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button, Image, Textarea } from "@mantine/core";
import backArrow from "../../../../assets/backArrow.svg";
import customerSupportListService from "../CustomerSupportList/customerSupportListService";
import { LogLevel } from "../../../../enums";
import { useLogger } from "../../../../hooks";

const AddOrUpdateCustomerSupport: React.FC = () => {
  const navigate = useNavigate();
  const { log } = useLogger();
  const { state } = useLocation();
  const { requestDetails } = state || {};
  const [replyText, setReplyText] = useState("");

  console.log(requestDetails, "test requestDetails");

  if (!requestDetails) {
    return (
      <div className="p-10">
        <h2>No data available for this request.</h2>
        <Button onClick={() => navigate("/support-requests")}>Go Back</Button>
      </div>
    );
  }

  const supportRequestHandle = async () => {
    try {
      const response = await customerSupportListService.replySupportRequest(
        requestDetails.requestId,
        replyText
      );
      log(LogLevel.INFO, "Support reply sent", response.data);
      setReplyText("");
    } catch (error) {
      log(LogLevel.ERROR, "Error sending support reply", error);
    }
  };

  return (
    <div className="px-10">
      <div
        className="flex items-center cursor-pointer"
        onClick={() => navigate("/support-requests")}
      >
        <Image src={backArrow} alt="Back Arrow" className="w-6 h-6" />
        <h3 className="text-2xl my-4 ps-2 mt-6">
          {`${requestDetails.firstName || ""} ${
            requestDetails.lastName || ""
          } (${requestDetails.emailId})`}
        </h3>
      </div>
      <div>
        <div className="border border-[#C2C2C2] rounded-xl p-4 mt-4">
          <div className="border-b border-[#000]">
            <p className="pb-2">
              <span className="font-medium">Subject:</span>{" "}
              {requestDetails.subject}
            </p>
          </div>
          <div className="py-4">
            <p className="text-base font-light">{requestDetails.message}</p>
          </div>
          <div className="my-4">
            <Textarea
              placeholder="Enter your reply here"
              value={replyText}
              onChange={(event) => setReplyText(event.currentTarget.value)}
              radius="md"
            />
          </div>
          <Button
            variant="filled"
            onClick={supportRequestHandle}
            color="#990007"
          >
            Reply
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddOrUpdateCustomerSupport;
