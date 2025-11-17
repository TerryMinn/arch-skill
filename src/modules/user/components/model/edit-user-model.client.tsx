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
import { UserI } from "@/types/user";
import { useTranslations } from "next-intl";
import { useEditUserMutation } from "../../hooks/use-user-view-model";
import { useUserActionsStore } from "../../stores/use-user-actions-store";

const EditUserModel = () => {
  const { setToEdit, toEdit } = useUserActionsStore();

  const onOpenChange = () => {
    setToEdit(null);
  };

  const t = useTranslations("Users.Edit");

  const { formData, onSubmit, disable, isPending } = useEditUserMutation({
    isOpen: !!toEdit,
    onOpenChange,
    user: toEdit as UserI,
  });
  return (
    <Dialog open={!!toEdit} onOpenChange={onOpenChange}>
      <DialogContent>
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
                  placeholder="Upload Image"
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
                name="phone"
                placeholder="+66 83220 8647"
                label={t("phoneNumber")}
                horz={true}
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
                <Button disabled={disable || isPending} type="submit">
                  {t("title")}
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
