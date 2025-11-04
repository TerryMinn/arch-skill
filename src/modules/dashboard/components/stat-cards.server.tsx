import {
  getActiveAgentStatsAction,
  getActivePropertyStatsAction,
  getActiveUserStatsAction,
  getRevenueStatsAction,
} from "@/actions/stats.actions";
import { StatCard } from "./stat-card";
import { DollarSign, House, User, Wand } from "lucide-react";

const getSecondaryStatement = (percentTage: number | undefined) => {
  return `${Number(percentTage) >= 0 ? "+" : ""}${
    Number.isInteger(percentTage) ? percentTage : percentTage?.toFixed(2)
  }% from last month`;
};

const RevenueStatCard = async () => {
  const { data } = await getRevenueStatsAction();

  return (
    <StatCard
      icon={DollarSign}
      primaryStatement={`MMK ${(data?.total || 0).toLocaleString()}`}
      secondaryStatement={getSecondaryStatement(data?.monthlyPercentChange)}
      title="Total Revenue"
    />
  );
};

const UserStatCard = async () => {
  const { data } = await getActiveUserStatsAction();

  return (
    <StatCard
      icon={User}
      primaryStatement={`+${data?.total || 0}`}
      secondaryStatement={getSecondaryStatement(data?.monthlyPercentChange)}
      title="Total Active Users"
    />
  );
};

const AgentStatCard = async () => {
  const { data } = await getActiveAgentStatsAction();

  return (
    <StatCard
      icon={Wand}
      primaryStatement={`+${data?.total || 0}`}
      secondaryStatement={getSecondaryStatement(data?.monthlyPercentChange)}
      title="Total Active Agents"
    />
  );
};

const PropertyStatCard = async () => {
  const { data } = await getActivePropertyStatsAction();

  return (
    <StatCard
      icon={House}
      primaryStatement={`+${data?.total || 0}`}
      secondaryStatement={getSecondaryStatement(data?.monthlyPercentChange)}
      title="Total Properties"
    />
  );
};

export { RevenueStatCard, AgentStatCard, UserStatCard, PropertyStatCard };
