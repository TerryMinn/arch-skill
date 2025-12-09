"use server";

import { AgentHeaders } from "@/constants/csv";
import { ResponseStatus } from "@/constants/status";
import { auth } from "@/lib/auth/auth";
import { checkUserPermission } from "@/lib/auth/permissions/check-permission";
import db from "@/lib/db";
import agentApprovalTemplate from "@/lib/mails/agent-approval-template";
import agentRejectionTemplate from "@/lib/mails/agent-rejection-template";
import { sendEmail } from "@/lib/mails/email";
import { ActionState, PaginationQuery } from "@/types";
import { CreateAgentSchema, CreateAgentType } from "@/types/agent";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export const getAgentsAction = async ({
  limit = 10,
  page = 1,
  q = "",
  sort_by = "createdAt",
  sort_dir = "desc",
}: PaginationQuery) => {
  const skip = (page - 1) * limit || 0;

  const filters = [];

  filters.push({
    name: {
      contains: q,
      mode: "insensitive" as const,
    },
  });

  const [user, total] = await Promise.all([
    db.agent.findMany({
      where: {
        AND: filters,
      },
      take: Number(limit),
      skip: skip,
      orderBy: {
        [sort_by as string]: sort_dir,
      },
      include: {
        createdBy: true,
        user: true,
        AgentRegions: {
          orderBy: {
            createdAt: "asc",
          },
        },
        AgentPropertyTypes: {
          orderBy: {
            createdAt: "asc",
          },
        },
      },
    }),
    db.agent.count({
      where: {
        AND: filters,
      },
    }),
  ]);

  const result = {
    data: user,
    pagination: {
      currentPage: page,
      limit,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
    },
    message: ResponseStatus.OK,
  };

  return result;
};

export const createAgentAction = async (
  state: ActionState,
  body: { userId: string; formData: FormData }
) => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    const hasPermission = await checkUserPermission({ agent: ["create"] });

    if (!hasPermission.success) {
      throw new Error("You don't have access to create the agent");
    }

    const user = await db.user.findUnique({
      where: {
        id: body.userId,
      },
    });

    if (user?.banned || !user?.emailVerified) {
      throw new Error("This user can't be set to the agent.");
    }

    const payload = Object.fromEntries(body.formData);

    const validation = CreateAgentSchema.safeParse(payload);

    if (!validation.success) {
      return {
        message: validation.error.issues[0].message,
        success: false,
      };
    }

    const result = await db.$transaction(async (tx) => {
      const createdAgent = await tx.agent.create({
        data: {
          agentPhoneNumber: payload.agentPhoneNumber as string,
          agentProfileUrl: payload.agentProfileUrl
            ? (payload.agentProfileUrl as string)
            : user.image || "https://github.com/shadcn.png",
          bio: payload.bio as string,
          companyName: (payload.companyName as string) || "",
          companyLogo: (payload.companyLogo as string) || "",
          experienceYears: Number(payload.experienceYears) as number,
          urls: [
            {
              provider: "facebook",
              url: payload.facebookUrl as string,
            },
          ],
          idNumber: payload.idNumber as string,
          license: payload.license as string,
          name: payload.name as string,
          userId: body.userId,
          createdById: session?.user.id as string,
          approvalStatus: "APPROVED",
          slug: user.name
            .toLowerCase()
            .replace(/ /g, "-")
            .replace(/[^\w-]+/g, ""),
          code: `agent-${Math.random()
            .toString(5)
            .substring(2, 8)
            .toUpperCase()}`,
        },
      });

      await tx.user.update({
        where: {
          id: body.userId,
        },
        data: {
          isAgent: true,
        },
      });

      const specializedPropertyTypeId = (payload as unknown as CreateAgentType)
        .specializedPropertyTypeId;
      if (specializedPropertyTypeId) {
        await tx.agentPropertyTypes.create({
          data: {
            agentId: createdAgent.id,
            propertyTypeId: specializedPropertyTypeId as string,
          },
        });
      }

      const specializedRegionId = (payload as unknown as CreateAgentType)
        .specializedRegionId;
      if (specializedRegionId) {
        await tx.agentRegions.create({
          data: {
            agentId: createdAgent.id,
            regionId: specializedRegionId as string,
          },
        });
      }

      return createdAgent;
    });

    revalidatePath("/dashboard/agents");
    revalidatePath("/dashboard/users");

    return {
      success: true,
      message: "Successfully created the agent",
      data: result,
    };
  } catch (error) {
    console.log({ error });
    return {
      success: false,
      message: (error as Error).message || "Failed to create the agent",
    };
  }
};

