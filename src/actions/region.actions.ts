import db from "@/lib/db";

export const getRegions = async () => {
  try {
    const data = await db.region.findMany({
      where: {
        parentId: null,
      },
    });

    return {
      success: true,
      message: "Successfully fetched regions",
      data,
    };
  } catch (error) {
    return {
      success: false,
      message: (error as Error)?.message || "Failed to fetch regions",
      data: [],
    };
  }
};
