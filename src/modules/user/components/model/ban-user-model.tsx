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
import useBanUserMutation from "../../hooks/use-ban-user-mutation";
import { Loader2 } from "lucide-react";
import { useUserActionsStore } from "../../hooks/use-user-actions-store";

const BanUserModel = () => {
  const { setToBan, toBan } = useUserActionsStore();

  const onOpenChange = () => {
    setToBan(null);
  };

  const { formData, onSubmit, disable, isPending } = useBanUserMutation({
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
                <Button disabled={disable || isPending} type="submit">
                  {isPending && <Loader2 className="animate-spin" />}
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
