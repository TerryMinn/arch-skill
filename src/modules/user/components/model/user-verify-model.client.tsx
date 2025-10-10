import ConfirmDialog from "@/components/shared/confirm-dialog";
import { UserI } from "@/types/user";
import { useUserActionsStore } from "../../stores/use-user-actions-store";
import { useSendVerificationEmail } from "../../hooks/use-user-view-model";

const UserVerifyModel = () => {
  const { setToSendVerification, toSendVerification } = useUserActionsStore();

  const onOpenChange = () => {
    setToSendVerification(null);
  };

  const { onSubmit, isPending } = useSendVerificationEmail({
    onOpenChange,
    user: toSendVerification as UserI,
  });

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toSendVerification}
      onOpenChange={onOpenChange}
      isLoading={isPending}
      description={`Are you sure you want to send verification email to ${toSendVerification?.name}? This action cannot be undone.`}
    />
  );
};

export default UserVerifyModel;
