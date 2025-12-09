"use client";

import { exportPropertiesAction } from "@/actions/property.actions";
import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { PropertyListingType } from "@/types/property";
import { Building, ChevronLeft, DownloadIcon, Trash } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";

const PropertyMutate = ({ listType }: { listType: PropertyListingType }) => {
  const [isExporting, setIsExporting] = useState(false);
  const t = useTranslations("General");
  const router = useRouter();

  // In your component
  const handleExport = async () => {
    try {
      setIsExporting(true);
      const result = await exportPropertiesAction(listType === "PENDING");

      if (result.success && result.data) {
        const blob = new Blob([result.data.csvData], { type: "text/csv" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = url;
        a.download = result.data.filename || "properties-export.csv";

        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        toast.error(result.message || "Failed to export properties");
      }
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Failed to export properties. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <Sheet open={false}>
        <div className="flex items-center gap-5">
          {listType !== "TRASH" ? (
            <>
              <Button
                variant={"outline"}
                onClick={handleExport}
                disabled={isExporting}
                className="flex items-center gap-2 cursor-pointer"
              >
                {isExporting ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    {t("exporting")}
                  </>
                ) : (
                  <>
                    {t("export")} <DownloadIcon className="h-4 w-4" />
                  </>
                )}
              </Button>
              <Button
                variant={"destructive"}
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => {
                  router.push("/dashboard/properties/trash");
                }}
              >
                <Trash className="h-4 w-4" />
                {t("trash")}
              </Button>
              <Button
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => {
                  router.push("/dashboard/properties/types");
                }}
              >
                <Building className="h-4 w-4" />
                {t("propertyTypes")}
              </Button>
            </>
          ) : (
            <Button
              variant={"outline"}
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => {
                router.back();
              }}
            >
              <ChevronLeft className="h-4 w-4" />
              {t("back")}
            </Button>
          )}
        </div>
        <SheetContent>
          <SheetHeader className="flex-1"></SheetHeader>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default PropertyMutate;
