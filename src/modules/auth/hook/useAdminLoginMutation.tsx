import { useRouter } from "next/navigation";
import { startTransition, useActionState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdminSignInSchema, AdminSignInType } from "@/types/user";
import { authClient } from "@/lib/auth-client";

const InitialValue = {
  email: "",
  password: "",
};

const LoginAction = async (
  state: any | undefined,
  payload: { email: string; password: string }
) => {
  return await authClient.signIn.email({
    email: payload.email,
    password: payload.password,
  });
};

export const useAdminLoginMutation = () => {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(LoginAction, undefined);

  const formData = useForm<AdminSignInType>({
    defaultValues: InitialValue,
    resolver: zodResolver(AdminSignInSchema),
  });

  const { control, handleSubmit } = formData;

  const onSubmit = async (data: AdminSignInType) => {
    try {
      startTransition(() => {
        formAction({
          email: data.email,
          password: data.password,
        });
      });
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    console.log(state);
  }, [state, router]);

  return { control, handleSubmit, onSubmit, isPending, formData, state };
};
