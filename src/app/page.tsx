import Loading from "@/components/shared/loading.client";
import AdminLoginForm from "@/modules/auth/components/admin-login-form.client";
import React, { Suspense } from "react";

const Login = () => {
  return (
    <section className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Suspense fallback={<Loading />}>
        <AdminLoginForm />
      </Suspense>
    </section>
  );
};

export default Login;
