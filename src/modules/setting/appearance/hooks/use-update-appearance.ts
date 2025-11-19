"use client"

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {  AppearanceUpdateSchema, AppearanceUpdateType} from "@/types/appearance";
import { useTheme } from "@/components/shared/provider/theme.provider";
import { useEffect } from "react";
import {useLocale} from "next-intl";
import {useRouter} from "next/navigation";


export const useUpdateAppearance = () => {
    const router = useRouter();
    const locale = useLocale();

    const {theme,setTheme} = useTheme();

 
const InitialValue : AppearanceUpdateType = {
    theme: theme as "light" | "dark",
    language: locale == "en" ? "english" : "myanmar",
}

   const formData = useForm<AppearanceUpdateType>({
         defaultValues: InitialValue,
            resolver: zodResolver(AppearanceUpdateSchema),
    })

    const changeLocale = (newLocale: string) => {
        document.cookie = `HINTHAR_LOCALE=${newLocale}; path=/; max-age=31536000; SameSite=Lax`;
        router.refresh();
    };


    useEffect(() => {
        formData.reset({ theme: theme as "light" | "dark", language: "english" })
     },[theme,formData])

      const { control, handleSubmit } = formData;


  const onSubmit = async (data: AppearanceUpdateType) => {
    try {      
    setTheme(data.theme);
    changeLocale(data.language === "english" ? "en" : "mm")
    } catch (e) {
      console.log(e);
    }
  };



  return { control, handleSubmit, onSubmit,  formData };
};
