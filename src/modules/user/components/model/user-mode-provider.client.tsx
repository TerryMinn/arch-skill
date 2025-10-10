"use client";
import React from "react";
import UnbanUserModel from "./unban-user-model.client";
import UserVerifyModel from "./user-verify-model.client";
import BanUserModel from "./ban-user-model.client";
import DeleteUserModel from "./delete-user-model.client";
import EditUserModel from "./edit-user-model.client";
import SetAgentModel from "./set-agent-model.client";

const UserModelProvider = () => {
  return (
    <>
      <UnbanUserModel />
      <UserVerifyModel />
      <BanUserModel />
      <DeleteUserModel />
      <EditUserModel />
      <SetAgentModel />
    </>
  );
};

export default UserModelProvider;
