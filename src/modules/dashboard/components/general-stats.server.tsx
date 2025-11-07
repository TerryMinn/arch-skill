import { Suspense } from "react";
import { StatCardSkeleton } from "./stat-card";
import {
  AgentStatCard,
  PropertyStatCard,
  RevenueStatCard,
  UserStatCard,
} from "./stat-cards.server";

const GeneralStats = () => {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Suspense fallback={<StatCardSkeleton />}>
        <RevenueStatCard />
      </Suspense>

      <Suspense fallback={<StatCardSkeleton />}>
        <UserStatCard />
      </Suspense>

      <Suspense fallback={<StatCardSkeleton />}>
        <AgentStatCard />
      </Suspense>

      <Suspense fallback={<StatCardSkeleton />}>
        <PropertyStatCard />
      </Suspense>
    </div>
  );
};

export default GeneralStats;
