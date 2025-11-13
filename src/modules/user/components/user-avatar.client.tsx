"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserI } from "@/types/user";
import { useEffect, useState } from "react";

interface UserAvatarProps {
  user: Pick<UserI, "image" | "name">;
}

export function UserAvatar({ user }: UserAvatarProps) {
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (user?.image) {
      if (
        typeof user?.image === "object" &&
        user?.image &&
        "name" in user?.image
      ) {
        const url = URL.createObjectURL(user.image);
        setImageUrl(url);
        return () => URL.revokeObjectURL(url);
      } else {
        setImageUrl(user?.image);
      }
    }
  }, [user?.image]);

  return (
    <Avatar>
      <AvatarImage
        src={
          imageUrl
            ? imageUrl
            : "https://avatars.githubusercontent.com/u/124599?v=4"
        }
        alt={user?.name!}
      />
      <AvatarFallback className="rounded-lg">{user?.name}</AvatarFallback>
    </Avatar>
  );
}