export const updateAgentAction = async (
  state: ActionState,
  body: { agentId: string; formData: FormData }
) => {
  try {
    const hasPermission = await checkUserPermission({ agent: ["update"] });

    if (!hasPermission.success) {
      throw new Error("You don't have access to update the agent");
    }

    const payload = Object.fromEntries(body.formData);
    const validation = CreateAgentSchema.safeParse(payload);

    if (!validation.success) {
      return {
        message: validation.error.issues[0].message,
        success: false,
      };
    }

    const updatedData: Partial<CreateAgentType> & {
      experienceYears: number;
      agentProfileUrl?: string;
      companyLogo?: string;
      urls: object[];
    } = {
      agentPhoneNumber: payload.agentPhoneNumber as string,
      bio: payload.bio as string,
      companyName: payload.companyName as string,
      experienceYears: Number(payload.experienceYears) as number,
      urls: [
        {
          provider: "facebook",
          url: payload.facebookUrl as string,
        },
      ],
      idNumber: payload.idNumber as string,
      license: payload.license as string,
      name: payload.name as string,
    };

    if (payload.agentProfileUrl) {
      updatedData.agentProfileUrl = payload.agentProfileUrl as string;
    }

    if (payload.companyLogo) {
      updatedData.companyLogo = payload.companyLogo as string;
    }

    const result = await db.$transaction(async (tx) => {
      const updatedAgent = await tx.agent.update({
        where: {
          id: body.agentId,
        },
        data: updatedData,
      });

      if ((payload as unknown as CreateAgentType).specializedPropertyTypeId) {
        const specializedPropertyTypeId = (
          payload as unknown as CreateAgentType
        ).specializedPropertyTypeId;

        const existingAgentPropertyType = await tx.agentPropertyTypes.findFirst(
          {
            where: {
              agentId: body.agentId,
            },
            orderBy: {
              createdAt: "asc",
            },
          }
        );

        if (existingAgentPropertyType) {
          await tx.agentPropertyTypes.update({
            where: {
              id: existingAgentPropertyType.id,
            },
            data: {
              propertyTypeId: specializedPropertyTypeId,
            },
          });
        } else {
          await tx.agentPropertyTypes.create({
            data: {
              agentId: body.agentId,
              propertyTypeId: specializedPropertyTypeId as string,
            },
          });
        }
      }

      if ((payload as unknown as CreateAgentType).specializedRegionId) {
        const regionId = (payload as unknown as CreateAgentType)
          .specializedRegionId;

        const existingAgentRegion = await tx.agentRegions.findFirst({
          where: {
            agentId: body.agentId,
          },
          orderBy: {
            createdAt: "asc",
          },
        });

        if (existingAgentRegion) {
          await tx.agentRegions.update({
            where: {
              id: existingAgentRegion.id,
            },
            data: {
              regionId: regionId,
            },
          });
        } else {
          await tx.agentRegions.create({
            data: {
              agentId: body.agentId,
              regionId: regionId as string,
            },
          });
        }
      }

      return updatedAgent;
    });

    revalidatePath("/dashboard/agents");

    return {
      success: true,
      message: "Successfully updated the agent",
      data: result,
    };
  } catch (error) {
    console.error("Error updating agent:", error);
    return {
      success: false,
      message: (error as Error).message || "Failed to update the agent",
    };
  }
};

export const deleteAgentAction = async (
  state: ActionState,
  agentId: string
) => {
  try {
    const hasPermission = await checkUserPermission({ agent: ["delete"] });

    if (!hasPermission.success) {
      throw new Error("You don't have access to delete the agent");
    }

    await db.$transaction(async (tx) => {
      const agent = await tx.agent.findUnique({
        where: {
          id: agentId,
        },
        select: {
          userId: true,
        },
      });

      if (!agent) {
        throw new Error("Agent not found");
      }

      await tx.user.update({
        where: {
          id: agent.userId,
        },
        data: {
          isAgent: false,
        },
      });

      await tx.agent.delete({
        where: {
          id: agentId,
        },
      });
    });

    revalidatePath("/dashboard/agents");

    return {
      message: "Successfully deleted the agent",
      success: true,
    };
  } catch (e) {
    return {
      message: (e as Error).message || "Failed to delete the agent",
      success: false,
    };
  }
};

