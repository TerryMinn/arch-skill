import ConfirmDialog from "@/components/shared/confirm-dialog";
import { UserI } from "@/types/user";
import useUnbanUserMutation from "../../hooks/use-unban-user-mutation";
import { useUserActionsStore } from "../../hooks/use-user-actions-store";

const UnbanUserModel = () => {
  const { toUnban, setToUnban } = useUserActionsStore();

  const onOpenChange = () => {
    setToUnban(null);
  };

  const { unban, isPending } = useUnbanUserMutation({
    onOpenChange,
    user: toUnban as UserI,
  });

  console.log({ open: !!toUnban });

  return (
    <ConfirmDialog
      onConfirm={unban}
      open={!!toUnban}
      onOpenChange={onOpenChange}
      isLoading={isPending}
      description={`Are you sure you want to release the user ${toUnban?.name}?`}
    />
  );
};

export default UnbanUserModel;
