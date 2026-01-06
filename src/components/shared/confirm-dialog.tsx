import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "../ui/button";

type ConfirmDialogProps = {
  title?: string;
  description?: string;
  confirmBtnText?: string;
  cancelBtnText?: string;
  onConfirm?: () => void;
  open: boolean;
  onOpenChange: () => void;
  isLoading?: boolean;
  hideConfirm?: boolean;
};

const ConfirmDialog = ({
  title,
  confirmBtnText,
  description,
  cancelBtnText,
  onConfirm,
  open,
  onOpenChange,
  isLoading,
  hideConfirm,
}: ConfirmDialogProps) => {
  const t = useTranslations("General");

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title || t("confirmationTitle")}</AlertDialogTitle>
          <AlertDialogDescription>
            {description || t("confirmDialogDescription")}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <Button
            disabled={isLoading}
            variant={"outline"}
            onClick={onOpenChange}
          >
            {cancelBtnText || t("cancel")}
          </Button>
          {!hideConfirm && (
            <Button disabled={isLoading} onClick={onConfirm}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}

              {confirmBtnText || t("continue")}
            </Button>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ConfirmDialog;
