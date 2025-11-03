import React from "react";
import EditAgentModel from "./edit-agent-model";
import DeleteAgentModel from "./delete-agent-model";
import ApproveAgentModel from "./approve-agent-model";
import RejectAgentModel from "./reject-agent-model";
import ViewAgentDetailModel from "./view-agent-detail-model";

const AgentModelProvider = () => {
  return (
    <>
      <EditAgentModel />
      <DeleteAgentModel />
      <ApproveAgentModel />
      <RejectAgentModel />
      <ViewAgentDetailModel />
    </>
  );
};

export default AgentModelProvider;
