import {
  approveAgentAction,
  deleteAgentAction,
  getAgentsAction,
  rejectAgentAction,
} from "@/actions/agent.actions";
import { Agent } from "@/generated/prisma";
import useToast from "@/hooks/use-toast";
import { updateAgentWithImage } from "@/lib/action-with-upload";
import { findSpecificProviderUrl, getQueryParam } from "@/lib/utils";
import { PaginationQuery, UrlsType } from "@/types";
import {
  AgentWithSpecialization,
  CreateAgentSchema,
  CreateAgentType,
  ResponseAgent,
} from "@/types/agent";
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
import { useAgentColumn } from "./use-agent-column";

type PropsType = {
  agent: Agent;
  onOpenChange: () => void;
  isOpen?: boolean;
};

export const useAgentQuery = () => {
  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({
    bio: false,
    urls: false,
  });
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  const AgentColumn = useAgentColumn();

  const { data: queryData, isLoading } = useQuery({
    queryKey: ["agent", query],
    queryFn: async () => {
      const response = await getAgentsAction(query);
      return response;
    },
  });

  const table = useReactTable({
    data: queryData?.data || [],
    columns: AgentColumn,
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

export const useDeleteAgentMutation = ({ agent, onOpenChange }: PropsType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [state, formAction] = useActionState(deleteAgentAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const onSubmit = async () => {
    const previousData = queryClient.getQueryData(["agent", query]);

    try {
      queryClient.setQueryData(["agent", query], (preData: ResponseAgent) => {
        return {
          ...preData,
          data: preData.data.filter((ele) => ele.id != agent.id),
        };
      });

      startTransition(() => {
        formAction(agent.id);
      });
      onOpenChange();
    } catch (error) {
      console.log("Error:", error);
      queryClient.setQueryData(["agent", query], previousData);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["agent", query] });
    }
  };

  return { onSubmit };
};

export const useEditAgentMutation = ({ onOpenChange, agent }: PropsType) => {
  const initalValue: CreateAgentType = {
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
  const [state, formAction, isPending] = useActionState(updateAgentWithImage, {
    success: false,
    message: "",
  });

  useToast({ state });

  const formData = useForm({
    defaultValues: initalValue,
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
    if (agent) {
      formData.reset({
        confirm: false,
        name: agent.name || "",
        agentPhoneNumber: agent.agentPhoneNumber || "",
        license: agent.license || "",
        idNumber: agent.idNumber || "",
        companyName: agent.companyName ?? "",
        experienceYears:
          agent.experienceYears !== undefined && agent.experienceYears !== null
            ? String(agent.experienceYears)
            : "",
        facebookUrl:
          findSpecificProviderUrl("facebook", agent.urls as UrlsType)?.url ??
          "",
        bio: agent.bio ?? "",
        agentProfileUrl: (agent.agentProfileUrl as string) || undefined,
        companyLogo: (agent.companyLogo as string) || undefined,
        specializedRegionId: (agent as AgentWithSpecialization)?.AgentRegions[0]
          .regionId,
        specializedPropertyTypeId: (agent as AgentWithSpecialization)
          ?.AgentPropertyTypes[0].propertyTypeId,
      });
    }
  }, [agent, formData]);

  useEffect(() => {
    if (!isPending && state.message) {
      queryClient.invalidateQueries({ queryKey: ["agent", query] });
    }
  }, [state]);

  const onSubmit = async (data: CreateAgentType) => {
    const previousData = queryClient.getQueryData(["agent", query]);

    try {
      const form = new FormData();

      let previewImage: string = "";
      let previewCompanyLogo: string = "";

      if (data.agentProfileUrl && data.agentProfileUrl instanceof File) {
        previewImage = URL.createObjectURL(data.agentProfileUrl as File);
      }

      if (data.companyLogo && data.companyLogo instanceof File) {
        previewCompanyLogo = URL.createObjectURL(data.companyLogo as File);
      }

      queryClient.setQueryData(["agent", query], (preData: ResponseAgent) => {
        return {
          ...preData,
          data: preData.data.map((ele) =>
            ele.id == agent.id
              ? {
                  ...ele,
                  ...data,
                  agentProfileUrl: previewImage || ele.agentProfileUrl,
                  companyLogo: previewCompanyLogo || ele.companyLogo,
                  urls: [
                    {
                      provider: "facebook",
                      url: data.facebookUrl,
                    },
                  ],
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

      startTransition(() => {
        formAction({ agentId: agent.id, formData: form });
      });
      onOpenChange();
    } catch (error) {
      queryClient.setQueryData(["agent", query], previousData);
      console.log(error);
    }
  };

  return { formData, onSubmit, disable, isPending };
};

export const useApproveAgentMutate = ({ agent, onOpenChange }: PropsType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [state, formAction] = useActionState(approveAgentAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const onSubmit = async () => {
    const previousData = queryClient.getQueryData(["agent", query]);

    try {
      queryClient.setQueryData(["agent", query], (preData: ResponseAgent) => {
        return {
          ...preData,
          data: preData.data.map((ele) => {
            return ele.id == agent.id
              ? { ...ele, approvalStatus: "APPROVED" }
              : ele;
          }),
        };
      });

      startTransition(() => {
        formAction(agent.id);
      });
      onOpenChange();
    } catch (error) {
      console.log("Error:", error);
      queryClient.setQueryData(["agent", query], previousData);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["agent", query] });
    }
  };

  return { onSubmit };
};

export const useRejectAgentMutate = ({ agent, onOpenChange }: PropsType) => {
  const queryClient = useQueryClient();

  const queryParams = useSearchParams();
  const query = getQueryParam(queryParams) as PaginationQuery;

  const [state, formAction] = useActionState(rejectAgentAction, {
    success: false,
    message: "",
  });

  useToast({ state });

  const onSubmit = async () => {
    const previousData = queryClient.getQueryData(["agent", query]);

    try {
      queryClient.setQueryData(["agent", query], (preData: ResponseAgent) => {
        return {
          ...preData,
          data: preData.data.map((ele) => {
            return ele.id == agent.id
              ? { ...ele, approvalStatus: "REJECTED" }
              : ele;
          }),
        };
      });

      startTransition(() => {
        formAction(agent.id);
      });
      onOpenChange();
    } catch (error) {
      console.log("Error:", error);
      queryClient.setQueryData(["agent", query], previousData);
    } finally {
      queryClient.invalidateQueries({ queryKey: ["agent", query] });
    }
  };

  return { onSubmit };
};
