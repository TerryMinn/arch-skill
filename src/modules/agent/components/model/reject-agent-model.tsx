import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Agent } from "@/generated/prisma";

import { useTranslations } from "next-intl";
import { useRejectAgentMutate } from "../../hooks/use-agent-view-model";
import { useAgentStore } from "../../stores/use-agent-store";

const RejectAgentModel = () => {
  const { toReject, setToReject } = useAgentStore();

  const onOpenChange = () => {
    setToReject(null);
  };

  const { onSubmit } = useRejectAgentMutate({
    onOpenChange,
    agent: toReject as Agent,
  });

  const t = useTranslations("Agents");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toReject}
      onOpenChange={onOpenChange}
      description={t("rejectConfirmation", { name: toReject?.name as string })}
    />
  );
};

export default RejectAgentModel;
