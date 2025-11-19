import { getGeneralPropertyStats } from "@/actions/stats.actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getTranslations } from "next-intl/server";
import {
  LatestPropertiesList,
  LatestPropertiesListSkeleton,
} from "./latest-properties-list";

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
  const [t, propertyStats] = await Promise.all([
    getTranslations("Dashboard"),
    getGeneralPropertyStats(),
  ]);

  return (
    <Card className="col-span-1 lg:col-span-3">
      <CardHeader>
        <CardTitle>{t("recentPosts")}</CardTitle>
        <CardDescription>
          {t("recentPostsDescription", {
            value: propertyStats.data?.thisMonthPosted as number,
          })}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <LatestPropertiesList data={propertyStats.data?.latestPosts || []} />
      </CardContent>
    </Card>
  );
};

export { RecentPropertiesCard, RecentPropertiesCardSkeleton };
