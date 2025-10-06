import ConfirmDialog from "@/components/shared/confirm-dialog";
import { UserI } from "@/types/user";
import useSendVerificationEmail from "../../hooks/use-send-verification-email";
import { useUserActionsStore } from "../../hooks/use-user-actions-store";

const UserVerifyModel = () => {
  const { setToSendVerification, toSendVerification } = useUserActionsStore();

  const onOpenChange = () => {
    setToSendVerification(null);
  };

  const { handleSend, isPending } = useSendVerificationEmail({
    onOpenChange,
    user: toSendVerification as UserI,
  });

  return (
    <ConfirmDialog
      onConfirm={handleSend}
      open={!!toSendVerification}
      onOpenChange={onOpenChange}
      isLoading={isPending}
      description={`Are you sure you want to send verification email to ${toSendVerification?.name}? This action cannot be undone.`}
    />
  );
};

export default UserVerifyModel;
