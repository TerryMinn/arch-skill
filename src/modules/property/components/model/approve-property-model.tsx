import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Properties } from "@/generated/prisma";
import { PropertyListingType } from "@/types/property";
import { useTranslations } from "next-intl";
import { useApprovePropertyMutate } from "../../hooks/use-property-view-model";
import { usePropertyStore } from "../../stores/use-property-store";

const ApprovePropertyModel = ({
  listType,
}: {
  listType: PropertyListingType;
}) => {
  const { toApprove, setToApprove } = usePropertyStore();

  const onOpenChange = () => {
    setToApprove(null);
  };

  const { onSubmit } = useApprovePropertyMutate({
    onOpenChange,
    property: toApprove as Properties,
    listType,
  });

  const t = useTranslations("Properties");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toApprove}
      onOpenChange={onOpenChange}
      description={t("approveConfirmation")}
    />
  );
};

export default ApprovePropertyModel;
