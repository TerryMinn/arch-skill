import {
  deletePaymentSystemAction,
  getPaymentSystemAction,
} from "@/actions/payment-system.action";
import { PaymentSystem } from "@/generated/prisma";
import useToast from "@/hooks/use-toast";
import {
  createPaymentSystemWithImage,
  updatePaymentSystemWithImage,
} from "@/lib/action-with-upload";
import { authClient } from "@/lib/auth/auth-client";
import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import {
  AddNewPaymentSystemSchema,
  AddNewPaymentSystemType,
  ResponsePaymentSystem,
  UpdatePaymentSystemSchema,
  UpdatePaymentSystemType,
} from "@/types/payment-system";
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
import { usePaymentSystemColumn } from "./use-payment-system-column";

type PropsType = {
  paymentSystem: PaymentSystem;
  onOpenChange: () => void;
  isOpen?: boolean;
};

export const usePaymentSystemQuery = () => {
  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    bio: false,
    urls: false,
  });
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const PaymentSysetmColumn = usePaymentSystemColumn();

  const { data: queryData, isLoading } = useQuery({
    queryKey: ["payment-system", query],
    queryFn: async () => {
      const response = await getPaymentSystemAction(query);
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

export const usePaymentSystemMutate = ({
  isOpen,
  onOpenChange,
}: Omit<PropsType, "paymentSystem">) => {
  const { data: session } = authClient.useSession();

  const initalValue: AddNewPaymentSystemType = {
    accountNumber: "",
    name: "",
    qr: "",
    accountName: "",
  };

  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(
    createPaymentSystemWithImage,
    {
      success: false,
      message: "",
    }
  );

  useToast({ state });

  const formData = useForm({
    defaultValues: initalValue,
    resolver: zodResolver(AddNewPaymentSystemSchema),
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
      queryClient.invalidateQueries({ queryKey: ["payment-system", query] });
    }
  }, [state]);

  const onSubmit = async (data: AddNewPaymentSystemType) => {
    const previousData = queryClient.getQueryData(["payment-system", query]);

    try {
      const form = new FormData();
      queryClient.setQueryData(
        ["payment-system", query],
        (preData: ResponsePaymentSystem) => {
          return {
            ...preData,
            data: [
              {
                ...data,
                id: preData.data.length + 1,
                createdAt: new Date(),
                updatedAt: new Date(),
                qr: URL.createObjectURL(data.qr as File),
                createdBy: session?.user,
              },
              ...preData.data,
            ],
          };
        }
      );

      for (const key in data) {
        const value = data[key as keyof AddNewPaymentSystemType];

        if (value !== undefined && key !== "confirm") {
          if (key === "qr" && value instanceof File) {
            form.append(key, value);
          } else if (key !== "qr") {
            form.append(key, value.toString());
          }
        }
      }

      startTransition(() => {
        formAction(form);
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["payment-system", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export const useEditPaymentSystemMutation = ({
  isOpen,
  onOpenChange,
  paymentSystem,
}: PropsType) => {
  const initalValue: AddNewPaymentSystemType = {
    accountNumber: "",
    name: "",
    qr: "",
    accountName: "",
  };

  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(
    updatePaymentSystemWithImage,
    {
      success: false,
      message: "",
    }
  );

  useToast({ state });

  const formData = useForm({
    defaultValues: initalValue,
    resolver: zodResolver(UpdatePaymentSystemSchema),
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
    if (paymentSystem) {
      formData.reset({
        confirm: false,
        accountNumber: paymentSystem.accountNumber,
        accountName: paymentSystem.accountName,
        name: paymentSystem.name,
        qr: paymentSystem.qr,
      });
    }
  }, [paymentSystem, formData]);

  useEffect(() => {
    if (!isOpen) {
      formData.reset(initalValue);
    }
  }, [isOpen, formData]);

  useEffect(() => {
    if (!isPending && state.message) {
      queryClient.invalidateQueries({ queryKey: ["payment-system", query] });
    }
  }, [state]);

  const onSubmit = async (data: UpdatePaymentSystemType) => {
    const previousData = queryClient.getQueryData(["payment-system", query]);

    try {
      const form = new FormData();

      let previewImage: string = "";

      if (data.qr && data.qr instanceof File) {
        previewImage = URL.createObjectURL(data.qr as File);
      }

      queryClient.setQueryData(
        ["payment-system", query],
        (preData: ResponsePaymentSystem) => {
          return {
            ...preData,
            data: preData.data.map((ele) =>
              ele.id == paymentSystem.id
                ? {
                    ...ele,
                    name: data.name,
                    accountNumber: data.accountNumber,
                    accountName: data.accountName,
                    qr: previewImage || ele.qr,
                  }
                : ele
            ),
          };
        }
      );

      for (const key in data) {
        const value = data[key as keyof AddNewPaymentSystemType];

        if (value !== undefined && key !== "confirm") {
          if (key === "qr" && value instanceof File) {
            form.append(key, value);
          } else if (key !== "qr") {
            form.append(key, value.toString());
          }
        }
      }

      startTransition(() => {
        formAction({ paymentSystemId: paymentSystem.id, formData: form });
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["payment-system", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export const useDeletePaymentSystemMutation = ({
  paymentSystem,
  onOpenChange,
}: PropsType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [state, formAction] = useActionState(deletePaymentSystemAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const onSubmit = async () => {
    const previousData = queryClient.getQueryData(["payment-system", query]);

    try {
      queryClient.setQueryData(
        ["payment-system", query],
        (preData: ResponsePaymentSystem) => {
          return {
            ...preData,
            data: preData.data.filter((ele) => ele.id != paymentSystem.id),
          };
        }
      );

      startTransition(() => {
        formAction(paymentSystem.id);
      });
      onOpenChange();
    } catch (error) {
      console.log("Error:", error);
      queryClient.setQueryData(["payment-system", query], previousData);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["payment-system", query] });
    }
  };

  return { onSubmit };
};
