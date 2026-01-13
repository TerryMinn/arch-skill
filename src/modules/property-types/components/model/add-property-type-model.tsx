"use client";
import EmojiPicker from "@/components/shared/emoji-picker";
import InputController from "@/components/shared/form/Input-controller";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useTranslations } from "next-intl";
import { usePropertyTypeMutate } from "../../hooks/use-property-type-view-model";

type AddPropertyTypeProps = {
  isOpen: boolean;
  onOpenChange: () => void;
};

const AddPropertyType = ({ isOpen, onOpenChange }: AddPropertyTypeProps) => {
  const t = useTranslations("PropertyTypes.Mutations");

  const { formData, onSubmit, disable } = usePropertyTypeMutate({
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
            <form
              className="space-y-5"
              onSubmit={formData.handleSubmit(onSubmit)}
            >
              <InputController
                control={formData.control}
                name="name"
                placeholder={t("placeholders.name")}
                label={t("name")}
              />
              <InputController
                control={formData.control}
                name="description"
                placeholder="Short description for this property type"
                label={t("description")}
                type="textarea"
              />
              <InputController
                control={formData.control}
                name="type"
                label={t("primaryType")}
                placeholder={t("primaryType")}
                type="select"
                options={[
                  { label: t("residential"), value: "RESIDENTIAL" },
                  { label: t("land"), value: "LAND" },
                  { label: t("commercial"), value: "COMMERCIAL" },
                ]}
              />
              <FormField
                control={formData.control}
                name="icon"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t("icon")}</FormLabel>
                    <FormControl>
                      <EmojiPicker
                        className="h-10 w-10"
                        defaultValue={field.value}
                        onEmojiSelect={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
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

export default AddPropertyType;
