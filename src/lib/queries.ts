import { queryOptions } from "@tanstack/react-query";
import { publicContactSettings, publicData } from "./public.functions";
export const contactSettingsOptions = () =>
  queryOptions({
    queryKey: ["contact-settings"],
    queryFn: () => publicContactSettings({ data: {} }),
    staleTime: 60000,
  });
export const settingsOptions = () =>
  queryOptions({
    queryKey: ["settings"],
    queryFn: () => publicData({ data: {} }),
    staleTime: 60000,
  });
export const trackingOptions = (code: string) =>
  queryOptions({
    queryKey: ["tracking", code],
    queryFn: () => publicData({ data: code ? { code } : {} }),
    staleTime: 0,
    refetchInterval: code ? 15000 : false,
  });
