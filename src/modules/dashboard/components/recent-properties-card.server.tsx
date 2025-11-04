import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  LatestPropertiesList,
  LatestPropertiesListSkeleton,
} from "./latest-properties-list";
import { getGeneralPropertyStats } from "@/actions/stats.actions";
import { Skeleton } from "@/components/ui/skeleton";

const RecentPropertiesCardSkeleton = () => {
  return (
    <Card className="col-span-1 lg:col-span-3">
      <CardHeader>
        <CardTitle>
          <Skeleton className="h-6 w-32" />
        </CardTitle>
        <CardDescription>
          <Skeleton className="h-4 w-48 mt-1" />
        </CardDescription>
      </CardHeader>
      <CardContent>
        <LatestPropertiesListSkeleton />
      </CardContent>
    </Card>
  );
};

const RecentPropertiesCard = async () => {
  const propertyStats = await getGeneralPropertyStats();

  return (
    <Card className="col-span-1 lg:col-span-3">
      <CardHeader>
        <CardTitle>Recent Posts</CardTitle>
        <CardDescription>
          You have {propertyStats.data?.thisMonthPosted} posts this month.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <LatestPropertiesList data={propertyStats.data?.latestPosts || []} />
      </CardContent>
    </Card>
  );
};

export { RecentPropertiesCard, RecentPropertiesCardSkeleton };
