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
import { useBanUserMutation } from "../../hooks/use-user-view-model";
import { useUserActionsStore } from "../../stores/use-user-actions-store";

const BanUserModel = () => {
  const { setToBan, toBan } = useUserActionsStore();

  const onOpenChange = () => {
    setToBan(null);
  };

  const { formData, onSubmit, disable } = useBanUserMutation({
    onOpenChange,
    user: toBan as UserI,
  });

  const t = useTranslations("Users.Ban");

  return (
    <Dialog open={!!toBan} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>
            {t("description", { name: toBan?.name as string })}
          </DialogDescription>
        </DialogHeader>
        <div className="mt-3">
          <Form {...formData}>
            <form
              className="space-y-5"
              onSubmit={formData.handleSubmit(onSubmit)}
            >
              <InputController
                control={formData.control}
                name="banReason"
                placeholder={t("banReasonPlaceHolder")}
                label={t("banReason")}
                type="textarea"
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
                  {t("confirm")}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BanUserModel;
