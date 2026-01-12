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
import { PropertyType } from "@/generated/prisma";
import { useTranslations } from "next-intl";
import { useEditPropertyTypeMutation } from "../../hooks/use-property-type-view-model";
import { usePropertyTypeStore } from "../../stores/use-property-type-store";

const EditPropertyTypeModel = () => {
  const { setToEdit, toEdit } = usePropertyTypeStore();

  const onOpenChange = () => {
    setToEdit(null);
  };

  const { formData, onSubmit, disable } = useEditPropertyTypeMutation({
    isOpen: !!toEdit,
    onOpenChange,
    propertyType: toEdit as PropertyType,
  });

  const t = useTranslations("PropertyTypes.Mutations");

  return (
    <Dialog open={!!toEdit} onOpenChange={onOpenChange}>
      <DialogContent>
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
                name="name"
                label={t("name")}
                placeholder={t("placeholders.name")}
              />
              <InputController
                control={formData.control}
                name="description"
                placeholder="Short description for this property type"
                label={t("description")}
                type="textarea"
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

export default EditPropertyTypeModel;
