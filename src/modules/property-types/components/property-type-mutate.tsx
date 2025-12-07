"use client";

import { exportPropertyTypesCSVAction } from "@/actions/property-types.action";
import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { DownloadIcon, PlusIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";
import AddPropertyType from "./model/add-property-type-model";

const PropertyTypeMutate = () => {
  const [isExporting, setIsExporting] = useState(false);
  const t = useTranslations("");
  const [isAddPropertyType, setIsAddPropertyType] = useState(false);
  const handleExport = async () => {
    try {
      setIsExporting(true);
      const result = await exportPropertyTypesCSVAction();

      if (result.success && result.data) {
        const blob = new Blob([result.data.csvData], { type: "text/csv" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = url;
        a.download = result.data.filename || "users-export.csv";

        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        toast.error(result.message || "Failed to export users");
      }
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Failed to export users. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <AddPropertyType
        isOpen={isAddPropertyType}
        onOpenChange={() => setIsAddPropertyType(false)}
      />
      <Sheet open={false}>
        <div className="flex items-center gap-5">
          <Button
            variant={"outline"}
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-2"
          >
            {isExporting ? (
              <>
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                {t("General.exporting")}
              </>
            ) : (
              <>
                {t("General.export")} <DownloadIcon className="h-4 w-4" />
              </>
            )}
          </Button>
          <Button
            data-test-id={"open-model"}
            onClick={() => setIsAddPropertyType(true)}
          >
            {t("PropertyTypes.Table.addNew")} <PlusIcon />
          </Button>
        </div>
        <SheetContent>
          <SheetHeader className="flex-1"></SheetHeader>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default PropertyTypeMutate;
