import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { usePropertyStore } from "../../stores/use-property-store";
import StatusBadge from "../status-badge";
import {
  useApprovePropertyMutate,
  useRejectPropertyMutate,
} from "../../hooks/use-property-view-model";
import { Properties } from "@/generated/prisma";

import LightGallery from "lightgallery/react";
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";
import { useRef } from "react";
import { InitDetail } from "lightgallery/lg-events";
import { LightGallery as LG } from "lightgallery/lightgallery";

export default function ViewPaymentModel() {
  const { toViewPayment, setToViewPayment } = usePropertyStore();
  const lightGalleryRef = useRef<LG | null>(null);

  const onInit = (detail: InitDetail) => {
    if (detail && detail.instance) {
      lightGalleryRef.current = detail.instance;
    }
  };

  const openGallery = (index = 0) => {
    if (lightGalleryRef.current) {
      lightGalleryRef.current.openGallery(index);
    }
  };

  const onOpenChange = (open: boolean) => {
    if (!open) {
      setToViewPayment(null);
    }
  };

  const { onSubmit: onApprove } = useApprovePropertyMutate({
    onOpenChange: () => setToViewPayment(null),
    property: toViewPayment as Properties,
  });

  const { onSubmit: onReject } = useRejectPropertyMutate({
    onOpenChange: () => setToViewPayment(null),
    property: toViewPayment as Properties,
  });

  return (
    <>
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
            {/* Payment Slip with LightGallery */}
            <div className="col-span-1">
              <img
                src={
                  toViewPayment?.propertyTransaction.transaction.documentUrl ||
                  ""
                }
                onClick={() => openGallery(0)}
                alt="Payment Slip"
                className="w-full h-full object-contain hover:scale-105 transition-transform duration-200 cursor-pointer"
              />

              <p className="text-xs text-muted-foreground mt-2 text-center">
                Click on image to view in full screen
              </p>
            </div>

            {/* Transaction Details */}
            <div className="space-y-4">
              {/* ... your existing transaction details ... */}
              <div>
                <p className="text-sm text-muted-foreground">Payment System</p>
                <p className="font-medium">
                  {toViewPayment?.propertyTransaction?.transaction
                    ?.paymentSystem?.name || "N/A"}
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground">Transaction ID</p>
                <p className="font-medium">
                  {toViewPayment?.propertyTransaction?.transaction
                    ?.transactionId || "N/A"}
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground">Customer Name</p>
                <p className="font-medium">
                  {toViewPayment?.propertyTransaction?.transaction
                    ?.customerName || "N/A"}
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground">Phone Number</p>
                <p className="font-medium">
                  {toViewPayment?.propertyTransaction?.transaction
                    ?.phoneNumber || "N/A"}
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground">Amount</p>
                <p className="font-medium">
                  {toViewPayment?.propertyTransaction?.transaction?.amount ||
                    "N/A"}
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground">
                  Transaction Date
                </p>
                <p className="font-medium">
                  {toViewPayment?.propertyTransaction?.transaction?.createdAt
                    ? new Date(
                        toViewPayment.propertyTransaction.transaction.createdAt,
                      ).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                      })
                    : "N/A"}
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
              disabled={toViewPayment?.status == "REJECTED"}
            >
              Reject
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white"
              onClick={onApprove}
              disabled={toViewPayment?.status == "APPROVED"}
            >
              Approve Payment
            </Button>
          </div>

          {/* LightGallery inside Dialog */}
        </DialogContent>
      </Dialog>

      <LightGallery
        onInit={onInit}
        speed={500}
        plugins={[lgZoom, lgThumbnail]}
        dynamic={true}
        download={true}
        zoom={true}
        dynamicEl={[
          {
            src: toViewPayment?.propertyTransaction.transaction.documentUrl,
            thumb: toViewPayment?.propertyTransaction.transaction.documentUrl,
            subHtml: `<h4>Payment Slip</h4><p>Transaction ID: ${toViewPayment?.propertyTransaction?.transaction?.transactionId || "N/A"}</p>`,
          },
        ]}
      />
    </>
  );
}
