import { createAccessControl } from "better-auth/plugins/access";
import { adminAc, defaultStatements } from "better-auth/plugins/admin/access";

export const statement = {
  ...defaultStatements,
  agent: ["create", "update", "delete", "approve", "reject"],
  property: ["change-status", "soft-delete", "restore", "delete"],
  paymentSystem: ["create", "update", "delete"],
  ad: ["create", "update", "delete"],
  appGuide: ["create", "update", "delete"],
  propertyType: ["create", "update", "delete"],
} as const;

export const ac = createAccessControl(statement);

export const adminRole = ac.newRole({
  agent: ["create", "update", "delete", "approve", "reject"],
  property: ["change-status", "soft-delete", "restore", "delete"],
  paymentSystem: ["create", "update", "delete"],
  ad: ["create", "update", "delete"],
  appGuide: ["create", "update", "delete"],
  propertyType: ["create", "update", "delete"],

  ...adminAc.statements,
});

export const userRole = ac.newRole({
  user: ["list"],
  agent: [],
  property: [],
  paymentSystem: [],
  propertyType: [],
  ad: [],
  appGuide: [],
});
