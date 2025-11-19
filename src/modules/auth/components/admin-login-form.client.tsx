"use client";

import ErrorBanner from "@/components/shared/error-banner.client";
import InputController from "@/components/shared/form/Input-controller";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Loader2, LockKeyhole } from "lucide-react";
import { useTranslations } from "next-intl";
import { useAdminLoginMutation } from "../hook/use-admin-login-mutation";

const AdminLoginForm = () => {
  const t = useTranslations("Login");
  const { control, formData, handleSubmit, isPending, onSubmit, state } =
    useAdminLoginMutation();

  return (
    <Form {...formData}>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full h-full">
        <Card className="mx-auto w-full max-w-md shadow-lg">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-2">
              <div className="rounded-full bg-muted p-3">
                <LockKeyhole className="h-6 w-6" />
                  <h1>Hello I am CICD Testing</h1>
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">{t("title")}</CardTitle>
            <CardDescription>{t("description")} </CardDescription>
          </CardHeader>

          <div className="px-5">
            <ErrorBanner
              isPending={isPending}
              show={!!state?.error && state?.statusCode === 401}
              message={state?.error}
            />
          </div>

          <CardContent className="space-y-4">
            <div className="space-y-2">
              <InputController
                control={control}
                name="email"
                label={t("emailAddress")}
                type="email"
                placeholder="admin@example.com"
              />
            </div>
            <div className="space-y-2">
              <InputController
                control={control}
                name="password"
                label={t("password")}
                type="password"
                placeholder="* * * * *"
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button
              type="submit"
              className={`w-full disabled:opacity-50`}
              size="lg"
            >
              {isPending ? <Loader2 className="animate-spin" /> : t("login")}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
};

export default AdminLoginForm;
