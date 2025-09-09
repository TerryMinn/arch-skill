"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import useUserMutate from "../../hooks/use-user-mutate";
import { Form } from "@/components/ui/form";
import InputController from "@/components/shared/form/Input-controller";
import { Button } from "@/components/ui/button";

type AddUserModelProps = {
  isOpen: boolean;
  onOpenChange: () => void;
};

const AddUserModel = ({ isOpen, onOpenChange }: AddUserModelProps) => {
  const { formData, onSubmit } = useUserMutate();
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New User</DialogTitle>
          <DialogDescription>
            Create new user here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div>
          <Form {...formData}>
            <form
              className="space-y-5"
              onSubmit={formData.handleSubmit(onSubmit)}
            >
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
                name="email"
                placeholder="example@email.com"
                label="Email"
                horz={true}
              />
              <InputController
                control={formData.control}
                name="phone"
                placeholder="+66 83220 8647"
                label="Phone"
                horz={true}
              />
              <InputController
                control={formData.control}
                name="password"
                placeholder="e.g, aw22323qwsds"
                label="Password"
                horz={true}
                type="password"
              />
              <InputController
                control={formData.control}
                name="confirmPassword"
                placeholder="e.g, aw22323qwsds"
                label="Confirm Password"
                horz={true}
                type="password"
              />

              <div className="flex justify-end">
                <Button>Add User</Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddUserModel;
