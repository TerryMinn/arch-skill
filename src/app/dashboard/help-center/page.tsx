import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import { Separator } from "@/components/ui/separator";
import ReportBugsForm from "@/modules/help-center/components/report-bugs-form";
import React from "react";

const HelpCenter = () => {
  return (
    <section className={"w-full h-full "}>
      <SideBarHeader />
      <SectionHeader
        title="Help Center"
        des="Submit bug reports, track your tickets, and get support from our development team."
      ></SectionHeader>
      <div className={"px-4"}>
      <Separator />
        <div className="w-full rounded-lg bg-accent px-4 py-4 border mt-7">
          <ReportBugsForm/>
        </div>
      </div>
    </section>
  )

};

export default HelpCenter;
