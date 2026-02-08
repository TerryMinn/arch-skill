"use client";
import { DatePicker } from "@/components/shared/date-picker";
import { CustomMediaInput } from "@/components/shared/form/custom-media-input";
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
import { Ad } from "@/generated/prisma";
import { useTranslations } from "next-intl";
import { useEditAdMutation } from "../../hooks/use-ad-view-model";
import { useAdStore } from "../../stores/use-ad-store";

const EditAdModel = () => {
  const t = useTranslations("Ad.Mutation");
  const { setToEdit, toEdit } = useAdStore();

  const onOpenChange = () => {
    setToEdit(null);
  };

  const { formData, onSubmit, disable } = useEditAdMutation({
    ad: toEdit as Ad,
    onOpenChange,
    isOpen: !!toEdit,
  });

  return (
    <Dialog open={!!toEdit} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90%] custom-scrollbar overflow-scroll">
        <DialogHeader>
          <DialogTitle>{t("editTitle")}</DialogTitle>
          <DialogDescription>{t("editDescription")}</DialogDescription>
        </DialogHeader>
        <div className="mt-3">
          <Form {...formData}>
            <form
              className="space-y-5"
              onSubmit={formData.handleSubmit(onSubmit)}
            >
              <InputController
                control={formData.control}
                name="linkUrl"
                placeholder={t("placeholders.link")}
                label={t("link")}
              />
              <DatePicker
                control={formData.control}
                name="timeframe"
                label={t("timeframe")}
                placeholder={t("placeholders.timeframe")}
                required
              />

              <InputController
                control={formData.control}
                name="position"
                label={t("position")}
                placeholder={t("position")}
                type="select"
                options={[
                  { label: "Header", value: "HEADER" },
                  { label: "Main", value: "MAIN" },
                  { label: "Footer", value: "FOOTER" },
                  { label: "Pop Up", value: "POPUP" },
                ]}
              />

              <div className="flex justify-center items-center w-full">
                <CustomMediaInput
                  name="imageUrl"
                  label={t("image")}
                  form={formData}
                  description="Upload image or video"
                />
              </div>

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

export default EditAdModel;
