"use client";

import { sendVerificationEmailAction } from "@/actions/auth.actions";
import {
  banUserAction,
  deleteUserAction,
  getUsersAction,
  unbanUserAction,
} from "@/actions/user.actions";
import useToast from "@/hooks/use-toast";
import {
  createAgentWithImage,
  createUserWithImage,
  updateUserWithImage,
} from "@/lib/action-with-upload";
import { getQueryParam, splitName } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import { CreateAgentSchema, CreateAgentType } from "@/types/agent";
import {
  AddNewUserSchema,
  AddNewUserType,
  BanUserSchema,
  BanUserType,
  ResponseUser,
  UpdateUserSchema,
  UpdateUserType,
  UserI,
} from "@/types/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ColumnFiltersState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import { useSearchParams } from "next/navigation";
import { startTransition, useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useUserColumn } from "./use-user-column";

type PropsType = {
  user: UserI;
  onOpenChange: () => void;
  isOpen?: boolean;
};

export const useDeleteUserMutation = ({ user, onOpenChange }: PropsType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [state, formAction] = useActionState(deleteUserAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const onSubmit = async () => {
    const previousData = queryClient.getQueryData(["user", {}]);

    try {
      queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
        return {
          ...preData,
          data: preData.data.filter((ele) => ele.id != user.id),
        };
      });

      startTransition(() => {
        formAction(user.id);
      });
      onOpenChange();
    } catch (error) {
      console.log("Error:", error);
      queryClient.setQueryData(["user", query], previousData);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  };

  return { onSubmit };
};

export const useSendVerificationEmail = ({ user, onOpenChange }: PropsType) => {
  const [state, formAction, isPending] = useActionState(
    sendVerificationEmailAction,
    {
      message: "",
      success: false,
    }
  );

  useToast({ state });

  useEffect(() => {
    if (state.success && !isPending) {
      onOpenChange();
    }
  }, [state]);

  const onSubmit = async () => {
    try {
      startTransition(() => {
        formAction(user.email);
      });
    } catch (error) {
      console.log("Error:", error);
    } finally {
    }
  };

  return { onSubmit, isPending };
};

