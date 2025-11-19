import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Properties } from "@/generated/prisma";
import { PropertyListingType } from "@/types/property";
import { useTranslations } from "next-intl";
import { useRejectPropertyMutate } from "../../hooks/use-property-view-model";
import { usePropertyStore } from "../../stores/use-property-store";

const RejectPropertyModel = ({
  listType,
}: {
  listType: PropertyListingType;
}) => {
  const { toReject, setToReject } = usePropertyStore();

  const onOpenChange = () => {
    setToReject(null);
  };

  const { onSubmit } = useRejectPropertyMutate({
    onOpenChange,
    property: toReject as Properties,
    listType,
  });
  const t = useTranslations("Properties");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toReject}
      onOpenChange={onOpenChange}
      description={t("rejectConfirmation")}
    />
  );
};

export default RejectPropertyModel;
