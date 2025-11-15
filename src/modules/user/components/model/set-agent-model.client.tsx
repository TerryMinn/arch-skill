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
import { UserI } from "@/types/user";
import { useSetAgentMutation } from "../../hooks/use-user-view-model";
import { useUserActionsStore } from "../../stores/use-user-actions-store";

const SetAgentModel = () => {
  const { setToCreateAgent, toCreateAgent } = useUserActionsStore();

  const onOpenChange = () => {
    setToCreateAgent(null);
  };

  const { formData, disable, isPending, onSubmit } = useSetAgentMutation({
    isOpen: !!toCreateAgent,
    onOpenChange,
    user: toCreateAgent as UserI,
  });

  return (
    <Dialog open={!!toCreateAgent} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-auto custom-scrollbar">
        <DialogHeader>
          <DialogTitle>Create agent</DialogTitle>
          <DialogDescription>
            Fill the information of the agent. Click save when you&lsquo;re
            done.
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
                  name="agentProfileUrl"
                  placeholder="Upload Agent Profile"
                  label="Upload Agent Profile Image"
                  type="image"
                />
              </div>
              <InputController
                control={formData.control}
                name="name"
                placeholder="Enter full name"
                label="Name"
                horz={true}
              />
              <InputController
                control={formData.control}
                name="agentPhoneNumber"
                placeholder="+66 XXX XXX XXX"
                label="Phone"
                horz={true}
              />

              <InputController
                control={formData.control}
                name="companyName"
                placeholder="Enter company name"
                label="Company Name"
                horz={true}
              />

              <InputController
                control={formData.control}
                name="license"
                placeholder="Enter license number"
                label="License number"
                horz={true}
              />

              <InputController
                control={formData.control}
                name="idNumber"
                placeholder="Enter ID number"
                label="Id Number"
                horz={true}
              />

              <InputController
                control={formData.control}
                name="experienceYears"
                placeholder="Enter years of experience"
                label="Years of experience"
                type="number"
                horz={true}
              />

              <InputController
                control={formData.control}
                name="facebookUrl"
                placeholder="https://facebook.com/username"
                label="Facebook Profile Url"
                horz={true}
              />

              <CustomFileInput
                form={formData}
                name="companyLogo"
                label="Company Logo"
                description="Upload Company Logo Here"
              />

              <InputController
                control={formData.control}
                name="bio"
                type="textarea"
                placeholder="Enter professional bio"
                label="Bio"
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
                  Create Agent
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SetAgentModel;
