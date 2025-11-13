"use server";

import db from "@/lib/db";

function getMonthDateRanges() {
  const now = new Date();
  const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

  startOfThisMonth.setHours(0, 0, 0, 0);
  startOfLastMonth.setHours(0, 0, 0, 0);
  endOfLastMonth.setHours(23, 59, 59, 999);
  now.setHours(23, 59, 59, 999);

  return { now, startOfThisMonth, startOfLastMonth, endOfLastMonth };
}

export const getRevenueStatsAction = async () => {
  try {
    const { now, startOfThisMonth, startOfLastMonth, endOfLastMonth } =
      getMonthDateRanges();

    const [totalRevenueData, currentMonthRevenueData, lastMonthRevenueData] =
      await Promise.all([
        db.transactions.aggregate({
          _sum: { amount: true },
          where: { propertyTransaction: { property: { status: "APPROVED" } } },
        }),
        db.transactions.aggregate({
          _sum: { amount: true },
          where: {
            propertyTransaction: { property: { status: "APPROVED" } },
            createdAt: { gte: startOfThisMonth, lte: now },
          },
        }),
        db.transactions.aggregate({
          _sum: { amount: true },
          where: {
            propertyTransaction: { property: { status: "APPROVED" } },
            createdAt: { gte: startOfLastMonth, lte: endOfLastMonth },
          },
        }),
      ]);

    const thisMonthRevenue = Number(currentMonthRevenueData._sum.amount || 0);
    const lastMonthRevenue = Number(lastMonthRevenueData._sum.amount || 0);
    const totalRevenue = Number(totalRevenueData._sum.amount || 0);

    let monthlyPercentChange = 0;
    if (lastMonthRevenue > 0) {
      monthlyPercentChange =
        ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100;
    } else if (thisMonthRevenue > 0) {
      monthlyPercentChange = 100;
    }

    return {
      success: true,
      message: "Successfully retrieved revenue statistics",
      data: {
        total: totalRevenue,
        monthlyPercentChange: Number(monthlyPercentChange.toFixed(2)),
      },
    };
  } catch (error) {
    console.error("Error fetching revenue stats:", error);
    return {
      success: false,
      message: "Failed to retrieve revenue statistics",
      data: null,
    };
  }
};

export const getActiveUserStatsAction = async () => {
  try {
    const { now, startOfThisMonth, startOfLastMonth, endOfLastMonth } =
      getMonthDateRanges();

    const [totalActiveUser, currentMonthActiveUser, lastMonthActiveUser] =
      await Promise.all([
        db.user.count({ where: { emailVerified: true } }),
        db.user.count({
          where: {
            emailVerified: true,
            createdAt: { gte: startOfThisMonth, lte: now },
          },
        }),
        db.user.count({
          where: {
            emailVerified: true,
            createdAt: { gte: startOfLastMonth, lte: endOfLastMonth },
          },
        }),
      ]);

    let monthlyPercentChange = 0;
    if (lastMonthActiveUser > 0) {
      monthlyPercentChange =
        ((currentMonthActiveUser - lastMonthActiveUser) / lastMonthActiveUser) *
        100;
    } else if (currentMonthActiveUser > 0) {
      monthlyPercentChange = 100;
    }

    return {
      success: true,
      message: "Successfully retrieved active user statistics",
      data: {
        total: totalActiveUser,
        monthlyPercentChange: Number(monthlyPercentChange.toFixed(2)),
      },
    };
  } catch (error) {
    console.error("Error fetching active user stats:", error);
    return {
      success: false,
      message: "Failed to retrieve active user statistics",
      data: null,
    };
  }
};

