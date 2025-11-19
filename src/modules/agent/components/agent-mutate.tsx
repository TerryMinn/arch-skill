"use client";

import { exportAgentsCSVAction } from "@/actions/agent.actions";
import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { DownloadIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";

const AgentMutate = () => {
  const t = useTranslations("General");
  const [isExporting, setIsExporting] = useState(false);

  // In your component
  const handleExport = async () => {
    try {
      setIsExporting(true);
      const result = await exportAgentsCSVAction();

      if (result.success && result.data) {
        const blob = new Blob([result.data.csvData], { type: "text/csv" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = url;
        a.download = result.data.filename || "agents-export.csv";

        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        toast.error(result.message || "Failed to export agents");
      }
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Failed to export agents. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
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
                {t("exporting")}
              </>
            ) : (
              <>
                {t("export")} <DownloadIcon className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
        <SheetContent>
          <SheetHeader className="flex-1"></SheetHeader>
        </SheetContent>
      </Sheet>
    </>
  );
};

export default AgentMutate;
