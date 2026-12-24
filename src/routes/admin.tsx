import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { TablesInsert, TablesUpdate } from "@/integrations/supabase/types";
import { toast } from "sonner";
import {
  ArrowLeft,
  FileText,
  BriefcaseBusiness,
  Building2,
  Users,
  Newspaper,
  Inbox,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  ShieldCheck,
  LayoutDashboard,
} from "lucide-react";

export const Route = createFileRoute("/admin")({ component: AdminPage });

type Tab =
  | "overview"
  | "divisions"
  | "projects"
  | "leaders"
  | "jobs"
  | "articles"
  | "inquiries"
  | "applications"
  | "career_interests"
  | "settings";
type ManagedTable = "divisions" | "projects" | "leaders" | "jobs" | "articles";
type Row = {
  [key: string]: unknown;
  id?: string;
  name?: string;
  title?: string;
  category?: string;
  department?: string;
  sector?: string;
  slug?: string;
  published?: boolean;
  is_open?: boolean;
  published_at?: string;
  created_at?: string;
  email?: string;
  status?: string;
  message?: string;
  cover_note?: string;
  company?: string;
  role?: string;
  career_path?: string;
};
type Field = {
  name: string;
  label: string;
  kind?: "text" | "textarea" | "number" | "url" | "email" | "boolean" | "select" | "json" | "csv";
  options?: string[];
  wide?: boolean;
  required?: boolean;
};

const labels: Record<Tab, string> = {
  overview: "Overview",
  divisions: "Divisions",
  projects: "Projects",
  leaders: "Leadership",
  jobs: "Careers",
  articles: "Articles",
  inquiries: "Inquiries",
  applications: "Applications",
  career_interests: "Career interests",
  settings: "Site settings",
};

const fields: Record<ManagedTable, Field[]> = {
  divisions: [
    { name: "name", label: "Division name", required: true },
    { name: "category", label: "Category", required: true },
    { name: "summary", label: "Short summary", kind: "textarea", wide: true },
    { name: "description", label: "Full description", kind: "textarea", wide: true },
    { name: "cover_url", label: "Cover image URL", kind: "url", wide: true },
    { name: "metrics", label: "Impact metrics (JSON array)", kind: "json", wide: true },
    { name: "featured", label: "Featured division", kind: "boolean" },
    { name: "sort_order", label: "Display order", kind: "number" },
  ],
  projects: [
    { name: "name", label: "Project name", required: true },
    { name: "sector", label: "Sector" },
    { name: "tagline", label: "Tagline", kind: "textarea", wide: true },
    { name: "summary", label: "Project summary", kind: "textarea", wide: true },
    { name: "cover_url", label: "Cover image URL", kind: "url", wide: true },
    { name: "tags", label: "Tags (comma separated)", kind: "csv", wide: true },
    { name: "metrics", label: "Metrics (JSON array)", kind: "json", wide: true },
    { name: "featured", label: "Featured project", kind: "boolean" },
    { name: "sort_order", label: "Display order", kind: "number" },
  ],
  leaders: [
    { name: "name", label: "Full name", required: true },
    { name: "title", label: "Position / title", required: true },
    { name: "nationality", label: "Nationality" },
    { name: "email", label: "Public email", kind: "email" },
    { name: "phone", label: "Public phone" },
    { name: "photo_url", label: "Profile photo URL", kind: "url", wide: true },
    { name: "bio", label: "Biography", kind: "textarea", wide: true },
    { name: "is_ceo", label: "Chief Executive", kind: "boolean" },
    { name: "is_board", label: "Board member", kind: "boolean" },
    { name: "sort_order", label: "Display order", kind: "number" },
  ],
  jobs: [
    { name: "title", label: "Job title", required: true },
    { name: "department", label: "Department", required: true },
    {
      name: "role_type",
      label: "Employment type",
      kind: "select",
      options: ["Internship", "Full-Time Staff"],
    },
    {
      name: "level",
      label: "Level",
      kind: "select",
      options: ["Internship", "Associate", "Specialist", "Manager"],
    },
    {
      name: "location_type",
      label: "Work arrangement",
      kind: "select",
      options: ["Remote", "Hybrid", "On-site"],
    },
    { name: "location", label: "Location" },
    { name: "description", label: "Role description", kind: "textarea", wide: true },
    { name: "is_open", label: "Accept applications", kind: "boolean" },
  ],
  articles: [
    { name: "title", label: "Article title", required: true },
    { name: "slug", label: "URL slug", required: true },
    { name: "category", label: "Category" },
    { name: "author", label: "Author / newsroom" },
    { name: "excerpt", label: "Short excerpt", kind: "textarea", wide: true },
    {
      name: "body",
      label: "Article body (separate paragraphs with blank lines)",
      kind: "textarea",
      wide: true,
    },
    { name: "cover_url", label: "Cover image URL", kind: "url", wide: true },
    { name: "tags", label: "Tags (comma separated)", kind: "csv", wide: true },
    { name: "reading_minutes", label: "Reading time (minutes)", kind: "number" },
    { name: "published", label: "Publish publicly", kind: "boolean" },
  ],
};

