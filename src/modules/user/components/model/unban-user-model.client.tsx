import ConfirmDialog from "@/components/shared/confirm-dialog";
import { UserI } from "@/types/user";
import { useTranslations } from "next-intl";
import { useUnbanUserMutation } from "../../hooks/use-user-view-model";
import { useUserActionsStore } from "../../stores/use-user-actions-store";

const UnbanUserModel = () => {
  const { toUnban, setToUnban } = useUserActionsStore();

  const onOpenChange = () => {
    setToUnban(null);
  };

  const { onSubmit } = useUnbanUserMutation({
    onOpenChange,
    user: toUnban as UserI,
  });

  const t = useTranslations("Users");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toUnban}
      onOpenChange={onOpenChange}
      description={t("unbanConfirmation", { name: toUnban?.name as string })}
    />
  );
};

export default UnbanUserModel;
