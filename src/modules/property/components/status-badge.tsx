import React from "react";

const StatusBadge = ({ status }: { status: string }) => {
  return status === "APPROVED" ? (
    <div className="bg-green-300/20 text-[12px] font-semibold px-2 py-1 text-green-600 w-fit rounded-full">
      Approved
    </div>
  ) : status === "PENDING" ? (
    <div className="bg-yellow-300/20 text-[12px] font-semibold px-2 py-1 text-yellow-600 w-fit rounded-full">
      Pending
    </div>
  ) : (
    <div className="bg-red-300/20 text-[12px] font-semibold px-2 py-1 text-red-600 w-fit rounded-full">
      Rejected
    </div>
  );
};

export default StatusBadge;
