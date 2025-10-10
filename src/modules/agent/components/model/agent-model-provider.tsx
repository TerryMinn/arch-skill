import React from "react";
import EditAgentModel from "./edit-agent-model";
import DeleteAgentModel from "./delete-agent-model";

const AgentModelProvider = () => {
  return (
    <>
      <EditAgentModel />
      <DeleteAgentModel />
    </>
  );
};

export default AgentModelProvider;
