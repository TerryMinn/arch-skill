import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Properties } from "@/generated/prisma";
import { PropertyListingType } from "@/types/property";
import { useTranslations } from "next-intl";
import { useDeletePropertyMutate } from "../../hooks/use-property-view-model";
import { usePropertyStore } from "../../stores/use-property-store";

const DeletePropertyModel = ({
  listType,
}: {
  listType: PropertyListingType;
}) => {
  const { setToDelete, toDelete } = usePropertyStore();

  const onOpenChange = () => {
    setToDelete(null);
  };

  const { onSubmit } = useDeletePropertyMutate({
    onOpenChange,
    property: toDelete as Properties,
    listType,
  });

  const t = useTranslations("Properties");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toDelete}
      onOpenChange={onOpenChange}
      description={t("deleteConfirmation", {
        name: toDelete?.title as string,
      })}
    />
  );
};

export default DeletePropertyModel;
