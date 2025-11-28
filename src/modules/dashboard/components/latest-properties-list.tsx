import StatusBadge from "@/components/shared/status-badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Properties,
  PropertyImages,
  PropertyRegions,
  Region,
} from "@/generated/prisma";

type Property = Properties & {
  propertyImages: PropertyImages[];
  propertyRegion: PropertyRegions & {
    townShip: Region;
  };
};

interface RecentSalesProps {
  data: Property[];
}

export const LatestPropertiesListSkeleton = () => {
  return (
    <div className="space-y-6">
      {[...Array(5)].map((_, index) => (
        <div key={index} className="flex items-center gap-4">
          {/* Avatar Skeleton */}
          <Skeleton className="h-10 w-10 rounded-full" />

          {/* Content Skeleton */}
          <div className="flex flex-1 items-center justify-between gap-2">
            <div className="space-y-2 min-w-0 flex-1">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>

            {/* Status Badge Skeleton */}
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
};

export function LatestPropertiesList({ data }: RecentSalesProps) {
  return (
    <div className="space-y-8">
      {data.map((property) => {
        const coverImage =
          property.propertyImages.find((img) => img.isCover)?.imageUrl ||
          property.propertyImages[0].imageUrl;

        return (
          <div key={property.id} className="flex items-center gap-4">
            <Avatar className="h-9 w-9">
              <AvatarImage
                src={coverImage || "/placeholder-avatar.png"}
                alt={property.title}
              />
              <AvatarFallback>
                {property.title.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-1 flex-wrap items-center justify-between">
              <div className="space-y-1 w-[70%]">
                <p className="text-sm leading-none font-medium truncate">
                  {property.title}
                </p>
                <p className="text-muted-foreground text-sm">
                  {property.propertyRegion.townShip.name}
                </p>
              </div>
              <div className="font-medium">
                <StatusBadge status={property.status} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
