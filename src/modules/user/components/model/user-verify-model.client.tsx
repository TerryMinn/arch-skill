import ConfirmDialog from "@/components/shared/confirm-dialog";
import { UserI } from "@/types/user";
import { useTranslations } from "next-intl";
import { useSendVerificationEmail } from "../../hooks/use-user-view-model";
import { useUserActionsStore } from "../../stores/use-user-actions-store";

const UserVerifyModel = () => {
  const { setToSendVerification, toSendVerification } = useUserActionsStore();

  const onOpenChange = () => {
    setToSendVerification(null);
  };

  const { onSubmit, isPending } = useSendVerificationEmail({
    onOpenChange,
    user: toSendVerification as UserI,
  });

  const t = useTranslations("Users");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toSendVerification}
      onOpenChange={onOpenChange}
      isLoading={isPending}
      description={t("sendVerificationConfirmation", {
        name: toSendVerification?.name as string,
      })}
    />
  );
};

export default UserVerifyModel;
