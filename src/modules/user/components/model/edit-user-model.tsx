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
import { useUserActionsStore } from "../../hooks/use-user-actions-store";
import useEditUserMutation from "../../hooks/use-edit-user-mutation";
import { UserI } from "@/types/user";
import { Loader2 } from "lucide-react";

const EditUserModel = () => {
  const { setToEdit, toEdit } = useUserActionsStore();

  const onOpenChange = () => {
    setToEdit(null);
  };

  const { formData, onSubmit, disable, isPending } = useEditUserMutation({
    isOpen: !!toEdit,
    onOpenChange,
    user: toEdit as UserI,
  });
  return (
    <Dialog open={!!toEdit} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit User</DialogTitle>
          <DialogDescription>
            Edit the information of the user. Click save when you&lsquo;re done.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-3">
          <Form {...formData}>
            <form
              className="space-y-5"
              onSubmit={formData.handleSubmit(onSubmit)}
            >
              <div className="flex justify-center items-center">
                <InputController
                  control={formData.control}
                  name="image"
                  placeholder="Upload Image"
                  label="Upload Image"
                  type="image"
                />
              </div>
              <InputController
                control={formData.control}
                name="first_name"
                placeholder="Terry"
                label="First Name"
                horz={true}
              />
              <InputController
                control={formData.control}
                name="last_name"
                placeholder="Minn"
                label="Last Name"
                horz={true}
              />

              <InputController
                control={formData.control}
                name="phone"
                placeholder="+66 83220 8647"
                label="Phone"
                horz={true}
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
                  Edit User
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditUserModel;
