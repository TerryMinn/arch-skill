import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Ad } from "@/generated/prisma";
import { useTranslations } from "next-intl";
import { useDeleteAdMutation } from "../../hooks/use-ad-view-model";
import { useAdStore } from "../../stores/use-ad-store";

const DeleteAdModel = () => {
  const { setToDelete, toDelete } = useAdStore();

  const onOpenChange = () => {
    setToDelete(null);
  };

  const { onSubmit } = useDeleteAdMutation({
    onOpenChange,
    ad: toDelete as Ad,
  });

  const t = useTranslations("Ad");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toDelete}
      onOpenChange={onOpenChange}
      description={t("deleteConfirmation")}
    />
  );
};

export default DeleteAdModel;
