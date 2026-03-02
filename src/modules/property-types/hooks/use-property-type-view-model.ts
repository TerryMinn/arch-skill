import {
  createPropertyTypeAction,
  deletePropertyTypeAction,
  getPropertyTypesAction,
  updatePropertyTypeAction,
} from "@/actions/property-types.action";
import { PropertyType, TypeOfProperty } from "@/generated/prisma";
import useToast from "@/hooks/use-toast";
import { authClient } from "@/lib/auth/auth-client";
import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import {
  AddNewPropertySchema,
  AddNewPropertyTType,
  ResponsePropertyType,
  UpdatePropertySchema,
  UpdatePropertyTType,
} from "@/types/property-type";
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
import { usePropertyTypeColumn } from "./use-property-type-column";

type PropsType = {
  propertyType: PropertyType;
  onOpenChange: () => void;
  isOpen?: boolean;
};

export const usePropertyTypeQuery = () => {
  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    bio: false,
    urls: false,
  });
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const PropertyColumn = usePropertyTypeColumn();
  const { data: queryData, isLoading } = useQuery({
    queryKey: ["property-type", query],
    queryFn: () => getPropertyTypesAction(query),
  });

    const table = useReactTable({
    data: !!queryData ? queryData.data || [] : [],
    columns: PropertyColumn as unknown as never,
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

export const usePropertyTypeMutate = ({
  isOpen,
  onOpenChange,
}: Omit<PropsType, "propertyType">) => {
  const { data: session } = authClient.useSession();

  const initalValue: AddNewPropertyTType = {
    name: "",
    description: "",
    icon: "",
    type: "" as unknown as TypeOfProperty,
  };

  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(
    createPropertyTypeAction,
    {
      success: false,
      message: "",
    }
  );

  useToast({ state });

  const formData = useForm({
    defaultValues: initalValue,
    resolver: zodResolver(AddNewPropertySchema),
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
      queryClient.invalidateQueries({ queryKey: ["property-type", query] });
    }
  }, [state]);

  const onSubmit = async (data: AddNewPropertyTType) => {
    const previousData = queryClient.getQueryData(["property-type", {}]);

    try {
      const form = new FormData();
      queryClient.setQueryData(
        ["property-type", query],
        (preData: ResponsePropertyType) => {
          return {
            ...preData,
            data: [
              {
                ...data,
                id: preData.data.length + 1,
                createdAt: new Date(),
                updatedAt: new Date(),
                createdBy: session?.user,
                createdById: session?.user?.id,
              },
              ...preData.data,
            ],
          };
        }
      );

      for (const key in data) {
        const value = data[key as keyof AddNewPropertyTType];

        if (value !== undefined && key !== "confirm") {
          form.append(key, value.toString());
        }
      }

      startTransition(() => {
        formAction(form);
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["property-type", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export const useEditPropertyTypeMutation = ({
  isOpen,
  onOpenChange,
  propertyType,
}: PropsType) => {
  const initalValue: UpdatePropertyTType = {
    name: "",
    icon: "",
    description: "",
  };

  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [disable, setDisable] = useState(false);
  const [state, formAction, isPending] = useActionState(
    updatePropertyTypeAction,
    {
      success: false,
      message: "",
    }
  );

  useToast({ state });

  const formData = useForm({
    defaultValues: initalValue,
    resolver: zodResolver(UpdatePropertySchema),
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
    if (propertyType) {
      formData.reset({
        confirm: false,
        name: propertyType.name,
        description: propertyType.description ?? "",
        icon: propertyType.icon ?? "",
      });
    }
  }, [propertyType, formData]);

  useEffect(() => {
    if (!isOpen) {
      formData.reset(initalValue);
    }
  }, [isOpen, formData]);

  useEffect(() => {
    if (!isPending && state.message) {
      queryClient.invalidateQueries({ queryKey: ["property-type", query] });
    }
  }, [state]);

  const onSubmit = async (data: UpdatePropertyTType) => {
    const previousData = queryClient.getQueryData(["property-type", {}]);

    try {
      const form = new FormData();

      queryClient.setQueryData(
        ["property-type", query],
        (preData: ResponsePropertyType) => {
          return {
            ...preData,
            data: preData.data.map((ele) =>
              ele.id == propertyType.id
                ? {
                    ...ele,
                    name: data.name,
                    description: data.description,
                    icon: data.icon,
                  }
                : ele
            ),
          };
        }
      );

      for (const key in data) {
        const value = data[key as keyof UpdatePropertyTType];

        if (value !== undefined && key !== "confirm") {
          form.append(key, value.toString());
        }
      }

      startTransition(() => {
        formAction({ propertyTypeId: propertyType.id, formData: form });
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["property-type", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export const useDeletePropertyTypeMutation = ({
  propertyType,
  onOpenChange,
}: PropsType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [state, formAction] = useActionState(deletePropertyTypeAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const onSubmit = async () => {
    const previousData = queryClient.getQueryData(["property-type", {}]);

    try {
      queryClient.setQueryData(
        ["property-type", query],
        (preData: ResponsePropertyType) => {
          return {
            ...preData,
            data: preData.data.filter((ele) => ele.id != propertyType.id),
          };
        }
      );

      startTransition(() => {
        formAction(propertyType.id);
      });
      onOpenChange();
    } catch (error) {
      console.log("Error:", error);
      queryClient.setQueryData(["property-type", query], previousData);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["property-type", query] });
    }
  };

  return { onSubmit };
};
