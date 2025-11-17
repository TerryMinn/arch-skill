"use client";

import InputController from "@/components/shared/form/Input-controller";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { useTranslations } from "next-intl";
import { useUpdateAppearance } from "../hooks/use-update-appearance";
import ThemeSelector from "./theme-selector";

const AppearanceForm = () => {
  const t = useTranslations("Settings.Appearances");
  const { formData, onSubmit, control, handleSubmit } = useUpdateAppearance();

  return (
    <Form {...formData}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full h-full space-y-8"
      >
        <InputController
          control={control}
          name="language"
          type="select"
          options={[
            { label: "English", value: "english" },
            { label: "Myanmar", value: "myanmar" },
          ]}
          label={t("language")}
          des={t("languageDescription")}
        />

        <ThemeSelector name="theme" control={control} />

        <Button type="submit" className="cursor-pointer">
          {/* <Loader2 className="mr-2 h-4 w-4 animate-spin" /> */}
          {t("updateAppearance")}
        </Button>
      </form>
    </Form>
  );
};

export default AppearanceForm;
