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
import { useTranslations } from "next-intl";
import { useAdMutate } from "../../hooks/use-ad-view-model";

type AddAddModelProps = {
  isOpen: boolean;
  onOpenChange: () => void;
};

const AddAddModel = ({ isOpen, onOpenChange }: AddAddModelProps) => {
  const t = useTranslations("Ad.Mutation");

  const { formData, onSubmit, disable } = useAdMutate({
    isOpen,
    onOpenChange,
  });

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90%] custom-scrollbar overflow-scroll">
        <DialogHeader>
          <DialogTitle>{t("createTitle")}</DialogTitle>
          <DialogDescription>{t("createDescription")}</DialogDescription>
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

export default AddAddModel;
