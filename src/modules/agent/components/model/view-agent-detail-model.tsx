"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  useApproveAgentMutate,
  useRejectAgentMutate,
} from "../../hooks/use-agent-view-model";
import { useAgentStore } from "../../stores/use-agent-store";
import { Agent } from "@/generated/prisma";
import { Separator } from "@/components/ui/separator";
import { findSpecificProviderUrl } from "@/lib/utils";
import { UrlsType } from "@/types";
import { AgentWithUser } from "@/types/agent";

export default function ViewAgentDetailModel() {
  const { toViewDetail, setToViewDetail } = useAgentStore();

  const { onSubmit: onApprove } = useApproveAgentMutate({
    onOpenChange: () => setToViewDetail(null),
    agent: toViewDetail as Agent,
  });

  const { onSubmit: onReject } = useRejectAgentMutate({
    onOpenChange: () => setToViewDetail(null),
    agent: toViewDetail as Agent,
  });

  const onOpenChange = () => {
    setToViewDetail(null);
  };

  return (
    <Dialog open={!!toViewDetail} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {toViewDetail?.name}
          </DialogTitle>
          <p className="text-sm text-gray-500">
            {(toViewDetail as AgentWithUser)?.user?.email}
          </p>
        </DialogHeader>

        <div className="space-y-5 mt-4">
          {/* License & Identification */}
          <section className="space-y-2">
            <h3 className="font-medium">License & Identification</h3>
            <div className="flex justify-between text-sm mt-1">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  License Number
                </p>
                <p className="font-medium">{toViewDetail?.license}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  ID Number
                </p>
                <p className="font-medium">{toViewDetail?.idNumber}</p>
              </div>
            </div>
          </section>

          <Separator />

          {/* Background & Social */}
          <section className="space-y-2">
            <h3 className="font-medium">Background & Social</h3>
            <div className="flex justify-between text-sm mt-1">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Experience
                </p>
                <p className="font-medium">
                  {toViewDetail?.experienceYears} years
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Social Media
                </p>
                <p className="font-medium">
                  {
                    findSpecificProviderUrl(
                      "facebook",

                      (toViewDetail?.urls || []) as UrlsType,
                    )?.url
                  }
                </p>
              </div>
            </div>
          </section>
          <Separator />

          {/* Professional Bio */}
          <section className="space-y-2">
            <h3 className="font-medium">Professional Bio</h3>
            <p className="text-sm mt-1">{toViewDetail?.bio}</p>
          </section>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-2 pt-4">
            <button
              className="cursor-pointer px-4 py-2 border border-red-500 text-red-600 dark:text-red-400 dark:border-red-400 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={onReject}
              disabled={toViewDetail?.approvalStatus === "REJECTED"}
            >
              Reject
            </button>
            <button
              className="cursor-pointer px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={onApprove}
              disabled={toViewDetail?.approvalStatus === "APPROVED"}
            >
              Approve
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
