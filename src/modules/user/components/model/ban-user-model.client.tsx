"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import InputController from "@/components/shared/form/Input-controller";
import { Button } from "@/components/ui/button";
import { UserI } from "@/types/user";
import { useUserActionsStore } from "../../stores/use-user-actions-store";
import { useBanUserMutation } from "../../hooks/use-user-view-model";

const BanUserModel = () => {
  const { setToBan, toBan } = useUserActionsStore();

  const onOpenChange = () => {
    setToBan(null);
  };

  const { formData, onSubmit, disable } = useBanUserMutation({
    onOpenChange,
    user: toBan as UserI,
  });

  return (
    <Dialog open={!!toBan} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ban User</DialogTitle>
          <DialogDescription>
            Ban user {toBan?.name} from the platform.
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
                name="banReason"
                placeholder="Spamming other users"
                label="Ban Reason"
                type="textarea"
              />

              <div className="mt-7">
                <InputController
                  control={formData.control}
                  name="confirm"
                  label="Please confirm all the information are correct. "
                  type="checkbox"
                  checkLP="right"
                />
              </div>
              <div className="flex justify-end mt-10">
                <Button disabled={disable} type="submit">
                  Confirm
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BanUserModel;
