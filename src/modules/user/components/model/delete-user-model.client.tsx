import ConfirmDialog from "@/components/shared/confirm-dialog";
import { UserI } from "@/types/user";
import { useTranslations } from "next-intl";
import { useDeleteUserMutation } from "../../hooks/use-user-view-model";
import { useUserActionsStore } from "../../stores/use-user-actions-store";

const DeleteUserModel = () => {
  const { setToDelete, toDelete } = useUserActionsStore();

  const onOpenChange = () => {
    setToDelete(null);
  };

  const { onSubmit } = useDeleteUserMutation({
    onOpenChange,
    user: toDelete as UserI,
  });

  const t = useTranslations("Users");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toDelete}
      onOpenChange={onOpenChange}
      description={t("deleteConfirmation", { name: toDelete?.name as string })}
    />
  );
};

export default DeleteUserModel;
