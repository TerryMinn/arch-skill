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
import { useEditAppGuideMutation } from "../../hooks/use-app-guide-view-model";
import { useAppGuideStore } from "../../stores/use-app-guide-store";

const EditAppGuideModel = () => {
  const { setToEdit, toEdit } = useAppGuideStore();

  const onOpenChange = () => {
    setToEdit(null);
  };

  const { formData, onSubmit, disable } = useEditAppGuideMutation({
    isOpen: !!toEdit,
    onOpenChange,
    appGuide: toEdit as never,
  });

  const t = useTranslations("AppGuide.Mutation");

  return (
    <Dialog open={!!toEdit} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("editTitle")}</DialogTitle>
          <DialogDescription>{t("editDescription")}</DialogDescription>
        </DialogHeader>
        <div className="mt-3">
          <Form {...formData}>
            <form className="space-y-5" onSubmit={formData.handleSubmit(onSubmit)}>
              <InputController
                control={formData.control}
                name="title"
                label={t("title")}
                placeholder={t("placeholders.title")}
              />
              <InputController
                control={formData.control}
                name="ytUrl"
                placeholder={t("placeholders.ytUrl")}
                label={t("ytUrl")}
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

export default EditAppGuideModel;
