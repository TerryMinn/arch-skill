
"use client";

import React from "react";

import { Button } from "@/components/ui/button";
import InputController from "@/components/shared/form/Input-controller";
import { Form } from "@/components/ui/form";
import { useUpdateAccountMutation } from "../hooks/useUpdateAccountMutation";


const AccountUpdateForm = () => {

  const {formData,onSubmit} = useUpdateAccountMutation()

      const { control, handleSubmit } = formData;


    return (  
        <Form {...formData}>
             <form onSubmit={handleSubmit(onSubmit)} className="w-full h-full space-y-8">
                  <InputController
                  control={control}
                    name="first_name"
                    label="First name"
                    type="text"
                    placeholder="John"
                    des="This is the first name that will be displayed on your profile and in emails."
                  />
                
                  <InputController
                  control={control}
                    name="last_name"
                    label="Last name"
                    type="text"
                    placeholder="Doe"
                    des="This is the last name that will be displayed on your profile and in emails."
                  />
                 
                  <InputController
                  control={control}
                    name="phone"
                    label="Phone number"
                    type="text"
                    placeholder="08012345678"
                    des="This is the phone number that will be displayed on your profile and in emails."
                  />
                
                <Button type="submit" className="cursor-pointer" >
                  {/* <Loader2 className="mr-2 h-4 w-4 animate-spin" /> */}
                  Update Profile
                </Button>
          </form>
        </Form>
         )
    ;
}

export default AccountUpdateForm;