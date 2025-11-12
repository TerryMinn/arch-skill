import ConfirmDialog from "@/components/shared/confirm-dialog";
import { PaymentSystem } from "@/generated/prisma";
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

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toDelete}
      onOpenChange={onOpenChange}
      description={`Are you sure you want to delete the payment system ${toDelete?.name}? This action cannot be undone.`}
    />
  );
};

export default DeletePaymentSystemModel;
