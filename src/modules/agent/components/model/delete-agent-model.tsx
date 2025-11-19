import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Agent } from "@/generated/prisma";
import { useTranslations } from "next-intl";
import { useDeleteAgentMutation } from "../../hooks/use-agent-view-model";
import { useAgentStore } from "../../stores/use-agent-store";

const DeleteAgentModel = () => {
  const { setToDelete, toDelete } = useAgentStore();

  const onOpenChange = () => {
    setToDelete(null);
  };

  const { onSubmit } = useDeleteAgentMutation({
    onOpenChange,
    agent: toDelete as Agent,
  });

  const t = useTranslations("Agents");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toDelete}
      onOpenChange={onOpenChange}
      description={t("deleteConfirmation", { name: toDelete?.name as string })}
    />
  );
};

export default DeleteAgentModel;
