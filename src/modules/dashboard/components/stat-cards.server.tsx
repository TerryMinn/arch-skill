import {
  getActiveAgentStatsAction,
  getActivePropertyStatsAction,
  getActiveUserStatsAction,
  getRevenueStatsAction,
} from "@/actions/stats.actions";
import { DollarSign, House, User, Wand } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { StatCard } from "./stat-card";

const getPercentChange = (percentTage: number | undefined) => {
  return `${Number(percentTage) >= 0 ? "+" : ""}${
    Number.isInteger(percentTage) ? percentTage : percentTage?.toFixed(2)
  }%`;
};

const RevenueStatCard = async () => {
  const [t, { data }] = await Promise.all([
    getTranslations("Dashboard"),
    getRevenueStatsAction(),
  ]);

  return (
    <StatCard
      icon={DollarSign}
      primaryStatement={`MMK ${(data?.total || 0).toLocaleString()}`}
      secondaryStatement={t("fromLastMonth", {
        value: getPercentChange(data?.monthlyPercentChange),
      })}
      title={t("totalRevenue")}
    />
  );
};

const UserStatCard = async () => {
  const [t, { data }] = await Promise.all([
    getTranslations("Dashboard"),
    getActiveUserStatsAction(),
  ]);

  return (
    <StatCard
      icon={User}
      primaryStatement={`+${data?.total || 0}`}
      secondaryStatement={t("fromLastMonth", {
        value: getPercentChange(data?.monthlyPercentChange),
      })}
      title={t("totalActiveUsers")}
    />
  );
};

const AgentStatCard = async () => {
  const [t, { data }] = await Promise.all([
    getTranslations("Dashboard"),
    getActiveAgentStatsAction(),
  ]);

  return (
    <StatCard
      icon={Wand}
      primaryStatement={`+${data?.total || 0}`}
      secondaryStatement={t("fromLastMonth", {
        value: getPercentChange(data?.monthlyPercentChange),
      })}
      title={t("totalActiveAgents")}
    />
  );
};

const PropertyStatCard = async () => {
  const [t, { data }] = await Promise.all([
    getTranslations("Dashboard"),
    getActivePropertyStatsAction(),
  ]);

  return (
    <StatCard
      icon={House}
      primaryStatement={`+${data?.total || 0}`}
      secondaryStatement={t("fromLastMonth", {
        value: getPercentChange(data?.monthlyPercentChange),
      })}
      title={t("totalProperties")}
    />
  );
};

export { AgentStatCard, PropertyStatCard, RevenueStatCard, UserStatCard };
