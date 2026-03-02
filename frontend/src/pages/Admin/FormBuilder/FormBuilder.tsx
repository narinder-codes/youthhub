import React, { useRef, useState } from "react";
import FormBuilderList from "./FormBuilderList/FormBuilderList";
import { useLocation } from "react-router-dom";
import { MenuAccess } from "../../../enums";

const FormBuilder = () => {
  const location = useLocation();
  const access = location.state ? location.state.access : MenuAccess.READ;
  const formBuilderListRef = useRef<{ refresh: () => void } | null>(null);

  const [formBuilderId, setFormBuilderId] = useState<number | null>(null);
  return (
    <div className="p-5">
      <FormBuilderList />
    </div>
  );
};

export default FormBuilder;
