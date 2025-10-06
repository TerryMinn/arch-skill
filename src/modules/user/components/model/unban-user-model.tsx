import ConfirmDialog from "@/components/shared/confirm-dialog";
import { UserI } from "@/types/user";
import useUnbanUserMutation from "../../hooks/use-unban-user-mutation";
import { useUserActionsStore } from "../../hooks/use-user-actions-store";

const UnbanUserModel = () => {
  const { toUnban, setToUnban } = useUserActionsStore();

  const onOpenChange = () => {
    setToUnban(null);
  };

  const { handleUnban } = useUnbanUserMutation({
    onOpenChange,
    user: toUnban as UserI,
  });

  return (
    <ConfirmDialog
      onConfirm={handleUnban}
      open={!!toUnban}
      onOpenChange={onOpenChange}
      description={`Are you sure you want to release the user ${toUnban?.name}?`}
    />
  );
};

export default UnbanUserModel;
