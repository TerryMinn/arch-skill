import { PropertyListingType } from "@/types/property";
import ApprovePropertyModel from "./model/approve-property-model";
import DeletePropertyModel from "./model/delete-property-model";
import RejectPropertyModel from "./model/reject-property-model";
import RestorePropertyModel from "./model/restore-property-model";
import SoftDeletePropertyModel from "./model/soft-delete-property-model";
import ViewPaymentModel from "./model/view-payment-model";

const PropertyModelProvider = ({
  listType,
}: {
  listType: PropertyListingType;
}) => {
  return (
    <>
      <ApprovePropertyModel listType={listType} />
      <RejectPropertyModel listType={listType} />
      <ViewPaymentModel listType={listType} />
      <SoftDeletePropertyModel listType={listType} />
      <RestorePropertyModel listType={listType} />
      <DeletePropertyModel listType={listType} />
    </>
  );
};

export default PropertyModelProvider;
