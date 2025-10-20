import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Properties } from "@/generated/prisma";
import { usePropertyStore } from "../../stores/use-property-store";
import { useRejectPropertyMutation } from "../../hooks/use-property-view-model";

const RejectPropertyModel = () => {
  const { toReject, setToReject } = usePropertyStore();

  const onOpenChange = () => {
    setToReject(null);
  };

  const { onSubmit } = useRejectPropertyMutation({
    onOpenChange,
    property: toReject as Properties,
  });

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toReject}
      onOpenChange={onOpenChange}
      description={`Are you sure you want to reject this post?`}
    />
  );
};

export default RejectPropertyModel;
