import { PropertyListingType } from "@/types/property";
import ApprovePropertyModel from "./model/approve-property-model";
import RejectPropertyModel from "./model/reject-property-model";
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
    </>
  );
};

export default PropertyModelProvider;
