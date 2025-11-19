"use client";

import { getMonthlyRevenueAction } from "@/actions/stats.actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useState } from "react";
import OverviewRevenueChart from "./overview-revenue-chart.client";

const OverViewRevenueCardSkeleton = () => {
  return (
    <Card className="col-span-1 lg:col-span-4">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle>
          <Skeleton className="h-6 w-32" />
        </CardTitle>
        <Skeleton className="h-9 w-20" />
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

const OverViewRevenueCard = () => {
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState(currentYear);

  const years = Array.from({ length: 6 }, (_, i) => currentYear - i);

  const {
    data: monthlyRevenue,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["monthly-revenue", selectedYear],
    queryFn: () => getMonthlyRevenueAction(selectedYear),
  });
  const t = useTranslations("Dashboard");

  if (error) {
    return (
      <Card className="col-span-1 lg:col-span-4">
        <CardContent className="p-6">
          <div className="text-center text-red-500">
            Error loading revenue data
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="col-span-1 lg:col-span-4">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle>{t("overview")}</CardTitle>
        <Select
          value={selectedYear.toString()}
          onValueChange={(value) => setSelectedYear(parseInt(value))}
        >
          <SelectTrigger className="w-[100px]">
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            {years.map((year) => (
              <SelectItem key={year} value={year.toString()}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="ps-2">
        {isLoading ? (
          <div className="w-full h-[350px] flex pl-6">
            <div className="flex flex-col justify-between h-full py-4 pr-9">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-4 w-12" />
              ))}
            </div>

            <div className="flex-1 flex flex-col">
              <div className="flex-1 flex items-end space-x-1 pb-6">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 flex flex-col items-center justify-end space-y-2 h-full"
                  >
                    {/* Chart bar */}
                    <Skeleton
                      className="w-3/4 rounded-t-sm"
                      style={{
                        height: `${Math.random() * 80 + 10}%`,
                        minHeight: "15px",
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* X-axis labels */}
              <div className="flex justify-between px-2 h-6">
                {[...Array(12)].map((_, i) => (
                  <Skeleton key={i} className="h-3 w-8" />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <OverviewRevenueChart data={monthlyRevenue?.data || []} />
        )}
      </CardContent>
    </Card>
  );
};

export { OverViewRevenueCard, OverViewRevenueCardSkeleton };