export const getActiveAgentStatsAction = async () => {
  try {
    const { now, startOfThisMonth, startOfLastMonth, endOfLastMonth } =
      getMonthDateRanges();

    const [totalActiveAgent, currentMonthActiveAgent, lastMonthActiveAgent] =
      await Promise.all([
        db.agent.count({ where: { approvalStatus: "APPROVED" } }),
        db.agent.count({
          where: {
            approvalStatus: "APPROVED",
            createdAt: { gte: startOfThisMonth, lte: now },
          },
        }),
        db.agent.count({
          where: {
            approvalStatus: "APPROVED",
            createdAt: { gte: startOfLastMonth, lte: endOfLastMonth },
          },
        }),
      ]);

    let monthlyPercentChange = 0;
    if (lastMonthActiveAgent > 0) {
      monthlyPercentChange =
        ((currentMonthActiveAgent - lastMonthActiveAgent) /
          lastMonthActiveAgent) *
        100;
    } else if (currentMonthActiveAgent > 0) {
      monthlyPercentChange = 100;
    }

    return {
      success: true,
      message: "Successfully retrieved active agent statistics",
      data: {
        total: totalActiveAgent,
        monthlyPercentChange: Number(monthlyPercentChange.toFixed(2)),
      },
    };
  } catch (error) {
    console.error("Error fetching active agent stats:", error);
    return {
      success: false,
      message: "Failed to retrieve active agent statistics",
      data: null,
    };
  }
};

export const getActivePropertyStatsAction = async () => {
  try {
    const { now, startOfThisMonth, startOfLastMonth, endOfLastMonth } =
      getMonthDateRanges();

    const [
      totalActiveProperty,
      currentMonthActiveProperty,
      lastMonthActiveProperty,
    ] = await Promise.all([
      db.properties.count({ where: { status: "APPROVED" } }),
      db.properties.count({
        where: {
          status: "APPROVED",
          createdAt: { gte: startOfThisMonth, lte: now },
        },
      }),
      db.properties.count({
        where: {
          status: "APPROVED",
          createdAt: { gte: startOfLastMonth, lte: endOfLastMonth },
        },
      }),
    ]);

    let monthlyPercentChange = 0;
    if (lastMonthActiveProperty > 0) {
      monthlyPercentChange =
        ((currentMonthActiveProperty - lastMonthActiveProperty) /
          lastMonthActiveProperty) *
        100;
    } else if (currentMonthActiveProperty > 0) {
      monthlyPercentChange = 100;
    }

    return {
      success: true,
      message: "Successfully retrieved active property statistics",
      data: {
        total: totalActiveProperty,
        monthlyPercentChange: Number(monthlyPercentChange.toFixed(2)),
      },
    };
  } catch (error) {
    console.error("Error fetching active property stats:", error);
    return {
      success: false,
      message: "Failed to retrieve active property statistics",
      data: null,
    };
  }
};

export async function getMonthlyRevenueAction(year: number) {
  try {
    const monthlyPromises = Array.from({ length: 12 }, async (_, i) => {
      const monthStart = new Date(year, i, 1);
      const monthEnd = new Date(year, i + 1, 1);

      const monthlySum = await db.transactions.aggregate({
        where: {
          createdAt: {
            gte: monthStart,
            lt: monthEnd,
          },
        },
        _sum: {
          amount: true,
        },
      });

      return {
        name: monthStart.toLocaleString("default", { month: "short" }),
        total: monthlySum._sum.amount ? Number(monthlySum._sum.amount) : 0,
      };
    });

    const monthlyData = await Promise.all(monthlyPromises);

    return {
      success: true,
      data: monthlyData,
      message: "Successfully retrieved monthly revenue statistics",
    };
  } catch (error) {
    console.error("Error fetching monthly revenue:", error);
    return {
      success: false,
      message: "Failed to fetch monthly revenue",
      data: [],
    };
  }
}

export const getGeneralPropertyStats = async () => {
  try {
    const now = new Date();
    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [thisMonthPosted, latestPosts] = await Promise.all([
      db.properties.count({
        where: {
          createdAt: {
            gte: startOfThisMonth,
            lt: now,
          },
        },
      }),
      db.properties.findMany({
        take: 5,
        orderBy: {
          createdAt: "desc",
        },
        include: {
          propertyImages: true,
          propertyRegion: {
            include: {
              townShip: true,
            },
          },
        },
      }),
    ]);

    return {
      success: true,
      data: {
        thisMonthPosted,
        latestPosts,
      },
      message: "Successfully retrieved general property stats",
    };
  } catch (error) {
    console.log("Error fetching general property stats:", error);
    return {
      success: false,
      message: "Failed to fetch general property stats",
      data: null,
    };
  }
};
