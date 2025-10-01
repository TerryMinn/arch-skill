import { Separator } from "@/components/ui/separator";
import AppearanceForm from "@/modules/setting/appearance/components/appearance-form";
import React from "react";

const Appearance = () => {
  return <div className="md:pl-3">
      <div className="pb-6">
    <h2 className="text-xl font-medium">Appearance</h2>
    <p className="text-sm text-muted-foreground">Customize the appearance of the app. Automatically switch between day and night themes.</p>
  </div>
  <Separator/>

   <div className="pt-6 xl:w-[55%] lg:w-[75%] md:w-[80%] sm:w-full">
    <AppearanceForm/>
  </div>
  </div>;
};

export default Appearance;
