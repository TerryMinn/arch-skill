"use server";

import { ResponseStatus } from "@/constants/status";
import { auth } from "@/lib/auth/auth";
import { checkUserPermission } from "@/lib/auth/permissions/check-permission";
import db from "@/lib/db";
import { ActionState, PaginationQuery } from "@/types";
import {
  AccountUpdateSchema,
  AddNewUserSchema,
  BanUserSchema,
  UserI,
} from "@/types/user";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";

export const getUsersAction = async ({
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
    db.user.findMany({
      where: {
        AND: filters,
      },
      take: Number(limit),
      skip: skip,
      orderBy: {
        [sort_by as string]: sort_dir,
      },
      //  include: { accounts: true, sessions: true },
    }),
    db.user.count({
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

export const createUserAction = async (
  state: ActionState,
  formData: FormData
) => {
  try {
    const hasPermission = await checkUserPermission({ user: ["create"] });

    if (!hasPermission.success) {
      throw new Error("You don't have access to create the user");
    }

    const payload = Object.fromEntries(formData);

    const validation = AddNewUserSchema.safeParse(payload);

    if (!validation.success) {
      return {
        message: validation.error.issues[0].message,
        success: false,
      };
    }

    const res = await auth.api.createUser({
      body: {
        email: payload.email as string,
        password: payload.password as string,
        role: "user",
        name: payload.first_name + " " + payload.last_name,
        data: {
          image: payload.image
            ? `${process.env.OBJ_API_URL}/${process.env.OBJ_BUCKET}/user/${payload.image}`
            : "https://github.com/shadcn.png",
          phone: payload.phone as string,
        },
      },
      asResponse: true,
    });

    if (res.status != 200) {
      const errorData = await res.json();

      throw new Error(errorData.message || `HTTP ${res.status}`);
    }

    revalidatePath("/dashboard/users");
    return {
      message: "Succesfully create the user",
      success: true,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
    };
  }
};

export const updateUserAction = async (
  state: ActionState,
  body: { formData: FormData; userId: string }
) => {
  try {
    const payload = Object.fromEntries(body.formData);

    const validation = AccountUpdateSchema.safeParse(payload);

    if (!validation.success) {
      return {
        message: validation.error.issues[0].message,
        success: false,
      };
    }

    const bodyPayload: {
      name: string;
      phone: string;
      image?: string | undefined;
    } = {
      name: payload.first_name + " " + payload.last_name,
      phone: payload.phone as string,
    };

    if (payload.image) {
      bodyPayload.image = `${process.env.OBJ_API_URL}/${process.env.OBJ_BUCKET}/user/${payload.image}`;
    }

    const res = await auth.api.adminUpdateUser({
      body: {
        userId: body.userId,
        data: bodyPayload,
      },
      headers: await headers(),
      asResponse: true,
    });
    if (res.status != 200) {
      const errorData = await res.json();

      throw new Error(errorData.message || `HTTP ${res.status}`);
    }

    const data = await res.json();

    revalidatePath("/dashboard/users");
    revalidatePath("/dashboard/setting/account");
    return {
      message: "Successfully updated the user",
      success: true,
      data: data as UserI,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
      data: null,
    };
  }
};

export const banUserAction = async (
  state: ActionState,
  body: { payload: { banReason: string; confirm?: boolean }; userId: string }
) => {
  try {
    const payload = body.payload;

    const validation = BanUserSchema.safeParse(payload);

    if (!validation.success) {
      return {
        message: validation.error.issues[0].message,
        success: false,
      };
    }

    const res = await auth.api.banUser({
      body: {
        userId: body.userId,
        banReason: payload.banReason as string,
      },
      headers: await headers(),
      asResponse: true,
    });

    if (res.status != 200) {
      const errorData = await res.json();

      throw new Error(errorData.message || `HTTP ${res.status}`);
    }

    revalidatePath("/dashboard/users");
    return {
      message: "Succesfully ban the user",
      success: true,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
    };
  }
};

export const unbanUserAction = async (state: ActionState, userId: string) => {
  try {
    const res = await auth.api.unbanUser({
      body: {
        userId,
      },
      headers: await headers(),
      asResponse: true,
    });

    if (res.status != 200) {
      const errorData = await res.json();
      console.error("Error res:", {
        status: res.status,
        statusText: res.statusText,
        data: errorData,
      });
      throw new Error(errorData.message || `HTTP ${res.status}`);
    }
    revalidatePath("/dashboard/users");

    return {
      message: "Successfully unban the user",
      success: true,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
    };
  }
};

export const deleteUserAction = async (state: ActionState, userId: string) => {
  try {
    const response = await auth.api.removeUser({
      body: {
        userId,
      },
      headers: await headers(),
      asResponse: true,
    });

    if (response.status != 200) {
      const errorData = await response.json();
      console.error("Error response:", {
        status: response.status,
        statusText: response.statusText,
        data: errorData,
      });
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }

    revalidatePath("/dashboard/users");

    return {
      message: "Successfully deleted the user",
      success: true,
    };
  } catch (e) {
    return {
      message: (e as Error).message,
      success: false,
    };
  }
};
