import React from "react";
import Notifications from "./Notifications/Notifications";

const NotificationManagement: React.FC = () => {
  return (
    <div className="p-4 sm:p-5 lg:p-8 h-screen overflow-y-auto bg-[#fff6f2]">
      <Notifications />
    </div>
  );
};

export default NotificationManagement;
