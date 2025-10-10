import ConfirmDialog from "@/components/shared/confirm-dialog";
import { UserI } from "@/types/user";
import { useUserActionsStore } from "../../stores/use-user-actions-store";
import { useDeleteUserMutation } from "../../hooks/use-user-view-model";

const DeleteUserModel = () => {
  const { setToDelete, toDelete } = useUserActionsStore();

  const onOpenChange = () => {
    setToDelete(null);
  };

  const { onSubmit } = useDeleteUserMutation({
    onOpenChange,
    user: toDelete as UserI,
  });

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toDelete}
      onOpenChange={onOpenChange}
      description={`Are you sure you want to delete the user ${toDelete?.name}? This action cannot be undone.`}
    />
  );
};

export default DeleteUserModel;
