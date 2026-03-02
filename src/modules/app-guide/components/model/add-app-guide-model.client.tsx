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
import { useAppGuideMutate } from "../../hooks/use-app-guide-view-model";

type AddAppGuideModelProps = {
  isOpen: boolean;
  onOpenChange: () => void;
};

const AddAppGuideModel = ({ isOpen, onOpenChange }: AddAppGuideModelProps) => {
  const t = useTranslations("AppGuide.Mutation");

  const { formData, onSubmit, disable } = useAppGuideMutate({
    isOpen,
    onOpenChange,
  });

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("createTitle")}</DialogTitle>
          <DialogDescription>{t("createDescription")}</DialogDescription>
        </DialogHeader>
        <div className="mt-3">
          <Form {...formData}>
            <form className="space-y-5" onSubmit={formData.handleSubmit(onSubmit)}>
              <InputController
                control={formData.control}
                name="title"
                placeholder={t("placeholders.title")}
                label={t("title")}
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
                  {t("createButton")}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddAppGuideModel;
