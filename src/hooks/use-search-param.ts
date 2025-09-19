"use client";

import { getQueryParam } from "@/lib/utils";
import { PaginationQuery } from "@/types";
import { useSearchParams } from "next/navigation";

const useSearchParam = () => {
  let query: PaginationQuery = {};
  try {
    const queryParams = useSearchParams();
    query = getQueryParam(queryParams) as PaginationQuery;
  } catch (error) {
    console.log(error, "Fail from useSearchParam");
    query = {};
  }
  return { query };
};

export default useSearchParam;
