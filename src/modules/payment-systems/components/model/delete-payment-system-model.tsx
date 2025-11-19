import ConfirmDialog from "@/components/shared/confirm-dialog";
import { PaymentSystem } from "@/generated/prisma";
import { useTranslations } from "next-intl";
import { useDeletePaymentSystemMutation } from "../../hooks/use-payment-system-view-model";
import { usePaymentSystemStore } from "../../stores/use-payment-system-store";

const DeletePaymentSystemModel = () => {
  const { setToDelete, toDelete } = usePaymentSystemStore();

  const onOpenChange = () => {
    setToDelete(null);
  };

  const { onSubmit } = useDeletePaymentSystemMutation({
    onOpenChange,
    paymentSystem: toDelete as PaymentSystem,
  });

  const t = useTranslations("PaymentSystems");

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toDelete}
      onOpenChange={onOpenChange}
      description={t("deleteConfirmation", { name: toDelete?.name as string })}
    />
  );
};

export default DeletePaymentSystemModel;
