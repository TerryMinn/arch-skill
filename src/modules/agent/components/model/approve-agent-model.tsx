import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Agent } from "@/generated/prisma";
import { useTranslations } from "next-intl";
import { useApproveAgentMutate } from "../../hooks/use-agent-view-model";
import { useAgentStore } from "../../stores/use-agent-store";

const ApproveAgentModel = () => {
  const { toApprove, setToApprove } = useAgentStore();

  const onOpenChange = () => {
    setToApprove(null);
  };

  const { onSubmit } = useApproveAgentMutate({
    onOpenChange,
    agent: toApprove as Agent,
  });

  const t = useTranslations("Agents");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toApprove}
      onOpenChange={onOpenChange}
      description={t("approveConfirmation", {
        name: toApprove?.name as string,
      })}
    />
  );
};

export default ApproveAgentModel;
