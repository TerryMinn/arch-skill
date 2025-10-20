import React from "react";
import ApprovePropertyModel from "./model/approve-property-model";
import RejectPropertyModel from "./model/reject-property-model";

const PropertyModelProvider = () => {
  return (
    <>
      <ApprovePropertyModel />
      <RejectPropertyModel />
    </>
  );
};

export default PropertyModelProvider;
