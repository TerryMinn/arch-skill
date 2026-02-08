import { deleteAdAction, getAdsAction } from "@/actions/ad.actions";
import { Ad } from "@/generated/prisma";
import useToast from "@/hooks/use-toast";
import { createAdWithImage, updateAdWithImage } from "@/lib/action-with-upload";
import { authClient } from "@/lib/auth/auth-client";
import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import {
  AdPosition,
  CreateAdSchema,
  CreateAdType,
  ResponseAd,
  UpdateAdSchema,
  UpdateAdType,
} from "@/types/ad-type";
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
import { useAdColumn } from "./use-ad-column";

type PropsType = {
  ad: Ad;
  onOpenChange: () => void;
  isOpen?: boolean;
};

export const useAdQuery = () => {
  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    bio: false,
    urls: false,
  });
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const PaymentSysetmColumn = useAdColumn();

  const { data: queryData, isLoading } = useQuery({
    queryKey: ["ad", query],
    queryFn: async () => {
      const response = await getAdsAction(query);
      return response;
    },
  });

  const table = useReactTable({
    data: queryData?.data || [],
    columns: PaymentSysetmColumn,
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

export const useAdMutate = ({
  isOpen,
  onOpenChange,
}: Omit<PropsType, "ad">) => {
  const { data: session } = authClient.useSession();

  const initalValue: CreateAdType = {
    imageUrl: "",
    linkUrl: "",
    timeframe: "",
  } as unknown as CreateAdType;

  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(createAdWithImage, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm({
    defaultValues: initalValue,
    resolver: zodResolver(CreateAdSchema),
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
      queryClient.invalidateQueries({ queryKey: ["ad", query] });
    }
  }, [state]);

  const onSubmit = async (data: CreateAdType) => {
    const previousData = queryClient.getQueryData(["ad", query]);

    try {
      const form = new FormData();
      const previewUrl =
        data.imageUrl instanceof File
          ? URL.createObjectURL(data.imageUrl)
          : String(data.imageUrl || "");
      queryClient.setQueryData(["ad", query], (preData: ResponseAd) => {
        return {
          ...preData,
          data: [
            {
              ...data,
              id: preData?.data.length + 1 || 1,
              createdAt: new Date(),
              updatedAt: new Date(),
              imageUrl: previewUrl,
              timeframe: data.timeframe,
              linkUrl: data.linkUrl,
              createdBy: session?.user,
            },
            ...(preData?.data || []),
          ],
        };
      });

      for (const key in data) {
        const value = data[key as keyof CreateAdType];

        if (value !== undefined && key !== "confirm") {
          if (key === "imageUrl" && value instanceof File) {
            form.append(key, value);
          } else if (key !== "imageUrl") {
            form.append(key, value.toString());
          }
        }
      }

      startTransition(() => {
        formAction(form);
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["ad", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export const useEditAdMutation = ({ isOpen, onOpenChange, ad }: PropsType) => {
  const initalValue: UpdateAdType = {
    imageUrl: ad?.imageUrl,
    linkUrl: ad?.linkUrl,
    position: ad?.position as AdPosition,
    timeframe: ad?.timeframe ? new Date(ad.timeframe).toISOString() : "",
  };

  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(updateAdWithImage, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm({
    defaultValues: initalValue,
    resolver: zodResolver(UpdateAdSchema),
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
    if (!!ad) {
      formData.reset({
        confirm: false,
        imageUrl: ad?.imageUrl,
        linkUrl: ad?.linkUrl,
        position: ad?.position as AdPosition,
        timeframe: ad?.timeframe ? new Date(ad.timeframe).toISOString() : "",
      });
    }
  }, [ad, formData]);

  useEffect(() => {
    if (!isOpen) {
      formData.reset(initalValue);
    }
  }, [isOpen, formData]);

  useEffect(() => {
    if (!isPending && state.message) {
      queryClient.invalidateQueries({ queryKey: ["ad", query] });
    }
  }, [state]);

  const onSubmit = async (data: UpdateAdType) => {
    const previousData = queryClient.getQueryData(["ad", query]);

    try {
      const form = new FormData();

      let previewMedia = "";

      if (data.imageUrl && data.imageUrl instanceof File) {
        previewMedia = URL.createObjectURL(data.imageUrl as File);
      } else if (typeof data.imageUrl === "string") {
        previewMedia = data.imageUrl;
      }

      queryClient.setQueryData(["ad", query], (preData: ResponseAd) => {
        return {
          ...preData,
          data: preData.data.map((ele) =>
            ele.id == ad.id
              ? {
                  ...ele,
                  linkUrl: data.linkUrl,
                  position: data.position,
                  timeframe: data.timeframe,
                  imageUrl: previewMedia || ele.imageUrl,
                }
              : ele,
          ),
        };
      });

      for (const key in data) {
        const value = data[key as keyof UpdateAdType];

        if (value !== undefined && key !== "confirm") {
          if (key === "imageUrl" && value instanceof File) {
            form.append(key, value);
          } else if (key !== "imageUrl") {
            form.append(key, value.toString());
          }
        }
      }

      startTransition(() => {
        formAction({ adId: ad.id, formData: form });
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["ad", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export const useDeleteAdMutation = ({ ad, onOpenChange }: PropsType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [state, formAction] = useActionState(deleteAdAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const onSubmit = async () => {
    const previousData = queryClient.getQueryData(["ad", query]);

    try {
      console.log({ previousData });
      queryClient.setQueryData(["ad", query], (preData: ResponseAd) => {
        return {
          ...preData,
          data: preData?.data.filter((ele) => ele.id != ad.id),
        };
      });

      startTransition(() => {
        formAction(ad.id);
      });
      onOpenChange();
    } catch (error) {
      console.log("Error:", error);
      queryClient.setQueryData(["ad", query], previousData);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["ad", query] });
    }
  };

  return { onSubmit };
};
