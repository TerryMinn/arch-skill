"use client";

import DeletePaymentSystemModel from "./delete-payment-system-model";
import EditPaymentSystemModel from "./edit-payment-system-model.client";

const PaymentSystemModelProvider = () => {
  return (
    <>
      <EditPaymentSystemModel />
      <DeletePaymentSystemModel />
    </>
  );
};

export default PaymentSystemModelProvider;