export const approveAgentAction = async (
  state: ActionState,
  agentId: string
) => {
  try {
    const hasPermission = await checkUserPermission({
      agent: ["approve"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to approve the agent");
    }

    const result = await db.$transaction(async (tx) => {
      const updatedAgent = await tx.agent.update({
        where: {
          id: agentId,
        },
        data: {
          approvalStatus: "APPROVED",
        },
        include: {
          user: true,
        },
      });

      const emailRes = await sendEmail({
        text: await agentApprovalTemplate(updatedAgent.name),
        subject: "Update on Your Agent Application - Hinthar Property",
        to: updatedAgent.user.email,
      });

      if (!emailRes.success) {
        throw new Error("Failed to send approval email");
      }

      return updatedAgent;
    });

    revalidatePath("/dashboard/agents");

    return {
      success: true,
      message: "Successfully approved the agent",
      data: result,
    };
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message || "Failed to approve the agent",
    };
  }
};

export const rejectAgentAction = async (
  state: ActionState,
  agentId: string
) => {
  try {
    const hasPermission = await checkUserPermission({
      agent: ["reject"],
    });

    if (!hasPermission.success) {
      throw new Error("You don't have access to reject the agent");
    }

    const result = await db.$transaction(async (tx) => {
      const updatedAgent = await tx.agent.update({
        where: {
          id: agentId,
        },
        data: {
          approvalStatus: "REJECTED",
        },
        include: {
          user: true,
        },
      });

      const emailRes = await sendEmail({
        text: await agentRejectionTemplate(updatedAgent.name),
        subject: "Update on Your Agent Application - Hinthar Property",
        to: updatedAgent.user.email,
      });

      if (!emailRes.success) {
        throw new Error("Failed to send rejection email");
      }

      return updatedAgent;
    });

    revalidatePath("/dashboard/agents");

    return {
      success: true,
      message: "Successfully rejected the agent",
      data: result,
    };
  } catch (error) {
    return {
      success: false,
      message: (error as Error).message || "Failed to reject the agent",
    };
  }
};

export async function exportAgentsCSVAction() {
  try {
    const agents = await db.agent.findMany({
      include: {
        createdBy: {
          select: {
            name: true,
            email: true,
          },
        },
        AgentPropertyTypes: {
          include: {
            propertyType: {
              select: {
                name: true,
                slug: true,
              },
            },
          },
        },
        AgentRegions: {
          include: {
            region: {
              select: {
                name: true,
                slug: true,
                parent: {
                  select: {
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const rows = agents.map((agent) => {
      return [
        agent.id,
        `"${(agent.name || "").replace(/"/g, '""')}"`,
        `"${(agent.companyName || "").replace(/"/g, '""')}"`,
        `"${(agent.license || "").replace(/"/g, '""')}"`,
        `"${(agent.idNumber || "").replace(/"/g, '""')}"`,
        agent.agentPhoneNumber || "",
        agent.experienceYears?.toString() || "0",
        agent.approvalStatus || "",
        `"${(agent.bio || "").replace(/"/g, '""').replace(/\n/g, " ").replace(/\r/g, " ")}"`,
        `"${
          agent.AgentPropertyTypes?.map((apt) => apt.propertyType.name).join(
            "; "
          ) || ""
        }"`,
        `"${agent.AgentRegions?.map((ar) => ar.region.name).join("; ") || ""}"`,
        `"${
          agent.AgentRegions?.map((ar) => ar.region.parent?.name).join("; ") ||
          ""
        }"`,
        `"${(agent.createdBy?.name || "").replace(/"/g, '""')}"`,
        agent.createdBy?.email || "",
        new Date(agent.createdAt).toISOString().split("T")[0],
        new Date(agent.updatedAt).toISOString().split("T")[0],
        agent.agentProfileUrl || "",
      ];
    });

    const csvContent = [
      AgentHeaders.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\r\n");

    const csvData = "\uFEFF" + csvContent;

    return {
      success: true,
      data: {
        csvData,
        filename: `agents-export-${new Date().toISOString().split("T")[0]}.csv`,
      },
      message: "Successfully exported csv.",
    };
  } catch (error) {
    console.error("Agent export error:", error);
    return { success: false, message: "Failed to export agents" };
  }
}
