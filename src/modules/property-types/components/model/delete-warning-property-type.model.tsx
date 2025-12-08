import ConfirmDialog from "@/components/shared/confirm-dialog";
import { useTranslations } from "next-intl";
import { usePropertyTypeStore } from "../../stores/use-property-type-store";

const DeleteWarningPropertyType = () => {
  const { setToWarn, toWarn } = usePropertyTypeStore();

  const onOpenChange = () => {
    setToWarn(null);
  };

  const t = useTranslations("PropertyTypes");

  return (
    <ConfirmDialog
      open={!!toWarn}
      onOpenChange={onOpenChange}
      description={t("deleteWarningText", { name: toWarn?.name as string })}
      title="Warning!"
      cancelBtnText="Close"
      hideConfirm
    />
  );
};

export default DeleteWarningPropertyType;
