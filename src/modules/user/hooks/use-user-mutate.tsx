import { AddNewUserSchema, AddNewUserType } from "@/types/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const initalValue: AddNewUserType = {
  first_name: "",
  last_name: "",
  email: "",
  password: "",
  image: "",
  phone: "",
  confirmPassword: "",
};

const useUserMutate = () => {
  const formData = useForm({
    defaultValues: initalValue,
    resolver: zodResolver(AddNewUserSchema),
  });

  const onSubmit = (data: AddNewUserType) => {
    console.log(data);
  };

  return { formData, onSubmit };
};

export default useUserMutate;
