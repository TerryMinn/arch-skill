"use client"

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {  AppearanceUpdateSchema, AppearanceUpdateType} from "@/types/appearance";
import { useTheme } from "@/components/shared/provider/theme.provider";
import { useEffect } from "react";


    

export const useUpdateAppearance = () => {

    const {theme,setTheme} = useTheme();

 
const InitialValue : AppearanceUpdateType = {
    theme: theme as "light" | "dark",
    language: "english",
}

   const formData = useForm<AppearanceUpdateType>({
         defaultValues: InitialValue,
            resolver: zodResolver(AppearanceUpdateSchema),
    })


    useEffect(() => {
        formData.reset({ theme: theme as "light" | "dark", language: "english" })
     },[theme,formData])

      const { control, handleSubmit } = formData;


  const onSubmit = async (data: AppearanceUpdateType) => {
    try {      
    setTheme(data.theme);
    } catch (e) {
      console.log(e);
    }
  };



  return { control, handleSubmit, onSubmit,  formData };
};
