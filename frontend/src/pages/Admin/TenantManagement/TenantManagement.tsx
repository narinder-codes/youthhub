import React from "react";
import TenantList from "./TenantList/TenantList";
import { useLocation } from "react-router-dom";
import { MenuAccess } from "../../../enums";

const TenantManagement: React.FC = () => {
    const location = useLocation();
    const access = location.state ? location.state.access : MenuAccess.READ;
    const menuName = location.state ? location.state.menu_name : "Tenant Management";

    return (
        <div className="p-5">
            <TenantList access={access} />
        </div>
    );
};

export default TenantManagement;
