import { useRouter } from "next/navigation";
import { startTransition, useActionState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdminSignInSchema, AdminSignInType } from "@/types/user";
import { loginAction } from "@/actions/auth.actions";
import { toast } from "sonner";

const InitialValue = {
  email: "",
  password: "",
};

export const useAdminLoginMutation = () => {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(loginAction, undefined);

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
    if (state?.success) {
      toast.success("Login successful");
      router.replace("/dashboard");
    }
  }, [state, router]);

  return { control, handleSubmit, onSubmit, isPending, formData, state };
};
