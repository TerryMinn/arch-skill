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
import { usePaymentSystemMutate } from "../../hooks/use-payment-system-view-model";

type AddPaymentSystemModelProps = {
  isOpen: boolean;
  onOpenChange: () => void;
};

const AddPaymentSystemModel = ({
  isOpen,
  onOpenChange,
}: AddPaymentSystemModelProps) => {
  const { formData, onSubmit, disable } = usePaymentSystemMutate({
    isOpen,
    onOpenChange,
  });

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Payment System</DialogTitle>
          <DialogDescription>
            Create new payment system here. Click save when you&lsquo;re done.
          </DialogDescription>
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
                placeholder="Your Preferred Payment Method Name"
                label="Name"
                horz={true}
              />
              <InputController
                control={formData.control}
                name="accountNumber"
                placeholder="Your Payment Method Account Number"
                label="Account Number"
                horz={true}
              />
              <div className="flex justify-center items-center w-full">
                <CustomFileInput
                  name="qr"
                  label="QR Code Image"
                  form={formData}
                  description="Upload Qr Code"
                />
              </div>

              <div className="mt-7">
                <InputController
                  control={formData.control}
                  name="confirm"
                  label="Please confirm all the information are correct."
                  type="checkbox"
                  checkLP="right"
                />
              </div>
              <div className="flex justify-end mt-10">
                <Button disabled={disable} type="submit">
                  Add Payment System
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddPaymentSystemModel;
