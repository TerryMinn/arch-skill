import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Properties } from "@/generated/prisma";
import { PropertyListingType } from "@/types/property";
import { useTranslations } from "next-intl";
import { useRestorePropertyMutate } from "../../hooks/use-property-view-model";
import { usePropertyStore } from "../../stores/use-property-store";

const RestorePropertyModel = ({
  listType,
}: {
  listType: PropertyListingType;
}) => {
  const { setToRestore, toRestore } = usePropertyStore();

  const onOpenChange = () => {
    setToRestore(null);
  };

  const { onSubmit } = useRestorePropertyMutate({
    onOpenChange,
    property: toRestore as Properties,
    listType,
  });

  const t = useTranslations("Properties");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toRestore}
      onOpenChange={onOpenChange}
      description={t("restoreConfirmation", {
        name: toRestore?.title as string,
      })}
    />
  );
};

export default RestorePropertyModel;
