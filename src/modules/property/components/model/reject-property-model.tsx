import ConfirmDialog from "@/components/shared/confirm-dialog";
import { Properties } from "@/generated/prisma";
import { PropertyListingType } from "@/types/property";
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
