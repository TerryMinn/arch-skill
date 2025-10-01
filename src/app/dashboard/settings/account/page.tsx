import { Separator } from "@/components/ui/separator";
import AccountUpdateForm from "@/modules/setting/account/components/account-update-form";
import React from "react";

const Account = () => {
  return <div className="md:pl-3">
  <div className="pb-6">
    <h2 className="text-xl font-medium">Account</h2>
    <p className="text-sm text-muted-foreground">Update your account settings. Set your profile and information.</p>
  </div>
  <Separator/>
  <div className="pt-6 xl:w-[55%] lg:w-[75%] md:w-[80%] sm:w-full">
    <AccountUpdateForm/>
  </div>
  </div>;
};

export default Account;
