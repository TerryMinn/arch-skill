import ConfirmDialog from "@/components/shared/confirm-dialog";
import { UserI } from "@/types/user";
import { useUserActionsStore } from "../../stores/use-user-actions-store";
import { useUnbanUserMutation } from "../../hooks/use-user-view-model";

const UnbanUserModel = () => {
  const { toUnban, setToUnban } = useUserActionsStore();

  const onOpenChange = () => {
    setToUnban(null);
  };

  const { onSubmit } = useUnbanUserMutation({
    onOpenChange,
    user: toUnban as UserI,
  });

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toUnban}
      onOpenChange={onOpenChange}
      description={`Are you sure you want to release the user ${toUnban?.name}?`}
    />
  );
};

export default UnbanUserModel;
