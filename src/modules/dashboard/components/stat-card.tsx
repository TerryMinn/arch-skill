import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { LucideIcon } from "lucide-react";

type StatCardProps = {
  icon: LucideIcon;
  title: string;
  primaryStatement: string;
  secondaryStatement: string;
};

const StatCardSkeleton = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        {/* Title placeholder */}
        <CardTitle className="text-sm font-medium">
          <Skeleton className="h-4 w-24" />
        </CardTitle>
        {/* Icon placeholder */}
        <Skeleton className="h-4 w-4 rounded-full" />
      </CardHeader>
      <CardContent>
        {/* Primary number placeholder */}
        <Skeleton className="h-6 w-16 mb-2" />
        {/* Secondary text placeholder */}
        <Skeleton className="h-3 w-20" />
      </CardContent>
    </Card>
  );
};

const StatCard = ({
  title,
  icon,
  primaryStatement,
  secondaryStatement,
}: StatCardProps) => {
  const Icon = icon;
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{primaryStatement}</div>
        <p className="text-muted-foreground text-xs">{secondaryStatement}</p>
      </CardContent>
    </Card>
  );
};

export { StatCard, StatCardSkeleton };
