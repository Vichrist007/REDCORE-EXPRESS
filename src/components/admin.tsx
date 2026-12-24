import { getRouteApi, Link, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  LayoutDashboard,
  Package,
  Barcode,
  Users,
  FileText,
  Mail,
  Settings,
  User,
  LogOut,
  Bell,
  Plus,
  Pencil,
  Trash,
  Copy,
  ArrowRight,
  ArrowUpRight,
  Search,
  ArrowUpDown,
  CircleCheck,
  Clock3,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  MessageSquareText,
  TriangleAlert,
  Truck,
} from "lucide-react";
import { adminOptions, type AdminTab } from "@/lib/admin-queries";
import { writeAdmin } from "@/lib/admin.functions";
import { supabase } from "@/integrations/supabase/client";
import { t, localeOf, type Locale, type Key } from "@/lib/i18n";
import { Brand } from "./brand";
import { LanguagePicker } from "./site-shell";
import { Choice, Field } from "./public-pages";
import { categories, shipmentStatuses } from "@/lib/platform";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
const route = getRouteApi("/_authenticated/admin/dashboard");
const tabs = [
  ["dashboard", LayoutDashboard],
  ["shipments", Package],
  ["codes", Barcode],
  ["customers", Users],
  ["quotes", FileText],
  ["messages", Mail],
  ["users", Users],
  ["settings", Settings],
  ["profile", User],
  ["notifications", Bell],
] as const;
const statIcons = {
  total: Package,
  pending: Clock3,
  transit: Truck,
  delivered: CircleCheck,
  delayed: TriangleAlert,
  quotes: FileText,
} as const;
type Row = Record<string, unknown>;
function str(row: Row, key: string) {
  return String(row[key] ?? "");
}
export function AdminPage() {
  const search = route.useSearch();
  const navigate = route.useNavigate();
  const appNavigate = useNavigate();
  const q = search.q ?? "";
  const page = Math.max(1, Math.floor(search.page ?? 1));
  const tab = tabs.some(([k]) => k === search.tab) ? (search.tab as AdminTab) : "dashboard";
  const status = search.status ?? "";
  const sort = search.sort === "oldest" ? "oldest" : "newest";
  const { data } = useSuspenseQuery(adminOptions(tab, q, page, status, sort, search.customer));
  const rows = data.rows as unknown as Row[];
  const stats = data.stats as unknown as {
    total: number;
    pending: number;
    transit: number;
    delivered: number;
    delayed: number;
    quotes: number;
    activity: { month: string; count: number }[];
  } | null;
  const [locale, setLocale] = useState<Locale>("fr");
  const [editing, setEditing] = useState<Row | null>(null);
  const [event, setEvent] = useState<Row | null>(null);
  const [detailTarget, setDetailTarget] = useState<Row | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Row | null>(null);
  const [codeDialogOpen, setCodeDialogOpen] = useState(false);
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [searchText, setSearchText] = useState(q);
  const [notice, setNotice] = useState("");
  const [noticeIsError, setNoticeIsError] = useState(false);
  const qc = useQueryClient();
  const write = useServerFn(writeAdmin);
  const mutation = useMutation({
    mutationFn: write,
    onSuccess: (r, vars) => {
      if (!r.ok) {
        setNotice(t(locale, "error"));
        setNoticeIsError(true);
        return;
      }
      setNoticeIsError(false);
      const action = (vars?.data as { action?: string } | undefined)?.action;
      qc.invalidateQueries({ queryKey: ["admin"] });
      qc.invalidateQueries({ queryKey: ["settings"] });
      qc.invalidateQueries({ queryKey: ["tracking"] });
      if (action === "generateCode") {
        if (editing) {
          setEditing((prev) => (prev ? { ...prev, tracking_code: r.data } : prev));
          return;
        }
        setNotice(String(r.data ?? ""));
        return;
      }
      setNotice(typeof r.data === "string" ? r.data : t(locale, "save"));
      setEditing(null);
      setEvent(null);
      setDetailTarget(null);
      setCodeDialogOpen(false);
      setInviteDialogOpen(false);
    },
  });
  useEffect(() => setSearchText(q), [q]);
  useEffect(() => {
    const query = searchText.trim();
    if (query === q) return;
    const timeout = window.setTimeout(() => {
      navigate({ search: (prev) => ({ ...prev, q: query, page: 1 }) });
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [navigate, q, searchText]);
  useEffect(() => {
    supabase
      .from("profiles")
      .select("language")
      .eq("id", data.userId)
      .single()
      .then(({ data: p }) => {
        if (p) setLocale(localeOf(p.language));
      });
  }, [data.userId]);
  useEffect(() => {
    document.title = t(locale, "adminPageTitle");
  }, [locale]);
  useEffect(() => {
    setEditing(null);
    setEvent(null);
    setDeleteTarget(null);
    setCodeDialogOpen(false);
    setInviteDialogOpen(false);
    setNotice("");
    setNoticeIsError(false);
  }, [tab]);
  const act = (value: unknown) => mutation.mutate({ data: value as never });
  const onForm = (form: HTMLFormElement, action: string) => {
    const values = Object.fromEntries(new FormData(form));
    if (action === "saveShipment")
      act({
        action,
        value: {
          ...values,
          ...(editing?.["id"] ? { id: editing["id"] } : {}),
          weight: Number(values["weight"] ?? 0),
        },
      });
    else if (action === "saveSettings")
      act({
        action,
        ...values,
        coverage: String(values["coverage"] ?? "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
    else if (action === "saveCustomer")
      act({ action, ...values, ...(editing?.["id"] ? { id: editing["id"] } : {}) });
    else act({ action, ...values });
  };
  const statusOptions =
    tab === "shipments"
      ? shipmentStatuses
      : tab === "quotes"
        ? (["new", "processing", "sent", "accepted", "declined"] as const)
        : tab === "messages"
          ? (["new", "read"] as const)
          : [];
  const updateStatus = (row: Row, value: string) =>
    act({
      action: tab === "quotes" ? "quoteStatus" : "messageStatus",
      id: row["id"],
      status: value,
    });
  const columns: AdminTableColumn[] =
    tab === "codes"
      ? [
          {
            id: "code",
            label: t(locale, "code"),
            render: (row) => <strong className="admin-mono">{str(row, "code")}</strong>,
          },
          {
            id: "shipment",
            label: t(locale, "shipments"),
            render: (row) =>
              str(row, "shipment_id") ? (
                <Link
                  className="admin-table-link"
                  to="/admin/dashboard"
                  search={{ tab: "shipments", q: str(row, "code") }}
                >
                  {str(row, "shipment_id").slice(0, 8)}
                  <ArrowUpRight size={14} />
                </Link>
              ) : (
                "—"
              ),
          },
          {
            id: "created",
            label: t(locale, "date"),
            render: (row) => formatDate(row, locale),
          },
          {
            id: "actions",
            label: t(locale, "actions"),
            render: (row) => (
              <div className="table-actions">
                <button
                  type="button"
                  className="admin-icon-button"
                  aria-label={t(locale, "copy")}
                  title={t(locale, "copy")}
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(str(row, "code"));
                      setNotice(t(locale, "copy"));
                      setNoticeIsError(false);
                    } catch {
                      setNotice(t(locale, "error"));
                      setNoticeIsError(true);
                    }
                  }}
                >
                  <Copy size={16} />
                </button>
                <button
                  type="button"
                  className="admin-row-button"
                  disabled={mutation.isPending}
                  onClick={() =>
                    act({ action: "toggleCode", id: row["id"], active: !row["active"] })
                  }
                >
                  {t(locale, row["active"] ? "deactivate" : "activate")}
                </button>
              </div>
            ),
          },
        ]
      : tab === "customers"
        ? [
            {
              id: "customer",
              label: t(locale, "name"),
              render: (row) => (
                <div className="admin-table-primary">
                  <strong>{str(row, "full_name")}</strong>
                  <a href={`mailto:${str(row, "email")}`}>{str(row, "email")}</a>
                </div>
              ),
            },
            { id: "phone", label: t(locale, "phone"), render: (row) => str(row, "phone") || "—" },
            {
              id: "location",
              label: t(locale, "city"),
              render: (row) => [str(row, "city"), str(row, "country")].filter(Boolean).join(", "),
            },
            {
              id: "created",
              label: t(locale, "date"),
              render: (row) => formatDate(row, locale),
            },
            {
              id: "actions",
              label: t(locale, "actions"),
              render: (row) => (
                <div className="table-actions">
                  <button
                    type="button"
                    className="admin-icon-button"
                    aria-label={t(locale, "edit")}
                    title={t(locale, "edit")}
                    onClick={() => setEditing(row)}
                  >
                    <Pencil size={16} />
                  </button>
                  <Link
                    className="admin-icon-button"
                    aria-label={t(locale, "customerHistory")}
                    title={t(locale, "customerHistory")}
                    to="/admin/dashboard"
                    search={{ tab: "shipments", customer: str(row, "id") }}
                  >
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              ),
            },
          ]
        : tab === "quotes"
          ? [
              {
                id: "customer",
                label: t(locale, "name"),
                render: (row) => (
                  <div className="admin-table-primary">
                    <strong>{str(row, "full_name")}</strong>
                    <a href={`mailto:${str(row, "email")}`}>{str(row, "email")}</a>
                  </div>
                ),
              },
              {
                id: "route",
                label: t(locale, "origin"),
                render: (row) => (
                  <span className="admin-route-cell">
                    {str(row, "origin_city")}, {str(row, "origin_country")}
                    <ArrowRight size={14} aria-hidden="true" />
                    {str(row, "destination_city")}, {str(row, "destination_country")}
                  </span>
                ),
              },
              {
                id: "cargo",
                label: t(locale, "category"),
                render: (row) => (
                  <span>
                    {t(locale, str(row, "category") as Key)} ·{" "}
                    {t(locale, str(row, "method") as Key)}
                  </span>
                ),
              },
              {
                id: "status",
                label: t(locale, "status"),
                render: (row) => (
                  <Select
                    value={str(row, "status")}
                    onValueChange={(value) => updateStatus(row, value)}
                    disabled={mutation.isPending}
                  >
                    <SelectTrigger aria-label={t(locale, "status")} className="admin-status-select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statusOptions.map((value) => (
                        <SelectItem key={value} value={value}>
                          {t(locale, value as Key)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ),
              },
              {
                id: "created",
                label: t(locale, "date"),
                render: (row) => formatDate(row, locale),
              },
            ]
          : tab === "messages"
            ? [
                {
                  id: "contact",
                  label: t(locale, "name"),
                  render: (row) => (
                    <div className="admin-table-primary">
                      <strong>{str(row, "full_name")}</strong>
                      <a href={`mailto:${str(row, "email")}`}>{str(row, "email")}</a>
                    </div>
                  ),
                },
                {
                  id: "subject",
                  label: t(locale, "subject"),
                  render: (row) => (
                    <div className="admin-table-primary admin-table-message">
                      <strong>{str(row, "subject")}</strong>
                      <span>{str(row, "message")}</span>
                    </div>
                  ),
                },
                {
                  id: "status",
                  label: t(locale, "status"),
                  render: (row) => (
                    <Select
                      value={str(row, "status")}
                      onValueChange={(value) => updateStatus(row, value)}
                      disabled={mutation.isPending}
                    >
                      <SelectTrigger
                        aria-label={t(locale, "status")}
                        className="admin-status-select"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map((value) => (
                          <SelectItem key={value} value={value}>
                            {t(locale, value as Key)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ),
                },
                {
                  id: "created",
                  label: t(locale, "date"),
                  render: (row) => formatDate(row, locale),
                },
              ]
            : tab === "users"
              ? [
                  {
                    id: "user",
                    label: t(locale, "name"),
                    render: (row) => (
                      <div className="admin-table-primary">
                        <strong>{str(row, "display_name") || str(row, "id")}</strong>
                        <span className="admin-mono">{str(row, "id")}</span>
                      </div>
                    ),
                  },
                  {
                    id: "language",
                    label: t(locale, "languageLabel"),
                    render: (row) => localeOf(str(row, "language")).toUpperCase(),
                  },
                  {
                    id: "created",
                    label: t(locale, "date"),
                    render: (row) => formatDate(row, locale),
                  },
                ]
              : tab === "notifications"
                ? [
                    {
                      id: "shipment",
                      label: t(locale, "shipments"),
                      render: (row) => (
                        <span className="admin-mono">
                          {str(row, "shipment_id").slice(0, 8) || "—"}
                        </span>
                      ),
                    },
                    {
                      id: "type",
                      label: t(locale, "notifications"),
                      render: (row) => {
                        const type = str(row, "type");
                        const label = type === "status_changed" ? "statusChanged" : type;
                        return t(locale, label as Key);
                      },
                    },
                    {
                      id: "status",
                      label: t(locale, "status"),
                      render: (row) => {
                        const value = str(row, "status");
                        return t(
                          locale,
                          (value === "not_configured" ? "notConfigured" : value) as Key,
                        );
                      },
                    },
                    {
                      id: "created",
                      label: t(locale, "date"),
                      render: (row) => formatDate(row, locale, true),
                    },
                  ]
                : [];
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Brand />
        <nav aria-label={t(locale, "admin")}>
          {tabs.map(([key, Icon]) => (
            <Link
              key={key}
              to="/admin/dashboard"
              search={{ tab: key }}
              className={tab === key ? "active" : ""}
            >
              <Icon size={17} />
              {t(locale, key)}
            </Link>
          ))}
          <button
            onClick={async () => {
              await qc.cancelQueries();
              qc.clear();
              await supabase.auth.signOut();
              appNavigate({ to: "/auth", replace: true });
            }}
          >
            <LogOut size={17} />
            {t(locale, "logout")}
          </button>
        </nav>
      </aside>
      <main className="admin-main">
        <div className="admin-top">
          <h1>{t(locale, tab)}</h1>
          <LanguagePicker
            locale={locale}
            onChange={(l) => {
              setLocale(l);
              supabase.from("profiles").update({ language: l }).eq("id", data.userId);
            }}
          />
        </div>
        {notice && (
          <p
            role={noticeIsError ? "alert" : "status"}
            className={noticeIsError ? "error-message" : "success-message"}
          >
            {notice}
          </p>
        )}
        {mutation.isError && (
          <p role="alert" className="error-message">
            {t(locale, "error")}
          </p>
        )}
        {tab === "dashboard" && stats ? (
          <>
            <section className="admin-welcome">
              <div>
                <span className="admin-welcome-kicker">{t(locale, "admin")}</span>
                <h2>{t(locale, "dashboard")}</h2>
                <p>{t(locale, "dashboardIntro")}</p>
              </div>
              <button
                type="button"
                className="button admin-welcome-action"
                onClick={() => setEditing({})}
              >
                <Plus size={17} />
                {t(locale, "create")}
              </button>
            </section>
            <div className="stats-grid">
              {(["total", "pending", "transit", "delivered", "delayed", "quotes"] as const).map(
                (k) => {
                  const Icon = statIcons[k];
                  return (
                    <div className="stat-card" key={k}>
                      <div className="admin-stat-heading">
                        <span>{t(locale, k)}</span>
                        <i className={`admin-stat-icon admin-stat-${k}`}>
                          <Icon size={19} aria-hidden="true" />
                        </i>
                      </div>
                      <strong>{stats[k]}</strong>
                    </div>
                  );
                },
              )}
            </div>
            <section className="admin-overview-grid">
              <div className="admin-card admin-activity-card">
                <div className="admin-section-heading">
                  <div>
                    <span>{t(locale, "recent")}</span>
                    <h2>{t(locale, "activity")}</h2>
                  </div>
                  <Link to="/admin/dashboard" search={{ tab: "shipments" }}>
                    {t(locale, "shipments")}
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
                {stats.activity.length ? (
                  <div className="activity-chart">
                    {stats.activity.map((a) => (
                      <div key={a.month}>
                        <i
                          style={{
                            height: Math.max(
                              5,
                              (a.count / Math.max(...stats.activity.map((x) => x.count))) * 110,
                            ),
                          }}
                        />
                        <small>
                          {new Date(a.month).toLocaleDateString(locale, { month: "short" })} ·{" "}
                          {a.count}
                        </small>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">{t(locale, "empty")}</div>
                )}
              </div>
              <aside className="admin-card admin-quick-actions">
                <span>{t(locale, "actions")}</span>
                <h2>{t(locale, "quickAccess")}</h2>
                <Link to="/admin/dashboard" search={{ tab: "quotes" }}>
                  <FileText size={17} />
                  {t(locale, "quotes")}
                  <ArrowUpRight size={15} />
                </Link>
                <Link to="/admin/dashboard" search={{ tab: "messages" }}>
                  <MessageSquareText size={17} />
                  {t(locale, "messages")}
                  <ArrowUpRight size={15} />
                </Link>
              </aside>
            </section>
            <section className="admin-card admin-recent-card">
              <div className="admin-section-heading">
                <div>
                  <span>{t(locale, "shipments")}</span>
                  <h2>{t(locale, "recent")}</h2>
                </div>
                <Link to="/admin/dashboard" search={{ tab: "shipments" }}>
                  {t(locale, "shipments")}
                  <ArrowUpRight size={16} />
                </Link>
              </div>
              <ShipmentTable
                rows={rows}
                locale={locale}
                onEdit={setEditing}
                onEvent={setEvent}
                onDelete={setDeleteTarget}
                onDetails={setDetailTarget}
              />
            </section>
          </>
        ) : null}
        {[
          "shipments",
          "codes",
          "customers",
          "quotes",
          "messages",
          "users",
          "notifications",
        ].includes(tab) && (
          <section className="admin-card admin-data-card">
            <div className="admin-toolbar admin-data-toolbar">
              <label className="admin-search">
                <Search size={18} aria-hidden="true" />
                <input
                  type="search"
                  aria-label={t(locale, "search")}
                  placeholder={t(locale, "search")}
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
              </label>
              {statusOptions.length > 0 && (
                <Select
                  value={status || "all"}
                  onValueChange={(value) =>
                    navigate({
                      search: (prev) => ({
                        ...prev,
                        status: value === "all" ? "" : value,
                        page: 1,
                      }),
                    })
                  }
                >
                  <SelectTrigger aria-label={t(locale, "status")} className="admin-filter-select">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["all", ...statusOptions].map((value) => (
                      <SelectItem key={value} value={value}>
                        {t(locale, value as Key)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              <button
                type="button"
                className="admin-tool-button"
                aria-label={t(locale, "date")}
                onClick={() =>
                  navigate({
                    search: (prev) => ({ ...prev, sort: sort === "newest" ? "oldest" : "newest" }),
                  })
                }
              >
                <ArrowUpDown size={16} />
                {t(locale, "date")}
                {sort === "newest" ? (
                  <ChevronDown size={14} aria-hidden="true" />
                ) : (
                  <ChevronUp size={14} aria-hidden="true" />
                )}
              </button>
              {tab === "shipments" && (
                <button type="button" className="button primary" onClick={() => setEditing({})}>
                  <Plus size={17} />
                  {t(locale, "create")}
                </button>
              )}
              {tab === "codes" && (
                <>
                  <button
                    type="button"
                    className="button secondary"
                    onClick={() => setCodeDialogOpen(true)}
                  >
                    <Plus size={17} />
                    {t(locale, "save")}
                  </button>
                  <button
                    type="button"
                    className="button primary"
                    disabled={mutation.isPending}
                    onClick={() => act({ action: "generateCode" })}
                  >
                    {t(locale, "generate")}
                  </button>
                </>
              )}
              {tab === "customers" && (
                <button type="button" className="button primary" onClick={() => setEditing({})}>
                  <Plus size={17} />
                  {t(locale, "create")}
                </button>
              )}
              {tab === "users" && (
                <button
                  type="button"
                  className="button primary"
                  onClick={() => setInviteDialogOpen(true)}
                >
                  <Plus size={17} />
                  {t(locale, "send")}
                </button>
              )}
            </div>
            {tab === "users" && <p className="admin-note">{t(locale, "teamNote")}</p>}
            {tab === "notifications" && (
              <p className="admin-note">{t(locale, "notificationNote")}</p>
            )}
            {tab === "shipments" ? (
              <ShipmentTable
                rows={rows}
                locale={locale}
                onEdit={setEditing}
                onEvent={setEvent}
                onDelete={setDeleteTarget}
                onDetails={setDetailTarget}
              />
            ) : (
              <AdminDataTable rows={rows} columns={columns} locale={locale} />
            )}
            <div className="admin-table-footer">
              <span>
                {data.count} {t(locale, "results")}
              </span>
              <div className="pagination">
                <button
                  type="button"
                  aria-label={t(locale, "previousPage")}
                  disabled={page === 1}
                  onClick={() => navigate({ search: (prev) => ({ ...prev, page: page - 1 }) })}
                >
                  <ChevronLeft size={18} />
                </button>
                <span>
                  {page} / {Math.max(1, Math.ceil(data.count / 20))}
                </span>
                <button
                  type="button"
                  aria-label={t(locale, "nextPage")}
                  disabled={page * 20 >= data.count}
                  onClick={() => navigate({ search: (prev) => ({ ...prev, page: page + 1 }) })}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </section>
        )}
        {tab === "settings" && (
          <form
            className="admin-card"
            onSubmit={(e) => {
              e.preventDefault();
              onForm(e.currentTarget, "saveSettings");
            }}
          >
            <div className="form-grid">
              {(
                [
                  ["email", "email"],
                  ["phone", "phone"],
                  ["address", "address"],
                  ["hours", "hours"],
                  ["coverageSettings", "coverage"],
                  ["privacy", "privacy"],
                  ["terms", "terms"],
                  ["cookies", "cookies"],
                ] as const
              ).map(([key, name]) => (
                <Field
                  key={name}
                  locale={locale}
                  label={key}
                  name={name}
                  defaultValue={
                    name === "coverage"
                      ? ((rows[0]?.[name] as string[]) ?? []).join(", ")
                      : str(rows[0] ?? {}, name)
                  }
                  type={["privacy", "terms", "cookies"].includes(name) ? "textarea" : "text"}
                  full={["privacy", "terms", "cookies", "coverage"].includes(name)}
                />
              ))}
            </div>
            <button
              className="button primary"
              style={{ marginTop: 25 }}
              disabled={mutation.isPending}
            >
              {t(locale, "save")}
            </button>
          </form>
        )}
        {tab === "profile" && (
          <form
            className="admin-card"
            onSubmit={(e) => {
              e.preventDefault();
              const v = Object.fromEntries(new FormData(e.currentTarget));
              act({ action: "saveProfile", ...v, language: locale, avatar_url: "" });
            }}
          >
            <Field
              locale={locale}
              label="displayName"
              name="display_name"
              defaultValue={str(rows[0] ?? {}, "display_name")}
            />
            <button
              className="button primary"
              style={{ marginTop: 25 }}
              disabled={mutation.isPending}
            >
              {t(locale, "save")}
            </button>
          </form>
        )}
        <Dialog
          open={editing !== null}
          onOpenChange={(open) => {
            if (!open) setEditing(null);
          }}
        >
          <DialogContent
            className={
              tab !== "customers"
                ? "admin-dialog-content admin-shipment-dialog"
                : "admin-dialog-content"
            }
            closeLabel={t(locale, "cancel")}
          >
            <DialogHeader>
              <DialogTitle>
                {`${t(locale, editing?.["id"] ? "edit" : "create")} · ${t(locale, tab === "customers" ? "customers" : "shipments")}`}
              </DialogTitle>
            </DialogHeader>
            {mutation.isError && (
              <p role="alert" className="error-message">
                {t(locale, "error")}
              </p>
            )}
            <form
              className="admin-modal-form"
              onSubmit={(e) => {
                e.preventDefault();
                onForm(e.currentTarget, tab === "customers" ? "saveCustomer" : "saveShipment");
              }}
            >
              <div className="form-grid">
                {tab === "customers" ? (
                  <>
                    {(["full_name", "email", "phone", "country", "city", "address"] as const).map(
                      (name, i) => (
                        <Field
                          key={name}
                          locale={locale}
                          label={
                            (["name", "email", "phone", "country", "city", "address"] as const)[
                              i
                            ] ?? "name"
                          }
                          name={name}
                          defaultValue={str(editing ?? {}, name)}
                          required={i < 2}
                        />
                      ),
                    )}
                  </>
                ) : (
                  <>
                    <Field
                      key={str(editing ?? {}, "tracking_code")}
                      locale={locale}
                      label="code"
                      name="tracking_code"
                      defaultValue={str(editing ?? {}, "tracking_code")}
                      required
                    />
                    <button
                      type="button"
                      className="admin-inline-button"
                      disabled={mutation.isPending}
                      onClick={() => act({ action: "generateCode" })}
                    >
                      {t(locale, "generate")}
                    </button>
                    <Choice
                      locale={locale}
                      label="category"
                      name="category"
                      options={categories}
                      defaultValue={str(editing ?? {}, "category") || "parcels"}
                    />
                    <Choice
                      locale={locale}
                      label="method"
                      name="method"
                      options={["road", "sea", "air"]}
                      defaultValue={str(editing ?? {}, "method") || "road"}
                    />
                    <Choice
                      locale={locale}
                      label="status"
                      name="status"
                      options={shipmentStatuses}
                      defaultValue={str(editing ?? {}, "status") || "registered"}
                    />
                    <Field
                      locale={locale}
                      label="estimated"
                      name="estimated_delivery"
                      type="date"
                      defaultValue={str(editing ?? {}, "estimated_delivery")}
                    />
                    <Field
                      locale={locale}
                      label="weight"
                      name="weight"
                      type="number"
                      defaultValue={str(editing ?? {}, "weight") || "0"}
                    />
                    <Field
                      locale={locale}
                      label="dimensions"
                      name="dimensions"
                      defaultValue={str(editing ?? {}, "dimensions")}
                    />
                    {(
                      [
                        ["originCountry", "origin_country"],
                        ["originCity", "origin_city"],
                        ["destinationCountry", "destination_country"],
                        ["destinationCity", "destination_city"],
                        ["location", "current_location"],
                      ] as const
                    ).map(([key, name]) => (
                      <Field
                        key={name}
                        locale={locale}
                        label={key}
                        name={name}
                        defaultValue={str(editing ?? {}, name)}
                        required={name !== "current_location"}
                      />
                    ))}
                    {(["sender", "recipient"] as const).map((side) => (
                      <div className="full-field form-grid" key={side}>
                        <h3 className="full-field">{t(locale, side)}</h3>
                        {(["name", "email", "phone", "address"] as const).map((key) => (
                          <Field
                            key={key}
                            locale={locale}
                            label={key}
                            name={`${side}_${key}`}
                            type={key === "email" ? "email" : "text"}
                            defaultValue={str(editing ?? {}, `${side}_${key}`)}
                            required={key === "name"}
                          />
                        ))}
                      </div>
                    ))}
                    <Field
                      locale={locale}
                      label="description"
                      name="description"
                      type="textarea"
                      defaultValue={str(editing ?? {}, "description")}
                      full
                    />
                    <Field
                      locale={locale}
                      label="instructions"
                      name="instructions"
                      type="textarea"
                      defaultValue={str(editing ?? {}, "instructions")}
                      full
                    />
                  </>
                )}
              </div>
              <DialogFooter className="admin-modal-actions">
                <button className="button primary" disabled={mutation.isPending}>
                  {t(locale, "save")}
                </button>
                <button type="button" className="button secondary" onClick={() => setEditing(null)}>
                  {t(locale, "cancel")}
                </button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        <Dialog
          open={event !== null}
          onOpenChange={(open) => {
            if (!open) setEvent(null);
          }}
        >
          <DialogContent className="admin-dialog-content" closeLabel={t(locale, "cancel")}>
            <DialogHeader>
              <DialogTitle>
                {t(locale, "addEvent")} · {str(event ?? {}, "tracking_code")}
              </DialogTitle>
            </DialogHeader>
            {mutation.isError && (
              <p role="alert" className="error-message">
                {t(locale, "error")}
              </p>
            )}
            <form
              className="admin-modal-form"
              onSubmit={(e) => {
                e.preventDefault();
                const values = Object.fromEntries(new FormData(e.currentTarget));
                act({
                  action: "event",
                  id: event?.["id"],
                  status: values["status"],
                  location: values["location"],
                  description: values["description"],
                  date: new Date(String(values["date"])).toISOString(),
                });
              }}
            >
              <div className="form-grid">
                <Choice
                  locale={locale}
                  label="status"
                  name="status"
                  options={shipmentStatuses}
                  defaultValue={str(event ?? {}, "status")}
                />
                <Field locale={locale} label="location" name="location" required />
                <Field locale={locale} label="date" name="date" type="datetime-local" required />
                <Field locale={locale} label="description" name="description" type="textarea" />
              </div>
              <DialogFooter className="admin-modal-actions">
                <button className="button primary" disabled={mutation.isPending}>
                  {t(locale, "save")}
                </button>
                <button type="button" className="button secondary" onClick={() => setEvent(null)}>
                  {t(locale, "cancel")}
                </button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        <Dialog open={codeDialogOpen} onOpenChange={setCodeDialogOpen}>
          <DialogContent className="admin-dialog-content" closeLabel={t(locale, "cancel")}>
            <DialogHeader>
              <DialogTitle>{t(locale, "code")}</DialogTitle>
            </DialogHeader>
            {mutation.isError && (
              <p role="alert" className="error-message">
                {t(locale, "error")}
              </p>
            )}
            <form
              className="admin-modal-form"
              onSubmit={(e) => {
                e.preventDefault();
                const values = Object.fromEntries(new FormData(e.currentTarget));
                act({ action: "saveCode", ...values });
              }}
            >
              <Field locale={locale} label="code" name="code" required />
              <Field locale={locale} label="shipments" name="shipment_id" />
              <DialogFooter className="admin-modal-actions">
                <button className="button primary" disabled={mutation.isPending}>
                  {t(locale, "save")}
                </button>
                <button
                  type="button"
                  className="button secondary"
                  onClick={() => setCodeDialogOpen(false)}
                >
                  {t(locale, "cancel")}
                </button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        <Dialog open={inviteDialogOpen} onOpenChange={setInviteDialogOpen}>
          <DialogContent className="admin-dialog-content" closeLabel={t(locale, "cancel")}>
            <DialogHeader>
              <DialogTitle>{t(locale, "users")}</DialogTitle>
            </DialogHeader>
            {mutation.isError && (
              <p role="alert" className="error-message">
                {t(locale, "error")}
              </p>
            )}
            <form
              className="admin-modal-form"
              onSubmit={(e) => {
                e.preventDefault();
                const email = String(new FormData(e.currentTarget).get("email"));
                act({
                  action: "inviteAdmin",
                  email,
                  redirect: window.location.origin + "/reset-password",
                });
              }}
            >
              <Field locale={locale} label="email" name="email" type="email" required />
              <DialogFooter className="admin-modal-actions">
                <button className="button primary" disabled={mutation.isPending}>
                  {t(locale, "send")}
                </button>
                <button
                  type="button"
                  className="button secondary"
                  onClick={() => setInviteDialogOpen(false)}
                >
                  {t(locale, "cancel")}
                </button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
        <Dialog
          open={deleteTarget !== null}
          onOpenChange={(open) => {
            if (!open) setDeleteTarget(null);
          }}
        >
          <DialogContent className="admin-confirm-dialog" closeLabel={t(locale, "cancel")}>
            <DialogHeader>
              <DialogTitle>{t(locale, "confirmDelete")}</DialogTitle>
            </DialogHeader>
            <DialogFooter className="admin-modal-actions">
              <button
                type="button"
                className="button danger"
                disabled={mutation.isPending}
                onClick={() => {
                  if (deleteTarget) act({ action: "deleteShipment", id: deleteTarget["id"] });
                  setDeleteTarget(null);
                }}
              >
                {t(locale, "delete")}
              </button>
              <button
                type="button"
                className="button secondary"
                onClick={() => setDeleteTarget(null)}
              >
                {t(locale, "cancel")}
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Dialog
          open={detailTarget !== null}
          onOpenChange={(open) => {
            if (!open) setDetailTarget(null);
          }}
        >
          <DialogContent
            className="admin-dialog-content admin-shipment-dialog"
            closeLabel={t(locale, "cancel")}
          >
            <DialogHeader>
              <DialogTitle>
                {t(locale, "viewDetails")} · {str(detailTarget ?? {}, "tracking_code")}
              </DialogTitle>
            </DialogHeader>
            {detailTarget && <ShipmentDetails row={detailTarget} locale={locale} />}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
function ShipmentTable({
  rows,
  locale,
  onEdit,
  onDelete,
  onEvent,
  onDetails,
}: {
  rows: Row[];
  locale: Locale;
  onEdit: (r: Row) => void;
  onDelete: (r: Row) => void;
  onEvent: (r: Row) => void;
  onDetails: (r: Row) => void;
}) {
  return (
    <div className="data-table-wrap admin-table-scroll">
      <table className="data-table admin-record-table">
        <thead>
          <tr>
            {(
              [
                "code",
                "sender",
                "origin",
                "destination",
                "method",
                "status",
                "date",
                "actions",
              ] as const
            ).map((k) => (
              <th key={k} scope="col">
                {t(locale, k)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((row) => (
              <tr key={str(row, "id")}>
                <td>
                  <strong className="admin-mono">{str(row, "tracking_code")}</strong>
                </td>
                <td>{str(row, "sender_name")}</td>
                <td>{str(row, "origin_city")}</td>
                <td>{str(row, "destination_city")}</td>
                <td>{t(locale, str(row, "method") as Key)}</td>
                <td>
                  <StatusBadge locale={locale} status={str(row, "status")} />
                </td>
                <td>{formatDate(row, locale)}</td>
                <td>
                  <div className="table-actions">
                    <button
                      type="button"
                      className="admin-icon-button"
                      aria-label={t(locale, "viewDetails")}
                      title={t(locale, "viewDetails")}
                      onClick={() => onDetails(row)}
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      type="button"
                      className="admin-icon-button"
                      aria-label={t(locale, "edit")}
                      title={t(locale, "edit")}
                      onClick={() => onEdit(row)}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      className="admin-icon-button"
                      aria-label={t(locale, "addEvent")}
                      title={t(locale, "addEvent")}
                      onClick={() => onEvent(row)}
                    >
                      <Plus size={16} />
                    </button>
                    <button
                      type="button"
                      className="admin-icon-button is-destructive"
                      aria-label={t(locale, "delete")}
                      title={t(locale, "delete")}
                      onClick={() => onDelete(row)}
                    >
                      <Trash size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={8} className="admin-table-empty">
                {t(locale, "empty")}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function ShipmentDetails({ row, locale }: { row: Row; locale: Locale }) {
  const detailItems = (items: Array<[string, string]>) => (
    <dl className="admin-detail-list">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value || "—"}</dd>
        </div>
      ))}
    </dl>
  );
  const estimated = str(row, "estimated_delivery");
  const estimatedDate = estimated
    ? new Date(`${estimated}T00:00:00`).toLocaleDateString(locale, { dateStyle: "long" })
    : "";
  const category = str(row, "category");
  const method = str(row, "method");
  const weight = str(row, "weight");

  return (
    <div className="admin-shipment-details">
      <section className="admin-detail-route" aria-label={t(locale, "origin")}>
        <div>
          <span>{t(locale, "origin")}</span>
          <strong>
            {[str(row, "origin_city"), str(row, "origin_country")].filter(Boolean).join(", ")}
          </strong>
        </div>
        <ArrowRight size={20} aria-hidden="true" />
        <div>
          <span>{t(locale, "destination")}</span>
          <strong>
            {[str(row, "destination_city"), str(row, "destination_country")]
              .filter(Boolean)
              .join(", ")}
          </strong>
        </div>
        <StatusBadge locale={locale} status={str(row, "status")} />
      </section>
      <section className="admin-detail-panel">
        <h3>{t(locale, "shipments")}</h3>
        {detailItems([
          [t(locale, "code"), str(row, "tracking_code")],
          [t(locale, "category"), category ? t(locale, category as Key) : ""],
          [t(locale, "method"), method ? t(locale, method as Key) : ""],
          [t(locale, "weight"), weight ? `${weight} kg` : ""],
          [t(locale, "dimensions"), str(row, "dimensions")],
          [t(locale, "location"), str(row, "current_location")],
          [t(locale, "estimated"), estimatedDate],
          [t(locale, "date"), formatDate(row, locale)],
        ])}
      </section>
      <div className="admin-contact-details">
        <section className="admin-detail-panel">
          <h3>{t(locale, "sender")}</h3>
          {detailItems([
            [t(locale, "name"), str(row, "sender_name")],
            [t(locale, "email"), str(row, "sender_email")],
            [t(locale, "phone"), str(row, "sender_phone")],
            [t(locale, "address"), str(row, "sender_address")],
          ])}
        </section>
        <section className="admin-detail-panel">
          <h3>{t(locale, "recipient")}</h3>
          {detailItems([
            [t(locale, "name"), str(row, "recipient_name")],
            [t(locale, "email"), str(row, "recipient_email")],
            [t(locale, "phone"), str(row, "recipient_phone")],
            [t(locale, "address"), str(row, "recipient_address")],
          ])}
        </section>
      </div>
      {(str(row, "description") || str(row, "instructions")) && (
        <section className="admin-detail-panel admin-detail-notes">
          <h3>{t(locale, "description")}</h3>
          {str(row, "description") && <p>{str(row, "description")}</p>}
          {str(row, "instructions") && (
            <p>
              <strong>{t(locale, "instructions")}: </strong>
              {str(row, "instructions")}
            </p>
          )}
        </section>
      )}
    </div>
  );
}

type AdminTableColumn = {
  id: string;
  label: string;
  render: (row: Row) => ReactNode;
};

function AdminDataTable({
  rows,
  columns,
  locale,
}: {
  rows: Row[];
  columns: AdminTableColumn[];
  locale: Locale;
}) {
  return (
    <div className="data-table-wrap admin-table-scroll">
      <table className="data-table admin-record-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.id} scope="col">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((row) => (
              <tr key={str(row, "id")}>
                {columns.map((column) => (
                  <td key={column.id}>{column.render(row)}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={Math.max(1, columns.length)} className="admin-table-empty">
                {t(locale, "empty")}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function StatusBadge({ locale, status }: { locale: Locale; status: string }) {
  return (
    <span className={`status-pill status-${status.replace(/_/g, "-")}`}>
      {t(locale, status as Key)}
    </span>
  );
}

function formatDate(row: Row, locale: Locale, withTime = false) {
  const date = new Date(str(row, "created_at"));
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString(locale, withTime ? undefined : { dateStyle: "medium" });
}
