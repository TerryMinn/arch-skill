import { PropertyType, Region } from "@/generated/prisma";
import ApproveAgentModel from "./approve-agent-model";
import DeleteAgentModel from "./delete-agent-model";
import EditAgentModel from "./edit-agent-model";
import RejectAgentModel from "./reject-agent-model";
import ViewAgentDetailModel from "./view-agent-detail-model";

const AgentModelProvider = ({
  regions,
  propertyTypes,
}: {
  regions: Region[];
  propertyTypes: PropertyType[];
}) => {
  return (
    <>
      <EditAgentModel regions={regions} propertyTypes={propertyTypes} />
      <DeleteAgentModel />
      <ApproveAgentModel />
      <RejectAgentModel />
      <ViewAgentDetailModel />
    </>
  );
};

export default AgentModelProvider;
