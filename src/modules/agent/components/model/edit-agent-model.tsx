import { CustomFileInput } from "@/components/shared/form/custom-file-input";
import InputController from "@/components/shared/form/Input-controller";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { Agent, PropertyType, Region } from "@/generated/prisma";
import { useTranslations } from "next-intl";
import { useEditAgentMutation } from "../../hooks/use-agent-view-model";
import { useAgentStore } from "../../stores/use-agent-store";

const EditAgentModel = ({
  regions,
  propertyTypes,
}: {
  regions: Region[];
  propertyTypes: PropertyType[];
}) => {
  const { setToEdit, toEdit } = useAgentStore();
  const t = useTranslations("Users.SetAgent");

  const formattedRegions = regions.map((el) => ({
    label: el.name,
    value: el.id,
  }));
  const formattedPropertyTypes = propertyTypes.map((el) => ({
    label: el.name,
    value: el.id,
  }));

  const onOpenChange = () => {
    setToEdit(null);
  };

  const { formData, disable, isPending, onSubmit } = useEditAgentMutation({
    isOpen: !!toEdit,
    onOpenChange,
    agent: toEdit as Agent,
  });

  return (
    <Dialog open={!!toEdit} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-auto custom-scrollbar">
        <DialogHeader>
          <DialogTitle>{t("editTitle")}</DialogTitle>
          <DialogDescription>{t("editDescription")}</DialogDescription>
        </DialogHeader>
        <div className="mt-3">
          <Form {...formData}>
            <form
              className="space-y-5"
              onSubmit={formData.handleSubmit(onSubmit)}
            >
              <div className="flex justify-center items-center">
                <InputController
                  control={formData.control}
                  name="agentProfileUrl"
                  placeholder={t("placeholders.agentProfile")}
                  label={t("placeholders.agentProfileLabel")}
                  type="image"
                />
              </div>
              <InputController
                control={formData.control}
                name="name"
                placeholder={t("placeholders.name")}
                label={t("name")}
                horz={true}
              />
              <InputController
                control={formData.control}
                name="agentPhoneNumber"
                placeholder={t("placeholders.phone")}
                label={t("phone")}
                horz={true}
              />

              <InputController
                control={formData.control}
                name="companyName"
                placeholder={t("placeholders.companyName")}
                label={t("companyName")}
                horz={true}
              />

              <InputController
                control={formData.control}
                name="license"
                placeholder={t("placeholders.license")}
                label={t("licenseNumber")}
                horz={true}
              />

              <InputController
                control={formData.control}
                name="idNumber"
                placeholder={t("placeholders.idNumber")}
                label={t("idNumber")}
                horz={true}
              />

              <InputController
                control={formData.control}
                name="experienceYears"
                placeholder={t("placeholders.experience")}
                label={t("yearsOfExperience")}
                type="number"
                horz={true}
              />

              <InputController
                control={formData.control}
                name="facebookUrl"
                placeholder={t("placeholders.facebookUrl")}
                label={t("fbUrl")}
                horz={true}
              />

              <InputController
                control={formData.control}
                name="specializedPropertyTypeId"
                label={t("specializedPropertyType")}
                type="select"
                placeholder={t("placeholders.propertyType")}
                options={formattedPropertyTypes}
              />

              <InputController
                control={formData.control}
                name="specializedRegionId"
                label={t("specializedRegion")}
                type="select"
                placeholder={t("placeholders.region")}
                options={formattedRegions}
              />

              <CustomFileInput
                form={formData}
                name="companyLogo"
                label={t("companyLogo")}
                description={t("placeholders.companyLogoDesc")}
              />

              <InputController
                control={formData.control}
                name="bio"
                type="textarea"
                placeholder={t("placeholders.bio")}
                label={t("bio")}
                horz={true}
              />

              <div className="mt-7">
                <InputController
                  control={formData.control}
                  name="confirm"
                  label={t("confirmInfo")}
                  type="checkbox"
                  checkLP="right"
                />
              </div>
              <div className="flex justify-end mt-10">
                <Button disabled={disable || isPending} type="submit">
                  {t("editTitle")}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditAgentModel;
