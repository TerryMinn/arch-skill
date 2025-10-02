import ConfirmDialog from "@/components/shared/confirm-dialog";
import { UserI } from "@/types/user";
import useSendVerificationEmail from "../../hooks/use-send-verification-email";

type UserVerifyModelProps = {
  open: boolean;
  onOpenChange: () => void;
  user: UserI;
};

const UserVerifyModel = ({
  open,
  user,
  onOpenChange,
}: UserVerifyModelProps) => {
  const { send, isPending } = useSendVerificationEmail({ onOpenChange, user });

  return (
    <ConfirmDialog
      onConfirm={send}
      open={open}
      onOpenChange={onOpenChange}
      isLoading={isPending}
      description={`Are you sure you want to send verification email to ${user?.name}? This action cannot be undone.`}
    />
  );
};

export default UserVerifyModel;
