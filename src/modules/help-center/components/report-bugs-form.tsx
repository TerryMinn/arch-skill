"use client";

import InputController from "@/components/shared/form/Input-controller";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import useReportBug from "../hooks/use-report-bug";

const ReportBugsForm = () => {
  const t = useTranslations("HelpCenter");
  const { formData, onSubmit, isPending } = useReportBug();
  const { control, handleSubmit } = formData;

  return (
    <Form {...formData}>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-7">
        <div>
          <h3 className="text-md font-bold">{t("reportBug")}</h3>
          <p className="text-muted-foreground text-sm">
            {t("reportBugDescription")}
          </p>
        </div>
        <InputController
          control={control}
          name="title"
          type="text"
          label={t("bugTitle")}
          placeholder={t("bugTitlePlaceholder")!}
        />

        <InputController
          control={control}
          name="severity"
          label={t("severityLevel")}
          type="select"
          options={[
            { label: t("low"), value: "low" },
            { label: t("medium"), value: "medium" },
            { label: t("high"), value: "high" },
          ]}
        />

        <InputController
          control={control}
          name="description"
          label={t("bugDescription")}
          type="textarea"
          placeholder={t("bugDescriptionPlaceholder")}
        />
        <Button
          type="submit"
          className="cursor-pointer w-full"
          disabled={isPending}
        >
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {t("submit")}
        </Button>
      </form>
    </Form>
  );
};

export default ReportBugsForm;
