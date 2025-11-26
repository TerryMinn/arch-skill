"use client";

import { exportTransactionsCSVAction } from "@/actions/transaction.actions";
import { Sheet } from "@/components/ui/sheet";
import { DownloadIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "../../../components/ui/button";

const TransactionsMutate = () => {
  const [isExporting, setIsExporting] = useState(false);

  const t = useTranslations("");

  const handleExport = async () => {
    try {
      setIsExporting(true);
      const result = await exportTransactionsCSVAction();

      if (result.success && result.data) {
        const blob = new Blob([result.data.csvData], { type: "text/csv" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = url;
        a.download = result.data.filename || "transactions-export.csv";

        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        toast.error(result.message || "Failed to export payment systems");
      }
    } catch (error) {
      console.error("Export error:", error);
      toast.error("Failed to export payment systems. Please try again.");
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
                {t("General.exporting")}
              </>
            ) : (
              <>
                {t("General.export")} <DownloadIcon className="h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </Sheet>
    </>
  );
};

export default TransactionsMutate;
