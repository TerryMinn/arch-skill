import ConfirmDialog from "@/components/shared/confirm-dialog";
import { UserI } from "@/types/user";
import { useUserActionsStore } from "../../hooks/use-user-actions-store";
import useDeleteUserMutation from "../../hooks/use-delete-user-mutation";

const DeleteUserModel = () => {
  const { setToDelete, toDelete } = useUserActionsStore();

  const onOpenChange = () => {
    setToDelete(null);
  };

  const { send, isPending } = useDeleteUserMutation({
    onOpenChange,
    user: toDelete as UserI,
  });

  return (
    <ConfirmDialog
      onConfirm={send}
      open={!!toDelete}
      onOpenChange={onOpenChange}
      isLoading={isPending}
      description={`Are you sure you want to delete the user ${toDelete?.name}? This action cannot be undone.`}
    />
  );
};

export default DeleteUserModel;
