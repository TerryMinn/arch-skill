import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Properties } from "@/generated/prisma";
import { PropertyListingType } from "@/types/property";
import { useTranslations } from "next-intl";
import { useSoftDeletePropertyMutate } from "../../hooks/use-property-view-model";
import { usePropertyStore } from "../../stores/use-property-store";

const SoftDeletePropertyModel = ({
  listType,
}: {
  listType: PropertyListingType;
}) => {
  const { setToSoftDelete, toSoftDelete } = usePropertyStore();

  const onOpenChange = () => {
    setToSoftDelete(null);
  };

  const { onSubmit } = useSoftDeletePropertyMutate({
    onOpenChange,
    property: toSoftDelete as Properties,
    listType,
  });

  const t = useTranslations("Properties");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toSoftDelete}
      onOpenChange={onOpenChange}
      description={t("softDeleteConfirmation", {
        name: toSoftDelete?.title as string,
      })}
    />
  );
};

export default SoftDeletePropertyModel;
