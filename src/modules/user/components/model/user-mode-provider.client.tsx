"use client";
import { PropertyType, Region } from "@/generated/prisma";
import BanUserModel from "./ban-user-model.client";
import DeleteUserModel from "./delete-user-model.client";
import EditUserModel from "./edit-user-model.client";
import SetAgentModel from "./set-agent-model.client";
import UnbanUserModel from "./unban-user-model.client";
import UserVerifyModel from "./user-verify-model.client";

const UserModelProvider = ({
  regions,
  propertyTypes,
}: {
  regions: Region[];
  propertyTypes: PropertyType[];
}) => {
  return (
    <>
      <UnbanUserModel />
      <UserVerifyModel />
      <BanUserModel />
      <DeleteUserModel />
      <EditUserModel />
      <SetAgentModel regions={regions} propertyTypes={propertyTypes} />
    </>
  );
};

export default UserModelProvider;