const defaults: Record<ManagedTable, Row> = {
  divisions: {
    name: "",
    category: "",
    summary: "",
    description: "",
    cover_url: "",
    metrics: "[]",
    featured: false,
    sort_order: 0,
  },
  projects: {
    name: "",
    sector: "",
    tagline: "",
    summary: "",
    cover_url: "",
    tags: "",
    metrics: "[]",
    featured: false,
    sort_order: 0,
  },
  leaders: {
    name: "",
    title: "",
    nationality: "",
    email: "",
    phone: "",
    photo_url: "",
    bio: "",
    is_ceo: false,
    is_board: true,
    sort_order: 0,
  },
  jobs: {
    title: "",
    department: "",
    role_type: "Full-Time Staff",
    level: "Associate",
    location_type: "Remote",
    location: "",
    description: "",
    is_open: true,
  },
  articles: {
    title: "",
    slug: "",
    category: "Corporate",
    author: "Ghost Group Newsroom",
    excerpt: "",
    body: "",
    cover_url: "",
    tags: "",
    reading_minutes: 5,
    published: false,
  },
};

async function fetchRows(table: ManagedTable): Promise<Row[]> {
  let result;
  switch (table) {
    case "divisions":
      result = await supabase.from("divisions").select("*").order("sort_order");
      break;
    case "projects":
      result = await supabase.from("projects").select("*").order("sort_order");
      break;
    case "leaders":
      result = await supabase.from("leaders").select("*").order("sort_order");
      break;
    case "jobs":
      result = await supabase.from("jobs").select("*").order("created_at", { ascending: false });
      break;
    case "articles":
      result = await supabase
        .from("articles")
        .select("*")
        .order("created_at", { ascending: false });
      break;
  }
  if (result.error) throw result.error;
  return (result.data ?? []) as unknown as Row[];
}

async function saveRow(table: ManagedTable, payload: Row, id?: string) {
  let result;
  switch (table) {
    case "divisions":
      result = id
        ? await supabase
            .from("divisions")
            .update(payload as TablesUpdate<"divisions">)
            .eq("id", id)
        : await supabase.from("divisions").insert(payload as TablesInsert<"divisions">);
      break;
    case "projects":
      result = id
        ? await supabase
            .from("projects")
            .update(payload as TablesUpdate<"projects">)
            .eq("id", id)
        : await supabase.from("projects").insert(payload as TablesInsert<"projects">);
      break;
    case "leaders":
      result = id
        ? await supabase
            .from("leaders")
            .update(payload as TablesUpdate<"leaders">)
            .eq("id", id)
        : await supabase.from("leaders").insert(payload as TablesInsert<"leaders">);
      break;
    case "jobs":
      result = id
        ? await supabase
            .from("jobs")
            .update(payload as TablesUpdate<"jobs">)
            .eq("id", id)
        : await supabase.from("jobs").insert(payload as TablesInsert<"jobs">);
      break;
    case "articles":
      result = id
        ? await supabase
            .from("articles")
            .update(payload as TablesUpdate<"articles">)
            .eq("id", id)
        : await supabase.from("articles").insert(payload as TablesInsert<"articles">);
      break;
  }
  if (result.error) throw result.error;
}

