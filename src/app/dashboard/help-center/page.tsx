import SideBarHeader from "@/components/layout/sidebar-header.client";
import SectionHeader from "@/components/shared/section-header.server";
import { Separator } from "@/components/ui/separator";
import ReportBugsForm from "@/modules/help-center/components/report-bugs-form";
import { useTranslations } from "next-intl";

const HelpCenter = () => {
  const t = useTranslations("HelpCenter");
  return (
    <section className={"w-full h-full "}>
      <SideBarHeader />
      <SectionHeader title={t("title")} des={t("description")}></SectionHeader>
      <div className={"px-4"}>
        <Separator />
        <div className="w-full rounded-lg bg-accent px-4 py-4 border mt-7">
          <ReportBugsForm />
        </div>
      </div>
    </section>
  );
};

export default HelpCenter;
