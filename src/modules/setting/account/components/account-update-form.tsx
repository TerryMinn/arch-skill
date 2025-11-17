"use client";

import InputController from "@/components/shared/form/Input-controller";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useUpdateAccountMutation } from "../hooks/use-update-account-mutation";

const AccountUpdateForm = () => {
  const t = useTranslations("Settings.Account");
  const { formData, onSubmit, isPending, control, handleSubmit } =
    useUpdateAccountMutation();

  return (
    <Form {...formData}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full h-full space-y-8"
      >
        <InputController
          control={control}
          name="image"
          placeholder={t("uploadImage")}
          label={t("uploadImage")}
          type="image"
        />
        <InputController
          control={control}
          name="first_name"
          type="text"
          placeholder="John"
          label={t("firstName")}
          des={t("firstNameDescription")}
        />

        <InputController
          control={control}
          name="last_name"
          type="text"
          placeholder="Doe"
          label={t("lastName")}
          des={t("lastNameDescription")}
        />

        <InputController
          control={control}
          name="phone"
          type="text"
          placeholder="08012345678"
          label={t("phoneNumber")}
          des={t("phoneNumberDescription")}
        />

        <Button type="submit" className="cursor-pointer" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {t("updateProfile")}
        </Button>
      </form>
    </Form>
  );
};

export default AccountUpdateForm;
