import ConfirmDialog from "@/components/shared/confirm-dialog";
import { useTranslations } from "next-intl";
import { useDeleteAppGuideMutation } from "../../hooks/use-app-guide-view-model";
import { useAppGuideStore } from "../../stores/use-app-guide-store";

const DeleteAppGuideModel = () => {
  const { setToDelete, toDelete } = useAppGuideStore();

  const onOpenChange = () => {
    setToDelete(null);
  };

  const { onSubmit } = useDeleteAppGuideMutation({
    onOpenChange,
    appGuide: toDelete as never,
  });

  const t = useTranslations("AppGuide");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toDelete}
      onOpenChange={onOpenChange}
      description={t("deleteConfirmation")}
    />
  );
};

export default DeleteAppGuideModel;
