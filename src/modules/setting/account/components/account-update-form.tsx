
"use client";

import React from "react";

import { Button } from "@/components/ui/button";
import InputController from "@/components/shared/form/Input-controller";
import { Form } from "@/components/ui/form";
import { useUpdateAccountMutation } from "../hooks/use-update-account-mutation";
import { Loader2 } from "lucide-react";


const AccountUpdateForm = () => {

  const {formData,onSubmit,isPending} = useUpdateAccountMutation()

      const { control, handleSubmit } = formData;


    return (  
        <Form {...formData}>
             <form onSubmit={handleSubmit(onSubmit)} className="w-full h-full space-y-8">
               <InputController
                  control={control}
                  name="image"
                  placeholder="Upload Image"
                  label="Upload Image"
                  type="image"
                />
                  <InputController
                  control={control}
                    name="name"
                    label="Name"
                    type="text"
                    placeholder="John Doe"
                    des="This is the name that will be displayed on your profile and in emails."
                  />
                
                 
                 
                  <InputController
                  control={control}
                    name="phone"
                    label="Phone number"
                    type="text"
                    placeholder="08012345678"
                    des="This is the phone number that will be displayed on your profile and in emails."
                  />
                
                <Button type="submit" className="cursor-pointer" disabled={isPending}>
                  {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Update Profile
                </Button>
          </form>
        </Form>
         )
    ;
}

export default AccountUpdateForm;