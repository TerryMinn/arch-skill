import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { usePropertyStore } from "../../stores/use-property-store";
import StatusBadge from "../status-badge";
import {
  useApprovePropertyMutate,
  useRejectPropertyMutate,
} from "../../hooks/use-property-view-model";
import { Properties } from "@/generated/prisma";

export default function ViewPaymentModel() {
  const { toViewPayment, setToViewPayment } = usePropertyStore();

  const onOpenChange = () => {
    setToViewPayment(null);
  };

  const { onSubmit: onApprove } = useApprovePropertyMutate({
    onOpenChange,
    property: toViewPayment as Properties,
  });

  const { onSubmit: onReject } = useRejectPropertyMutate({
    onOpenChange,
    property: toViewPayment as Properties,
  });

  return (
    <Dialog open={!!toViewPayment} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-6">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span>Payment Verification</span>
            <StatusBadge status={toViewPayment?.status || ""} />
          </DialogTitle>
          <p className="text-sm text-muted-foreground">
            Review the payment details and approve or reject the transaction
          </p>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          <div className="col-span-1 h-[200px]">
            <img
              src={
                toViewPayment?.propertyTransaction.transaction.documentUrl || ""
              }
              alt="Payment Slip"
              className="rounded-lg border w-full h-auto max-h-full object-contain"
            />
          </div>
          {/* Transaction Details */}
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Payment System</p>
              <p className="font-medium">
                {
                  toViewPayment?.propertyTransaction.transaction.paymentSystem
                    .name
                }
              </p>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-muted-foreground">Transaction ID</p>
              <p className="font-medium">
                {toViewPayment?.propertyTransaction.transaction.transactionId}
              </p>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-muted-foreground">Customer Name</p>
              <p className="font-medium">
                {toViewPayment?.propertyTransaction.transaction.customerName}
              </p>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-muted-foreground">Phone Number</p>
              <p className="font-medium">
                {toViewPayment?.propertyTransaction.transaction.phoneNumber}
              </p>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-muted-foreground">Amount</p>
              <p className="font-medium">
                {toViewPayment?.propertyTransaction.transaction.amount}
              </p>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-muted-foreground">Transaction Date</p>
              <p className="font-medium">
                {toViewPayment?.propertyTransaction.transaction.createdAt!.toLocaleString(
                  "en-US",
                  {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  }
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <Button
            variant="outline"
            className="border-red-500 text-red-600 hover:bg-red-50"
            onClick={onReject}
          >
            Reject
          </Button>
          <Button
            className="bg-green-600 hover:bg-green-700 text-white"
            onClick={onApprove}
          >
            Approve Payment
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