export const useBanUserMutation = ({ onOpenChange, user }: PropsType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(banUserAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm({
    resolver: zodResolver(BanUserSchema),
  });

  useEffect(() => {
    const subscription = formData.watch((value) => {
      if (value.confirm) {
        setDisable(false);
      } else {
        setDisable(true);
      }
    });
    return () => subscription.unsubscribe();
  }, [formData]);

  useEffect(() => {
    if (state.success) {
      formData.reset({
        banReason: "",
        confirm: false,
      });
    }
  }, [state]);

  const onSubmit = async (data: BanUserType) => {
    const previousData = queryClient.getQueryData(["user", {}]);

    try {
      queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
        return {
          ...preData,
          data: preData.data.map((ele) => {
            return ele.id === user.id
              ? { ...ele, banned: true, banReason: data.banReason }
              : ele;
          }),
        };
      });

      startTransition(() => {
        formAction({ payload: data, userId: user.id });
      });
      onOpenChange();
    } catch (error) {
      console.error("Error: ", error);
      queryClient.setQueryData(["user", query], previousData);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export const useUnbanUserMutation = ({ user, onOpenChange }: PropsType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [state, formAction] = useActionState(unbanUserAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const onSubmit = async () => {
    const previousData = queryClient.getQueryData(["user", {}]);

    try {
      queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
        return {
          ...preData,
          data: preData.data.map((ele) =>
            ele.id == user.id
              ? {
                  ...ele,
                  banned: false,
                  banReason: "",
                }
              : ele
          ),
        };
      });

      startTransition(() => {
        formAction(user.id);
      });
      onOpenChange();
    } catch (error) {
      console.log("Error:", error);
      queryClient.setQueryData(["user", query], previousData);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  };

  return { onSubmit };
};

export const useSetAgentMutation = ({
  isOpen,
  onOpenChange,
  user,
}: PropsType) => {
  const initialValue: CreateAgentType = {
    agentPhoneNumber: "",
    bio: "",
    companyName: "",
    experienceYears: "",
    facebookUrl: "",
    idNumber: "",
    license: "",
    name: "",
    agentProfileUrl: undefined,
  };

  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(createAgentWithImage, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm({
    defaultValues: initialValue,
    resolver: zodResolver(CreateAgentSchema),
  });

  useEffect(() => {
    const subscription = formData.watch((value) => {
      if (value.confirm) {
        setDisable(false);
      } else {
        setDisable(true);
      }
    });
    return () => subscription.unsubscribe();
  }, [formData]);

  useEffect(() => {
    if (!isOpen) {
      formData.reset(initialValue);
    }
  }, [isOpen, formData]);

  useEffect(() => {
    if (!isPending && state.message) {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  }, [state]);

  useEffect(() => {
    if (user) {
      formData.reset({
        ...initialValue,
        agentPhoneNumber: user.phone,
        agentProfileUrl: user.image || undefined,
        name: user.name,
      });
    } else {
      formData.reset(initialValue);
    }
  }, [user]);

  const onSubmit = async (data: CreateAgentType) => {
    const previousData = queryClient.getQueryData(["user", {}]);

    try {
      const form = new FormData();
      queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
        return {
          ...preData,
          data: preData.data.map((ele) =>
            ele.id == user.id
              ? {
                  ...ele,
                  isAgent: true,
                }
              : ele
          ),
        };
      });

      for (const key in data) {
        const value = data[key as keyof CreateAgentType];

        if (value !== undefined && key !== "confirm") {
          if (
            (key === "agentProfileUrl" && value instanceof File) ||
            (key === "companyLogo" && value instanceof File)
          ) {
            form.append(key, value);
          } else if (key !== "agentProfileUrl" && key !== "companyLogo") {
            form.append(key, value.toString());
          }
        }
      }

      console.log({ data });

      startTransition(() => {
        formAction({ userId: user.id, formData: form });
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["user", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export const useEditUserMutation = ({ onOpenChange, user }: PropsType) => {
  const initalValue: UpdateUserType = {
    first_name: "",
    last_name: "",
    image: undefined,
    phone: "",
  };

  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(updateUserWithImage, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm({
    defaultValues: initalValue,
    resolver: zodResolver(UpdateUserSchema),
  });

  useEffect(() => {
    const subscription = formData.watch((value) => {
      if (value.confirm) {
        setDisable(false);
      } else {
        setDisable(true);
      }
    });
    return () => subscription.unsubscribe();
  }, [formData]);

  useEffect(() => {
    if (user) {
      const { first_name, last_name } = splitName(user.name);

      formData.reset({
        confirm: false,
        first_name,
        last_name,
        image: user.image || "",
        phone: user.phone,
      });
    }
  }, [user, formData]);

  useEffect(() => {
    if (!isPending && state.message) {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  }, [state]);

  const onSubmit = async (data: UpdateUserType) => {
    const previousData = queryClient.getQueryData(["user", {}]);

    try {
      const form = new FormData();
      let previewImage: string = "";

      if (data.image && data.image instanceof File) {
        previewImage = URL.createObjectURL(data.image as File);
      }

      queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
        return {
          ...preData,
          data: preData.data.map((ele) =>
            ele.id == user.id
              ? {
                  ...ele,
                  name: data.first_name + " " + data.last_name,
                  phone: data.phone,
                  image: previewImage || ele.image,
                }
              : ele
          ),
        };
      });

      for (const key in data) {
        const value = data[key as keyof UpdateUserType];

        if (value !== undefined && key !== "confirm") {
          if (key === "image" && value instanceof File) {
            form.append(key, value);
          } else if (key !== "image") {
            form.append(key, value.toString());
          }
        }
      }

      startTransition(() => {
        formAction({ userId: user.id, formData: form });
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["user", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export const useUserQuery = () => {
  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const UserColumn = useUserColumn();

  const { data: queryData, isLoading } = useQuery({
    queryKey: ["user", query],
    queryFn: async () => {
      const response = await getUsersAction(query);
      return response;
    },
  });

  const table = useReactTable({
    data: queryData?.data || [],
    columns: UserColumn,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    manualPagination: true,
    pageCount: queryData?.pagination?.totalPages || 1,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      pagination: {
        pageIndex:
          Number(query.page ?? (queryData?.pagination?.currentPage || 1)) - 1,
        pageSize: Number(query.limit ?? (queryData?.pagination?.limit || 10)),
      },
    },
  });

  return { table, isLoading };
};

export const useUserMutate = ({
  isOpen,
  onOpenChange,
}: Omit<PropsType, "user">) => {
  const initalValue: AddNewUserType = {
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    image: undefined,
    phone: "",
    confirmPassword: "",
  };

  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(createUserWithImage, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm({
    defaultValues: initalValue,
    resolver: zodResolver(AddNewUserSchema),
  });

  useEffect(() => {
    const subscription = formData.watch((value) => {
      if (value.confirm) {
        setDisable(false);
      } else {
        setDisable(true);
      }
    });
    return () => subscription.unsubscribe();
  }, [formData]);

  useEffect(() => {
    if (!isOpen) {
      formData.reset(initalValue);
    }
  }, [isOpen, formData]);

  useEffect(() => {
    if (!isPending && state.message) {
      queryClient.invalidateQueries({ queryKey: ["user", query] });
    }
  }, [state]);

  const onSubmit = async (data: AddNewUserType) => {
    const previousData = queryClient.getQueryData(["user", {}]);

    try {
      const form = new FormData();
      queryClient.setQueryData(["user", query], (preData: ResponseUser) => {
        return {
          ...preData,
          data: [
            {
              ...data,
              id: preData.data.length + 1,
              name: data.first_name + " " + data.last_name,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
            ...preData.data,
          ],
        };
      });

      for (const key in data) {
        const value = data[key as keyof AddNewUserType];

        if (value !== undefined && key !== "confirm") {
          if (key === "image" && value instanceof File) {
            form.append(key, value);
          } else if (key !== "image") {
            form.append(key, value.toString());
          }
        }
      }

      startTransition(() => {
        formAction(form);
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["user", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};
