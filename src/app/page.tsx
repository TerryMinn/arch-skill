import { LangSwitch } from "@/components/layout/lang-switch.client";
import Loading from "@/components/shared/loading.client";
import AdminLoginForm from "@/modules/auth/components/admin-login-form.client";
import { Suspense } from "react";

const Login = () => {
  return (
    <section className="flex min-h-screen items-center justify-center bg-muted/40 p-4 relative">
      <div className="w-fit h-fit absolute top-5 right-10">
        <LangSwitch />
      </div>
      <Suspense fallback={<Loading />}>
        <AdminLoginForm />
      </Suspense>
    </section>
  );
};

export default Login;
