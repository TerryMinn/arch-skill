import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Agent } from "@/generated/prisma";

import { useAgentStore } from "../../stores/use-agent-store";
import { useRejectAgentMutate } from "../../hooks/use-agent-view-model";

const RejectAgentModel = () => {
  const { toReject, setToReject } = useAgentStore();

  const onOpenChange = () => {
    setToReject(null);
  };

  const { onSubmit } = useRejectAgentMutate({
    onOpenChange,
    agent: toReject as Agent,
  });

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toReject}
      onOpenChange={onOpenChange}
      description={`Are you sure you want to reject this property?`}
    />
  );
};

export default RejectAgentModel;
