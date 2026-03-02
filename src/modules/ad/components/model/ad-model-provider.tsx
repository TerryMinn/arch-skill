"use client";

import DeleteAdModel from "./delete-ad-model";
import EditAdModel from "./edit-ad-model";

const AdModelProvider = () => {
  return (
    <>
      <DeleteAdModel />
      <EditAdModel />
    </>
  );
};

export default AdModelProvider;