async function removeRow(table: ManagedTable, id: string) {
  let result;
  switch (table) {
    case "divisions":
      result = await supabase.from("divisions").delete().eq("id", id);
      break;
    case "projects":
      result = await supabase.from("projects").delete().eq("id", id);
      break;
    case "leaders":
      result = await supabase.from("leaders").delete().eq("id", id);
      break;
    case "jobs":
      result = await supabase.from("jobs").delete().eq("id", id);
      break;
    case "articles":
      result = await supabase.from("articles").delete().eq("id", id);
      break;
  }
  if (result.error) throw result.error;
}

function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<Tab>("overview");

  async function verifyRole(id: string) {
    const { data, error } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", id)
      .eq("role", "admin")
      .maybeSingle();
    setIsAdmin(!error && !!data);
    setChecking(false);
  }

  useEffect(() => {
    let alive = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!alive) return;
      const id = data.session?.user.id ?? null;
      setUserId(id);
      if (id) void verifyRole(id);
      else setChecking(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const id = session?.user.id ?? null;
      setUserId(id);
      if (id) {
        setChecking(true);
        window.setTimeout(() => void verifyRole(id), 0);
      } else {
        setIsAdmin(false);
        setChecking(false);
      }
    });
    return () => {
      alive = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) toast.error(error.message);
    else toast.success("Signed in. Verifying administrator access…");
  }

  async function signOut() {
    await supabase.auth.signOut();
    setUserId(null);
    setIsAdmin(false);
    setTab("overview");
  }

  if (checking)
    return (
      <div className="grid min-h-screen place-items-center bg-[#101411] text-[#e9e7dd]">
        Checking secure access…
      </div>
    );
  if (!userId || !isAdmin) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#101411] px-5 py-12 text-[#e9e7dd]">
        <section className="w-full max-w-md rounded-2xl border border-[#b79a61]/30 bg-[#191f1a] p-8 shadow-2xl">
          <a href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-[#bca778]">
            <ArrowLeft size={16} /> Back to website
          </a>
          <div className="mb-6 grid size-12 place-items-center rounded-xl bg-[#b79a61]/15 text-[#d6bd83]">
            <ShieldCheck />
          </div>
          <p className="text-xs uppercase tracking-[.25em] text-[#bca778]">Restricted access</p>
          <h1 className="mt-2 text-3xl font-semibold">Ghost Group Admin</h1>
          <p className="mt-3 text-sm leading-6 text-[#aeb7ae]">
            Sign in with the administrator account. Access is granted only when the signed-in
            account has the database-backed admin role.
          </p>
          {!userId ? (
            <form onSubmit={signIn} className="mt-7 space-y-4">
              <label className="block text-sm">
                Email
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-white/10 bg-[#101411] px-4 py-3 outline-none focus:border-[#b79a61]"
                />
              </label>
              <label className="block text-sm">
                Password
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-white/10 bg-[#101411] px-4 py-3 outline-none focus:border-[#b79a61]"
                />
              </label>
              <button
                disabled={busy}
                className="w-full rounded-lg bg-[#b79a61] px-4 py-3 font-semibold text-[#171a15] disabled:opacity-60"
              >
                {busy ? "Signing in…" : "Sign in securely"}
              </button>
            </form>
          ) : (
            <div className="mt-7 space-y-4">
              <p className="rounded-lg border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100">
                This account is authenticated but does not have the admin role. No management data
                is available to this account.
              </p>
              <button
                onClick={signOut}
                className="w-full rounded-lg border border-white/15 px-4 py-3"
              >
                Sign out
              </button>
            </div>
          )}
          <p className="mt-7 border-t border-white/10 pt-5 text-xs leading-5 text-[#879188]">
            No public sign-up or client-side role assignment is enabled. An authorised project owner
            must assign the admin role in Supabase.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#101411] text-[#e9e7dd]">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#151b16]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 py-4">
          <div>
            <p className="text-[10px] uppercase tracking-[.3em] text-[#bca778]">The Ghost Group</p>
            <h1 className="mt-1 text-xl font-semibold">Content & Operations Console</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-[#aab4aa] sm:block">
              {email || "Administrator"}
            </span>
            <button
              onClick={signOut}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm hover:border-[#b79a61]"
            >
              <LogOut size={15} /> Sign out
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-[1500px] gap-6 px-5 py-7 lg:grid-cols-[230px_1fr]">
        <aside className="h-fit rounded-xl border border-white/10 bg-[#171e18] p-3">
          <p className="px-3 py-2 text-[10px] uppercase tracking-[.25em] text-[#8d9a8e]">
            Workspace
          </p>
          {(Object.keys(labels) as Tab[]).map((key) => {
            const Icon =
              key === "overview"
                ? LayoutDashboard
                : key === "divisions" || key === "projects"
                  ? Building2
                  : key === "leaders"
                    ? Users
                    : key === "jobs"
                      ? BriefcaseBusiness
                      : key === "articles"
                        ? Newspaper
                        : key === "settings"
                          ? ShieldCheck
                          : Inbox;
            return (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={
                  "flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition " +
                  (tab === key
                    ? "bg-[#b79a61]/15 text-[#e3c98e]"
                    : "text-[#aab4aa] hover:bg-white/5 hover:text-white")
                }
              >
                <Icon size={16} />
                {labels[key]}
              </button>
            );
          })}
          <a
            href="/"
            className="mt-4 flex items-center gap-3 border-t border-white/10 px-3 pt-4 text-sm text-[#8d9a8e] hover:text-white"
          >
            <ArrowLeft size={15} /> View website
          </a>
        </aside>
        <section className="min-w-0">
          {tab === "overview" ? (
            <Overview onOpen={setTab} />
          ) : tab === "settings" ? (
            <SettingsEditor />
          ) : tab === "inquiries" ? (
            <InboxList kind="inquiries" />
          ) : tab === "applications" ? (
            <InboxList kind="applications" />
          ) : tab === "career_interests" ? (
            <InboxList kind="career_interests" />
          ) : (
            <ResourceEditor key={tab} table={tab as ManagedTable} />
          )}
        </section>
      </div>
    </main>
  );
}

function Overview({ onOpen }: { onOpen: (tab: Tab) => void }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  useEffect(() => {
    Promise.all([
      supabase.from("divisions").select("id", { count: "exact", head: true }),
      supabase.from("projects").select("id", { count: "exact", head: true }),
      supabase.from("leaders").select("id", { count: "exact", head: true }),
      supabase.from("jobs").select("id", { count: "exact", head: true }),
      supabase.from("articles").select("id", { count: "exact", head: true }),
      supabase.from("inquiries").select("id", { count: "exact", head: true }),
      supabase.from("applications").select("id", { count: "exact", head: true }),
      supabase.from("career_interests").select("id", { count: "exact", head: true }),
      supabase.from("career_role_catalog").select("id", { count: "exact", head: true }),
      supabase.from("jobs").select("id", { count: "exact", head: true }).eq("is_open", true),
      supabase.from("career_role_catalog").select("id", { count: "exact", head: true }).eq("is_actual_vacancy", true).eq("publication_status", "published"),
    ]).then((results) =>
      setCounts(
        Object.fromEntries(
          ["divisions", "projects", "leaders", "jobs", "articles", "inquiries", "applications", "career_interests", "planned_role_profiles", "open_jobs", "published_catalog_vacancies"].map(
            (k, i) => [k, results[i]?.count ?? 0],
          ),
        ),
      ),
    );
  }, []);
  const cards: { key: Tab; label: string; icon: typeof Building2 }[] = [
    { key: "divisions", label: "Divisions", icon: Building2 },
    { key: "projects", label: "Projects", icon: FileText },
    { key: "leaders", label: "Leadership profiles", icon: Users },
    { key: "jobs", label: "Career openings", icon: BriefcaseBusiness },
    { key: "articles", label: "Articles", icon: Newspaper },
    { key: "inquiries", label: "Inquiries", icon: Inbox },
    { key: "applications", label: "Applications", icon: Inbox },
    { key: "career_interests", label: "Career interest submissions", icon: Inbox },
  ];
  return (
    <>
      <p className="text-xs uppercase tracking-[.25em] text-[#bca778]">Workspace overview</p>
      <h2 className="mt-2 text-3xl font-semibold">Good day, Administrator.</h2>
      <p className="mt-2 text-sm text-[#9ca99d]">
        Manage public website content and review incoming requests.
      </p>
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Planned role profiles", value: counts['planned_role_profiles'] ?? "—", note: "Catalogue only · not vacancies" },
          { label: "Verified open vacancies", value: counts['open_jobs'] ?? "—", note: "Published job records accepting applications" },
          { label: "Published catalogue vacancies", value: counts['published_catalog_vacancies'] ?? "—", note: "Approved roles from the role catalogue" },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-[#b79a61]/25 bg-[#b79a61]/5 p-5">
            <p className="text-xs uppercase tracking-[.16em] text-[#bca778]">{item.label}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
            <p className="mt-2 text-xs text-[#879188]">{item.note}</p>
          </div>
        ))}
      </div>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => (
          <button
            key={c.key}
            onClick={() => onOpen(c.key)}
            className="rounded-xl border border-white/10 bg-[#171e18] p-5 text-left transition hover:-translate-y-0.5 hover:border-[#b79a61]/60"
          >
            <div className="flex items-center justify-between text-[#bca778]">
              <c.icon size={19} />
              <span className="text-2xl font-semibold text-white">{counts[c.key] ?? "—"}</span>
            </div>
            <p className="mt-4 text-sm text-[#aab4aa]">{c.label}</p>
            <p className="mt-1 text-xs text-[#718074]">Open manager →</p>
          </button>
        ))}
      </div>
      <div className="mt-7 rounded-xl border border-[#b79a61]/20 bg-[#b79a61]/5 p-5">
        <p className="font-medium text-[#e3c98e]">Publishing workflow</p>
        <p className="mt-2 text-sm leading-6 text-[#aab4aa]">
          Create or edit content in the relevant section. Articles remain private drafts until
          “Publish publicly” is enabled. Career listings appear only while “Accept applications” is
          enabled.
        </p>
      </div>
    </>
  );
}

