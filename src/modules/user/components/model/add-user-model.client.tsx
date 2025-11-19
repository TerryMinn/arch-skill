"use client";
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
import { useTranslations } from "next-intl";
import { useUserMutate } from "../../hooks/use-user-view-model";

type AddUserModelProps = {
  isOpen: boolean;
  onOpenChange: () => void;
};

const AddUserModel = ({ isOpen, onOpenChange }: AddUserModelProps) => {
  const { formData, onSubmit, disable } = useUserMutate({
    isOpen,
    onOpenChange,
  });
  const t = useTranslations("Users.Create");

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-auto custom-scrollbar">
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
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
                  placeholder={t("uploadImage")}
                  label={t("uploadImage")}
                  type="image"
                />
              </div>
              <InputController
                control={formData.control}
                name="first_name"
                placeholder="Terry"
                label={t("firstName")}
                horz={true}
              />
              <InputController
                control={formData.control}
                name="last_name"
                placeholder="Minn"
                label={t("lastName")}
                horz={true}
              />
              <InputController
                control={formData.control}
                name="email"
                placeholder="example@email.com"
                label={t("email")}
                horz={true}
              />
              <InputController
                control={formData.control}
                name="phone"
                placeholder="+66 83220 8647"
                label={t("phoneNumber")}
                horz={true}
              />
              <InputController
                control={formData.control}
                name="password"
                placeholder="e.g, aw22323qwsds"
                label={t("password")}
                horz={true}
                type="password"
              />
              <InputController
                control={formData.control}
                name="confirmPassword"
                placeholder="e.g, aw22323qwsds"
                label={t("confirmPassword")}
                horz={true}
                type="password"
              />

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
                  {t("saveUser")}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddUserModel;
