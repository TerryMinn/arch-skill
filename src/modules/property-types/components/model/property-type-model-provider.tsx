"use client";

import DeletePropertyTypeModel from "./delete-property-type-model";
import EditPropertyTypeModel from "./edit-property-type-model";

const PropertyTypeModelProvider = () => {
  return (
    <>
      <EditPropertyTypeModel />
      <DeletePropertyTypeModel />
    </>
  );
};

export default PropertyTypeModelProvider;
