import { queryOptions } from "@tanstack/react-query";
import { readAdmin } from "./admin.functions";
export type AdminTab =
  | "dashboard"
  | "shipments"
  | "codes"
  | "customers"
  | "quotes"
  | "messages"
  | "users"
  | "settings"
  | "profile"
  | "notifications";
export const adminOptions = (
  tab: AdminTab,
  q = "",
  page = 1,
  status = "",
  sort: "newest" | "oldest" = "newest",
  customer?: string,
) =>
  queryOptions({
    queryKey: ["admin", tab, q, page, status, sort, customer],
    queryFn: () =>
      readAdmin({ data: { tab, q, page, status, sort, ...(customer ? { customer } : {}) } }),
  });
