import { defaultStatements, adminAc } from "better-auth/plugins/admin/access";
import { createAccessControl } from "better-auth/plugins/access";

export const statement = {
  ...defaultStatements,
  agent: ["create", "update", "delete", "approve", "reject"],
  property: ["change-status"],
} as const;

export const ac = createAccessControl(statement);

export const adminRole = ac.newRole({
  agent: ["create", "update", "delete", "approve", "reject"],
  property: ["change-status"],
  ...adminAc.statements,
});

export const userRole = ac.newRole({
  user: ["list"],
  agent: [],
  property: [],
});
