import { Separator } from "@/components/ui/separator";
import AppearanceForm from "@/modules/setting/appearance/components/appearance-form";
import { useTranslations } from "next-intl";

const Appearance = () => {
  const t = useTranslations("Settings.Appearances");

  return (
    <div className="md:pl-3">
      <div className="pb-6">
        <h2 className="text-xl font-medium">{t("title")}</h2>
        <p className="text-sm text-muted-foreground">{t("description")}</p>
      </div>
      <Separator />

      <div className="pt-6 xl:w-[55%] lg:w-[75%] md:w-[80%] sm:w-full">
        <AppearanceForm />
      </div>
    </div>
  );
};

export default Appearance;
