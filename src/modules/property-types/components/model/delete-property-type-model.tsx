import ConfirmDialog from "@/components/shared/confirm-dialog";
import { PropertyType } from "@/generated/prisma";
import { useTranslations } from "next-intl";
import { useDeletePropertyTypeMutation } from "../../hooks/use-property-type-view-model";
import { usePropertyTypeStore } from "../../stores/use-property-type-store";

const DeletePropertyTypeModel = () => {
  const { setToDelete, toDelete } = usePropertyTypeStore();

  const onOpenChange = () => {
    setToDelete(null);
  };

  const { onSubmit } = useDeletePropertyTypeMutation({
    onOpenChange,
    propertyType: toDelete as PropertyType,
  });

  const t = useTranslations("PropertyTypes");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toDelete}
      onOpenChange={onOpenChange}
      description={t("deleteConfirmation", { name: toDelete?.name as string })}
    />
  );
};

export default DeletePropertyTypeModel;
