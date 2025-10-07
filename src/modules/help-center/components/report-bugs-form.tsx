"use client";

import InputController from "@/components/shared/form/Input-controller";
import useReportBug from "../hooks/use-report-bug";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

const ReportBugsForm = () => {
  const { formData, onSubmit, isPending } = useReportBug();
  const { control, handleSubmit } = formData;

  return (
    <Form {...formData}>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-7">
        <div>
          <h3 className="text-md font-bold">Report a bug</h3>
          <p className="text-muted-foreground text-sm">
            Help us improve by reporting any issues you encounter. Our
            development team will review your submission.
          </p>
        </div>
        <InputController
          control={control}
          name="title"
          label="Bug title"
          type="text"
          placeholder="Brief description of the issue"
        />

        <InputController
          control={control}
          name="severity"
          label="Severity Level"
          type="select"
          options={[
            { label: "Low", value: "low" },
            { label: "Medium", value: "medium" },
            { label: "High", value: "high" },
          ]}
        />

        <InputController
          control={control}
          name="description"
          label="Bug Description"
          type="textarea"
          placeholder="Detailed description of its impact"
        />
        <Button
          type="submit"
          className="cursor-pointer w-full"
          disabled={isPending}
        >
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Submit Bug Report
        </Button>
      </form>
    </Form>
  );
};

export default ReportBugsForm;
