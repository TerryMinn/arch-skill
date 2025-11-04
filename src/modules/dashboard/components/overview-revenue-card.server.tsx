import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getMonthlyRevenueAction } from "@/actions/stats.actions";
import { Skeleton } from "@/components/ui/skeleton";
import OverviewRevenueChart from "./overview-revenue-chart.client";

const OverViewRevenueCardSkeleton = () => {
  return (
    <Card className="col-span-1 lg:col-span-4">
      <CardHeader>
        <CardTitle>
          <Skeleton className="h-6 w-32" />
        </CardTitle>
      </CardHeader>
      <CardContent className="ps-2">
        {/* Chart Skeleton */}
        <div className="w-full h-[350px] flex flex-col justify-end space-y-2">
          {/* Y-axis labels */}
          <div className="flex items-center space-x-4 h-6 mb-2">
            <Skeleton className="h-4 w-12" />
            <div className="flex-1 flex justify-between">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-4 w-8" />
              ))}
            </div>
          </div>

          {/* Chart bars and x-axis */}
          <div className="flex-1 flex items-end space-x-2">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="flex-1 flex flex-col items-center space-y-2"
              >
                {/* Bar with random height for visual variety */}
                <Skeleton
                  className="w-full rounded-t-md"
                  style={{
                    height: `${Math.random() * 70 + 20}%`,
                    minHeight: "20px",
                  }}
                />
                {/* X-axis label */}
                <Skeleton className="h-3 w-10" />
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const OverViewRevenueCard = async () => {
  const monthlyRevenue = await getMonthlyRevenueAction();

  return (
    <Card className="col-span-1 lg:col-span-4">
      <CardHeader>
        <CardTitle>Overview</CardTitle>
      </CardHeader>
      <CardContent className="ps-2">
        <OverviewRevenueChart data={monthlyRevenue.data} />
      </CardContent>
    </Card>
  );
};

export { OverViewRevenueCard, OverViewRevenueCardSkeleton };
