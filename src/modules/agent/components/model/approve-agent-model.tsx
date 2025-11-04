import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Agent } from "@/generated/prisma";
import { useAgentStore } from "../../stores/use-agent-store";
import { useApproveAgentMutate } from "../../hooks/use-agent-view-model";

const ApproveAgentModel = () => {
  const { toApprove, setToApprove } = useAgentStore();

  const onOpenChange = () => {
    setToApprove(null);
  };

  const { onSubmit } = useApproveAgentMutate({
    onOpenChange,
    agent: toApprove as Agent,
  });

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toApprove}
      onOpenChange={onOpenChange}
      description={`Are you sure you want to approve this agent?`}
    />
  );
};

export default ApproveAgentModel;
