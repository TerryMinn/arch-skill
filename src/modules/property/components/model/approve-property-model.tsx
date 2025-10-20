import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Properties } from "@/generated/prisma";
import { usePropertyStore } from "../../stores/use-property-store";
import { useApprovePropertyMutation } from "../../hooks/use-property-view-model";

const ApprovePropertyModel = () => {
  const { toApprove, setToApprove } = usePropertyStore();

  const onOpenChange = () => {
    setToApprove(null);
  };

  const { onSubmit } = useApprovePropertyMutation({
    onOpenChange,
    property: toApprove as Properties,
  });

  return (
    <ConfirmDialog
      onConfirm={onSubmit}
      open={!!toApprove}
      onOpenChange={onOpenChange}
      description={`Are you sure you want to approve this post?`}
    />
  );
};

export default ApprovePropertyModel;
