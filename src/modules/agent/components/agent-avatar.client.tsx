"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Agent } from "@/generated/prisma";
import { useEffect, useState } from "react";

interface AgentAvatarProps {
  agent: Pick<Agent, "agentProfileUrl" | "name">;
}

export function AgentAvatar({ agent }: AgentAvatarProps) {
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (agent.agentProfileUrl) {
      if (
        typeof agent.agentProfileUrl === "object" &&
        agent.agentProfileUrl &&
        "name" in agent.agentProfileUrl
      ) {
        const url = URL.createObjectURL(agent.agentProfileUrl);
        setImageUrl(url);
        return () => URL.revokeObjectURL(url);
      } else {
        setImageUrl(agent.agentProfileUrl);
      }
    }
  }, [agent.agentProfileUrl]);

  return (
    <Avatar>
      <AvatarImage
        src={
          imageUrl
            ? imageUrl
            : "https://avatars.githubusercontent.com/u/124599?v=4"
        }
        alt={agent.name!}
      />
      <AvatarFallback className="rounded-lg">{agent.name}</AvatarFallback>
    </Avatar>
  );
}
