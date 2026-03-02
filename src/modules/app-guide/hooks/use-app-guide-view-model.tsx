import {
  createAppGuideAction,
  deleteAppGuideAction,
  getAppGuidesAction,
  updateAppGuideAction,
} from "@/actions/app-guide.actions";
import useToast from "@/hooks/use-toast";
import { authClient } from "@/lib/auth/auth-client";
import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import {
  AppGuideWithUser,
  CreateAppGuideSchema,
  CreateAppGuideType,
  ResponseAppGuide,
  UpdateAppGuideSchema,
  UpdateAppGuideType,
} from "@/types/app-guide-type";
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
import { useAppGuideColumn } from "./use-app-guide-column";

type PropsType = {
  appGuide: AppGuideWithUser;
  onOpenChange: () => void;
  isOpen?: boolean;
};

export const useAppGuideQuery = () => {
  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    bio: false,
    urls: false,
  });
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const appGuideColumn = useAppGuideColumn();

  const { data: queryData, isLoading } = useQuery({
    queryKey: ["app-guide", query],
    queryFn: () => getAppGuidesAction(query),
  });

  const table = useReactTable({
    data: queryData?.data || [],
    columns: appGuideColumn,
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

export const useAppGuideMutate = ({
  isOpen,
  onOpenChange,
}: Omit<PropsType, "appGuide">) => {
  const { data: session } = authClient.useSession();

  const initialValue: CreateAppGuideType = {
    title: "",
    ytUrl: "",
  };

  const queryClient = useQueryClient();
  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(createAppGuideAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm({
    defaultValues: initialValue,
    resolver: zodResolver(CreateAppGuideSchema),
  });

  useEffect(() => {
    const subscription = formData.watch((value) => {
      setDisable(!value.confirm);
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
      queryClient.invalidateQueries({ queryKey: ["app-guide", query] });
    }
  }, [state]);

  const onSubmit = async (data: CreateAppGuideType) => {
    const previousData = queryClient.getQueryData(["app-guide", query]);

    try {
      const form = new FormData();
      queryClient.setQueryData(["app-guide", query], (preData: ResponseAppGuide) => {
        return {
          ...preData,
          data: [
            {
              ...data,
              id: String(preData?.data?.length + 1 || 1),
              createById: session?.user?.id as string,
              createdAt: new Date(),
              updatedAt: new Date(),
              createdBy: session?.user as never,
            },
            ...(preData?.data || []),
          ],
        };
      });

      for (const key in data) {
        const value = data[key as keyof CreateAppGuideType];
        if (value !== undefined && key !== "confirm") {
          form.append(key, value.toString());
        }
      }

      startTransition(() => {
        formAction(form);
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["app-guide", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export const useEditAppGuideMutation = ({
  isOpen,
  onOpenChange,
  appGuide,
}: PropsType) => {
  const initialValue: UpdateAppGuideType = {
    title: appGuide?.title || "",
    ytUrl: appGuide?.ytUrl || "",
  };

  const queryClient = useQueryClient();
  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(updateAppGuideAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm({
    defaultValues: initialValue,
    resolver: zodResolver(UpdateAppGuideSchema),
  });

  useEffect(() => {
    const subscription = formData.watch((value) => {
      setDisable(!value.confirm);
    });
    return () => subscription.unsubscribe();
  }, [formData]);

  useEffect(() => {
    if (appGuide) {
      formData.reset({
        confirm: false,
        title: appGuide.title,
        ytUrl: appGuide.ytUrl,
      });
    }
  }, [appGuide, formData]);

  useEffect(() => {
    if (!isOpen) {
      formData.reset(initialValue);
    }
  }, [isOpen, formData]);

  useEffect(() => {
    if (!isPending && state.message) {
      queryClient.invalidateQueries({ queryKey: ["app-guide", query] });
    }
  }, [state]);

  const onSubmit = async (data: UpdateAppGuideType) => {
    const previousData = queryClient.getQueryData(["app-guide", query]);

    try {
      const form = new FormData();
      queryClient.setQueryData(["app-guide", query], (preData: ResponseAppGuide) => {
        return {
          ...preData,
          data: preData.data.map((ele) =>
            ele.id === appGuide.id
              ? {
                  ...ele,
                  title: data.title,
                  ytUrl: data.ytUrl,
                }
              : ele
          ),
        };
      });

      for (const key in data) {
        const value = data[key as keyof UpdateAppGuideType];
        if (value !== undefined && key !== "confirm") {
          form.append(key, value.toString());
        }
      }

      startTransition(() => {
        formAction({ appGuideId: appGuide.id, formData: form });
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["app-guide", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export const useDeleteAppGuideMutation = ({ appGuide, onOpenChange }: PropsType) => {
  const queryClient = useQueryClient();
  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [state, formAction] = useActionState(deleteAppGuideAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const onSubmit = async () => {
    const previousData = queryClient.getQueryData(["app-guide", query]);

    try {
      queryClient.setQueryData(["app-guide", query], (preData: ResponseAppGuide) => {
        return {
          ...preData,
          data: preData?.data.filter((ele) => ele.id !== appGuide.id),
        };
      });

      startTransition(() => {
        formAction(appGuide.id);
      });
      onOpenChange();
    } catch (error) {
      console.log("Error:", error);
      queryClient.setQueryData(["app-guide", query], previousData);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["app-guide", query] });
    }
  };

  return { onSubmit };
};
