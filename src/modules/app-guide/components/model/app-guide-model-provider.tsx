"use client";

import DeleteAppGuideModel from "./delete-app-guide-model";
import EditAppGuideModel from "./edit-app-guide-model";

const AppGuideModelProvider = () => {
  return (
    <>
      <DeleteAppGuideModel />
      <EditAppGuideModel />
    </>
  );
};

export default AppGuideModelProvider;
