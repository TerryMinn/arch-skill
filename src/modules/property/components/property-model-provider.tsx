import React from "react";
import ApprovePropertyModel from "./model/approve-property-model";
import RejectPropertyModel from "./model/reject-property-model";
import ViewPaymentModel from "./model/view-payment-model";

const PropertyModelProvider = () => {
  return (
    <>
      <ApprovePropertyModel />
      <RejectPropertyModel />
      <ViewPaymentModel />
    </>
  );
};

export default PropertyModelProvider;
