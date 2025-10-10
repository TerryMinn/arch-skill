import ConfirmDialog from "@/components/shared/confirm-dialog";
import { useAgentStore } from "../../stores/use-agent-store";
import { Agent } from "@/generated/prisma";
import { useDeleteAgentMutation } from "../../hooks/use-agent-view-model";

const DeleteAgentModel = () => {
  const { setToDelete, toDelete } = useAgentStore();

  const onOpenChange = () => {
    setToDelete(null);
  };

  const { onSubmit } = useDeleteAgentMutation({
    onOpenChange,
    agent: toDelete as Agent,
  });

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toDelete}
      onOpenChange={onOpenChange}
      description={`Are you sure you want to delete the agent ${toDelete?.name}? This action cannot be undone.`}
    />
  );
};

export default DeleteAgentModel;
