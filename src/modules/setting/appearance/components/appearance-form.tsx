"use client"

import { Button } from "@/components/ui/button";
import { useUpdateAppearance } from "../hooks/use-update-appearance";
import InputController from "@/components/shared/form/Input-controller";
import { Form } from "@/components/ui/form";
import ThemeSelector from "./theme-selector";

const AppearanceForm = () => {  
 const {formData,onSubmit} = useUpdateAppearance()

      const { control, handleSubmit } = formData;


    return (  
        <Form {...formData}>
             <form onSubmit={handleSubmit(onSubmit)} className="w-full h-full space-y-8">
                <div>
                  <InputController
                    control={control}
                    name="language"
                    label="Language"
                    type="select"
                    options={["myanmar", "english"]}
                    des="Select your preferred language for the application interface."
                    />
                </div>
                <ThemeSelector name="theme" control={control}/>
                    
               
               
                <Button type="submit" className="cursor-pointer" >
                  {/* <Loader2 className="mr-2 h-4 w-4 animate-spin" /> */}
                  Update Appearance
                </Button>
          </form>
        </Form>
         )
    ;}   

export default AppearanceForm;