function ResourceEditor({ table }: { table: ManagedTable }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [editing, setEditing] = useState<Row | null>(null);
  const [form, setForm] = useState<Row>(defaults[table]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const config = fields[table];
  async function reload() {
    setLoading(true);
    try {
      setRows(await fetchRows(table));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not load records");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    void reload();
  }, [table]);
  function startEdit(row?: Row) {
    setEditing(row ?? null);
    const next = { ...defaults[table] };
    if (row)
      for (const f of config) {
        const value = row[f.name];
        next[f.name] =
          f.kind === "csv" && Array.isArray(value)
            ? value.join(", ")
            : f.kind === "json"
              ? JSON.stringify(value ?? [], null, 2)
              : (value ?? next[f.name]);
      }
    setForm(next);
  }
  function update(name: string, value: unknown) {
    setForm((current) => ({ ...current, [name]: value }));
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    try {
      const payload: Row = {};
      for (const field of config) {
        const value = form[field.name];
        if (field.kind === "number") payload[field.name] = Number(value || 0);
        else if (field.kind === "boolean") payload[field.name] = Boolean(value);
        else if (field.kind === "csv")
          payload[field.name] = String(value ?? "")
            .split(",")
            .map((v) => v.trim())
            .filter(Boolean);
        else if (field.kind === "json") {
          const parsed = JSON.parse(String(value || "[]"));
          if (!Array.isArray(parsed)) throw new Error(field.label + " must be a JSON array");
          payload[field.name] = parsed;
        } else payload[field.name] = String(value ?? "").trim();
      }
      if (table === "articles" && !editing) payload.published_at = new Date().toISOString();
      await saveRow(table, payload, editing?.id as string | undefined);
      toast.success(editing ? "Record updated" : "Record created");
      setEditing(null);
      setForm(defaults[table]);
      await reload();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }
  async function remove(row: Row) {
    if (!window.confirm("Delete this record permanently?")) return;
    try {
      await removeRow(table, String(row.id));
      toast.success("Record deleted");
      await reload();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Delete failed");
    }
  }
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[.25em] text-[#bca778]">Content manager</p>
          <h2 className="mt-2 text-3xl font-semibold">
            {labels[table === "leaders" ? "leaders" : table]}
          </h2>
          <p className="mt-2 text-sm text-[#9ca99d]">{rows.length} record(s) in Supabase</p>
        </div>
        <button
          onClick={() => startEdit()}
          className="inline-flex items-center gap-2 rounded-lg bg-[#b79a61] px-4 py-3 text-sm font-semibold text-[#171a15]"
        >
          <Plus size={16} /> Add new
        </button>
      </div>
      {editing !== null || form !== defaults[table] ? (
        <div className="mt-6 rounded-xl border border-[#b79a61]/30 bg-[#171e18] p-5">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-lg font-semibold">{editing ? "Edit record" : "Create record"}</h3>
            <button
              onClick={() => {
                setEditing(null);
                setForm(defaults[table]);
              }}
              className="text-sm text-[#aab4aa]"
            >
              Close
            </button>
          </div>
          <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
            {config.map((f) => (
              <label key={f.name} className={"block text-sm " + (f.wide ? "md:col-span-2" : "")}>
                {f.kind === "boolean" ? (
                  <span className="flex items-center gap-3 rounded-lg border border-white/10 p-3">
                    <input
                      type="checkbox"
                      checked={Boolean(form[f.name])}
                      onChange={(e) => update(f.name, e.target.checked)}
                    />
                    {f.label}
                  </span>
                ) : (
                  <>
                    {f.label}
                    {f.kind === "textarea" || f.kind === "json" || f.kind === "csv" ? (
                      <textarea
                        required={f.required}
                        rows={f.kind === "json" ? 4 : 3}
                        value={String(form[f.name] ?? "")}
                        onChange={(e) => update(f.name, e.target.value)}
                        className="mt-2 w-full rounded-lg border border-white/10 bg-[#101411] px-3 py-3 text-sm outline-none focus:border-[#b79a61]"
                      />
                    ) : f.kind === "select" ? (
                      <select
                        value={String(form[f.name] ?? "")}
                        onChange={(e) => update(f.name, e.target.value)}
                        className="mt-2 w-full rounded-lg border border-white/10 bg-[#101411] px-3 py-3 text-sm"
                      >
                        {(f.options ?? []).map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        required={f.required}
                        type={
                          f.kind === "number"
                            ? "number"
                            : f.kind === "url"
                              ? "url"
                              : f.kind === "email"
                                ? "email"
                                : "text"
                        }
                        value={String(form[f.name] ?? "")}
                        onChange={(e) => update(f.name, e.target.value)}
                        className="mt-2 w-full rounded-lg border border-white/10 bg-[#101411] px-3 py-3 text-sm outline-none focus:border-[#b79a61]"
                      />
                    )}
                  </>
                )}
              </label>
            ))}
            <div className="flex gap-3 md:col-span-2">
              <button
                disabled={saving}
                className="rounded-lg bg-[#b79a61] px-5 py-3 text-sm font-semibold text-[#171a15] disabled:opacity-50"
              >
                {saving ? "Saving…" : "Save record"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setForm(defaults[table]);
                }}
                className="rounded-lg border border-white/15 px-5 py-3 text-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : null}
      <div className="mt-6 space-y-3">
        {loading ? (
          <p className="py-10 text-center text-sm text-[#8d9a8e]">Loading records…</p>
        ) : rows.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/15 p-10 text-center">
            <p className="font-medium">No {labels[table].toLowerCase()} published yet</p>
            <p className="mt-2 text-sm text-[#8d9a8e]">
              Add the first record to populate the public website.
            </p>
          </div>
        ) : (
          rows.map((row) => (
            <article
              key={String(row.id)}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#171e18] p-4"
            >
              <div className="min-w-0">
                <p className="font-medium">{String(row.name ?? row.title ?? "Untitled")}</p>
                <p className="mt-1 truncate text-xs text-[#879188]">
                  {String(
                    row.title ?? row.category ?? row.department ?? row.sector ?? row.slug ?? "",
                  )}
                  {table === "articles" ? (row.published ? " · Published" : " · Draft") : ""}
                  {table === "jobs" ? (row.is_open ? " · Open" : " · Closed") : ""}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(row)}
                  aria-label="Edit record"
                  className="rounded-lg border border-white/10 p-2 hover:border-[#b79a61]"
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={() => void remove(row)}
                  aria-label="Delete record"
                  className="rounded-lg border border-white/10 p-2 text-red-300 hover:border-red-400"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </>
  );
}

function InboxList({ kind }: { kind: "inquiries" | "applications" | "career_interests" }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  async function reload() {
    setLoading(true);
    const result =
      kind === "inquiries"
        ? await supabase.from("inquiries").select("*").order("created_at", { ascending: false })
        : kind === "applications"
          ? await supabase.from("applications").select("*").order("created_at", { ascending: false })
          : await supabase.from("career_interests").select("id,name,email,phone,career_path,portfolio_url,cover_note,status,created_at").order("created_at", { ascending: false });
    if (result.error) toast.error(result.error.message);
    setRows((result.data ?? []) as unknown as Row[]);
    setLoading(false);
  }
  useEffect(() => {
    void reload();
  }, [kind]);
  async function setStatus(id: string, status: string) {
    const { error } =
      kind === "applications"
        ? await supabase.from("applications").update({ status }).eq("id", id)
        : await supabase.from("career_interests").update({ status }).eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Application status updated");
      await reload();
    }
  }
  return (
    <>
      <p className="text-xs uppercase tracking-[.25em] text-[#bca778]">Incoming records</p>
      <h2 className="mt-2 text-3xl font-semibold">{labels[kind]}</h2>
      <p className="mt-2 text-sm text-[#9ca99d]">{rows.length} record(s)</p>
      <div className="mt-6 space-y-3">
        {loading ? (
          <p className="py-10 text-center text-sm text-[#8d9a8e]">Loading…</p>
        ) : rows.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/15 p-10 text-center text-sm text-[#8d9a8e]">
            No {kind} received yet.
          </div>
        ) : (
          rows.map((row) => (
            <article
              key={String(row.id)}
              className="rounded-xl border border-white/10 bg-[#171e18] p-5"
            >
              <div className="flex flex-wrap justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{String(row.name ?? "Unnamed")}</h3>
                  <p className="mt-1 text-xs text-[#bca778]">
                    {String(row.email ?? "")} · {new Date(String(row.created_at)).toLocaleString()}
                  </p>
                </div>
                {kind !== "inquiries" ? (
                  <select
                    value={String(row.status ?? "New")}
                    onChange={(e) => void setStatus(String(row.id), e.target.value)}
                    className="h-9 rounded-lg border border-white/10 bg-[#101411] px-3 text-sm"
                  >
                    <option>New</option>
                    {kind === "applications" ? (
                      <>
                        <option>Shortlisted</option>
                        <option>Interview</option>
                        <option>Hired</option>
                        <option>Rejected</option>
                      </>
                    ) : (
                      <>
                        <option>Reviewing</option>
                        <option>Shortlisted</option>
                        <option>Interview</option>
                        <option>Closed</option>
                      </>
                    )}
                  </select>
                ) : null}
              </div>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-[#aab4aa]">
                {String(row.message ?? row.cover_note ?? "")}
              </p>
              <p className="mt-3 text-xs text-[#718074]">{String(row.company ?? row.role ?? row["career_path"] ?? "")}</p>
            </article>
          ))
        )}
      </div>
    </>
  );
}

function SettingsEditor() {
  const [form, setForm] = useState({
    contact_email: "",
    contact_phone: "",
    address: "",
    hero_headline: "",
    hero_subheadline: "",
    stats: "[]",
  });
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    supabase
      .from("settings")
      .select("*")
      .eq("id", 1)
      .single()
      .then(({ data, error }) => {
        if (error) toast.error(error.message);
        if (data)
          setForm({
            contact_email: data.contact_email ?? "",
            contact_phone: data.contact_phone ?? "",
            address: data.address ?? "",
            hero_headline: data.hero_headline ?? "",
            hero_subheadline: data.hero_subheadline ?? "",
            stats: JSON.stringify(data.stats ?? [], null, 2),
          });
      });
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    try {
      const stats = JSON.parse(form.stats);
      if (!Array.isArray(stats)) throw new Error("Stats must be a JSON array");
      const { error } = await supabase
        .from("settings")
        .update({
          contact_email: form.contact_email,
          contact_phone: form.contact_phone,
          address: form.address,
          hero_headline: form.hero_headline,
          hero_subheadline: form.hero_subheadline,
          stats,
        })
        .eq("id", 1);
      if (error) throw error;
      toast.success("Site settings saved");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not save settings");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <p className="text-xs uppercase tracking-[.25em] text-[#bca778]">Global configuration</p>
      <h2 className="mt-2 text-3xl font-semibold">Site settings</h2>
      <form
        onSubmit={submit}
        className="mt-6 grid gap-4 rounded-xl border border-white/10 bg-[#171e18] p-5 md:grid-cols-2"
      >
        {(
          [
            { key: "contact_email", label: "Contact email" },
            { key: "contact_phone", label: "Contact phone" },
            { key: "address", label: "Office address" },
            { key: "hero_headline", label: "Homepage headline" },
            { key: "hero_subheadline", label: "Homepage subheadline" },
          ] as const
        ).map((f) => (
          <label key={f.key} className="text-sm">
            {f.label}
            <input
              value={form[f.key]}
              onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))}
              className="mt-2 w-full rounded-lg border border-white/10 bg-[#101411] px-3 py-3"
            />
          </label>
        ))}
        <label className="text-sm md:col-span-2">
          Portfolio statistics (JSON array)
          <textarea
            rows={6}
            value={form.stats}
            onChange={(e) => setForm((s) => ({ ...s, stats: e.target.value }))}
            className="mt-2 w-full rounded-lg border border-white/10 bg-[#101411] px-3 py-3 font-mono text-xs"
          />
        </label>
        <button
          disabled={busy}
          className="w-fit rounded-lg bg-[#b79a61] px-5 py-3 text-sm font-semibold text-[#171a15]"
        >
          {busy ? "Saving…" : "Save settings"}
        </button>
      </form>
    </>
  );
}
