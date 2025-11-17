import { Properties } from "@/generated/prisma";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import {
  useApprovePropertyMutate,
  useRejectPropertyMutate,
} from "../../hooks/use-property-view-model";
import { usePropertyStore } from "../../stores/use-property-store";

import StatusBadge from "@/components/shared/status-badge";
import { PropertyListingType } from "@/types/property";
import "lightgallery/css/lg-thumbnail.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lightgallery.css";
import { InitDetail } from "lightgallery/lg-events";
import { LightGallery as LG } from "lightgallery/lightgallery";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";
import LightGallery from "lightgallery/react";
import { useTranslations } from "next-intl";

export default function ViewPaymentModel({
  listType,
}: {
  listType: PropertyListingType;
}) {
  const { toViewPayment, setToViewPayment } = usePropertyStore();
  const lightGalleryRef = useRef<LG | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("Properties.Verification");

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

  const handleClose = () => {
    setToViewPayment(null);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      handleClose();
    }
  };

  const handleEscapeKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      handleClose();
    }
  };

  useEffect(() => {
    if (toViewPayment) {
      document.addEventListener("keydown", handleEscapeKey);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("keydown", handleEscapeKey);
      document.body.style.overflow = "unset";
    };
  }, [toViewPayment]);

  const { onSubmit: onApprove } = useApprovePropertyMutate({
    onOpenChange: () => setToViewPayment(null),
    property: toViewPayment as Properties,
    listType,
  });

  const { onSubmit: onReject } = useRejectPropertyMutate({
    onOpenChange: () => setToViewPayment(null),
    property: toViewPayment as Properties,
    listType,
  });

  return (
    <>
      <AnimatePresence>
        {toViewPayment && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 dark:bg-black/70 z-50 flex items-center justify-center p-4"
              onClick={handleBackdropClick}
            >
              {/* Modal */}
              <motion.div
                ref={modalRef}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{
                  type: "spring",
                  duration: 0.3,
                  bounce: 0,
                }}
                className="bg-background rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto border custom-scrollbar"
              >
                {/* Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {t("title")}
                      </h2>
                      <StatusBadge status={toViewPayment?.status || ""} />
                    </div>
                    <button
                      onClick={handleClose}
                      className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-2xl font-light leading-none transition-colors"
                    >
                      ×
                    </button>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {t("description")}
                  </p>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Payment Slip with LightGallery */}
                    <div className="col-span-1">
                      <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-2">
                        <img
                          src={
                            toViewPayment?.propertyTransaction.transaction
                              .documentUrl || ""
                          }
                          onClick={() => openGallery(0)}
                          alt="Payment Slip"
                          className="w-full h-full max-h-64 object-contain hover:scale-105 transition-transform duration-200 cursor-pointer rounded"
                        />
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                        {t("clickToView")}
                      </p>
                    </div>

                    {/* Transaction Details */}
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {t("paymentSystem")}
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {toViewPayment?.propertyTransaction?.transaction
                            ?.paymentSystem?.name || "N/A"}
                        </p>
                      </div>
                      <div className="h-px bg-gray-200 dark:bg-gray-700"></div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {t("transactionId")}
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {toViewPayment?.propertyTransaction?.transaction
                            ?.transactionId || "N/A"}
                        </p>
                      </div>
                      <div className="h-px bg-gray-200 dark:bg-gray-700"></div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {t("customerName")}
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {toViewPayment?.propertyTransaction?.transaction
                            ?.customerName || "N/A"}
                        </p>
                      </div>
                      <div className="h-px bg-gray-200 dark:bg-gray-700"></div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {t("phoneNumber")}
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {toViewPayment?.propertyTransaction?.transaction
                            ?.phoneNumber || "N/A"}
                        </p>
                      </div>
                      <div className="h-px bg-gray-200 dark:bg-gray-700"></div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {t("amount")}
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {toViewPayment?.propertyTransaction?.transaction
                            ?.amount || "N/A"}
                        </p>
                      </div>
                      <div className="h-px bg-gray-200 dark:bg-gray-700"></div>
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {t("transactionDate")}
                        </p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {toViewPayment?.propertyTransaction?.transaction
                            ?.createdAt
                            ? new Date(
                                toViewPayment.propertyTransaction.transaction.createdAt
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
                    <button
                      className="cursor-pointer px-4 py-2 border border-red-500 text-red-600 dark:text-red-400 dark:border-red-400 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={onReject}
                      disabled={toViewPayment?.status == "REJECTED"}
                    >
                      {t("reject")}
                    </button>
                    <button
                      className="cursor-pointer px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      onClick={onApprove}
                      disabled={toViewPayment?.status == "APPROVED"}
                    >
                      {t("approvePayment")}
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* LightGallery */}
      {!!toViewPayment?.propertyTransaction.transaction.documentUrl && (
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
      )}
    </>
  );
}
