"use client";
import { CustomFileInput } from "@/components/shared/form/custom-file-input";
import InputController from "@/components/shared/form/Input-controller";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { PaymentSystem } from "@/generated/prisma";
import { useTranslations } from "next-intl";
import { useEditPaymentSystemMutation } from "../../hooks/use-payment-system-view-model";
import { usePaymentSystemStore } from "../../stores/use-payment-system-store";

const EditPaymentSystemModel = () => {
  const { setToEdit, toEdit } = usePaymentSystemStore();

  const onOpenChange = () => {
    setToEdit(null);
  };

  const { formData, onSubmit, disable } = useEditPaymentSystemMutation({
    isOpen: !!toEdit,
    onOpenChange,
    paymentSystem: toEdit as PaymentSystem,
  });

  const t = useTranslations("PaymentSystems.Mutation");

  return (
    <Dialog open={!!toEdit} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("editTitle")}</DialogTitle>
          <DialogDescription>{t("editDescription")}</DialogDescription>
        </DialogHeader>
        <div className="mt-3">
          <Form {...formData}>
            <form
              className="space-y-5"
              onSubmit={formData.handleSubmit(onSubmit)}
            >
              <InputController
                control={formData.control}
                name="name"
                label={t("name")}
                placeholder={t("placeholders.name")}
                horz={true}
              />
              <InputController
                control={formData.control}
                name="accountName"
                label={t("accountName")}
                placeholder={t("placeholders.accountName")}
                horz={true}
              />
              <InputController
                control={formData.control}
                name="accountNumber"
                label={t("accountNumber")}
                placeholder={t("placeholders.accountNumber")}
                horz={true}
              />
              <div className="flex justify-center items-center w-full">
                <CustomFileInput
                  name="qr"
                  label={t("qrCodeImage")}
                  form={formData}
                  description={t("uploadQrCode")}
                />
              </div>

              <div className="mt-7">
                <InputController
                  control={formData.control}
                  name="confirm"
                  label={t("confirmInfo")}
                  type="checkbox"
                  checkLP="right"
                />
              </div>
              <div className="flex justify-end mt-10">
                <Button disabled={disable} type="submit">
                  {t("editButton")}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditPaymentSystemModel;
