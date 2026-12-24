import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

type T = Database["public"]["Tables"];
export type Leader = T["leaders"]["Row"];
export type Division = T["divisions"]["Row"];
export type Project = T["projects"]["Row"];
export type Article = Omit<T["articles"]["Row"], "body"> & { body?: string };
export type Job = T["jobs"]["Row"];
export type CareerRole = T["career_role_catalog"]["Row"];
export type GlobalRecruitmentMarket = T["global_recruitment_markets"]["Row"];
export type Settings = T["settings"]["Row"];
export type Metric = { label: string; value: string };

export function metricsOf(v: unknown): Metric[] {
  return Array.isArray(v)
    ? v.filter((m): m is Metric => !!m && typeof m === "object" && "label" in m && "value" in m)
    : [];
}

async function run<D>(
  p: PromiseLike<{ data: D | null; error: { message: string } | null }>,
): Promise<NonNullable<D>> {
  const { data, error } = await p;
  if (error) throw new Error(error.message);
  if (data === null) throw new Error("No data");
  return data as NonNullable<D>;
}

export const settingsQuery = queryOptions({
  queryKey: ["settings"],
  queryFn: async (): Promise<Settings> => {
    const { data, error } = await supabase
      .from("settings")
      .select("id,contact_email,contact_phone,address,hero_headline,hero_subheadline,stats")
      .eq("id", 1)
      .single();
    if (error) throw new Error(error.message);
    return data as Settings;
  },
});
export const leadersQuery = queryOptions({
  queryKey: ["leaders"],
  queryFn: () =>
    run(
      supabase
        .from("leaders")
        .select("id,name,title,bio,photo_url,email,phone,nationality,is_ceo,is_board,sort_order,created_at")
        .order("is_ceo", { ascending: false })
        .order("sort_order"),
    ),
});
export const divisionsQuery = queryOptions({
  queryKey: ["divisions"],
  queryFn: () =>
    run(
      supabase
        .from("divisions")
        .select("id,name,category,summary,description,cover_url,metrics,featured,sort_order,created_at")
        .order("sort_order"),
    ),
});
export const projectsQuery = queryOptions({
  queryKey: ["projects"],
  queryFn: () =>
    run(
      supabase
        .from("projects")
        .select("id,name,sector,tagline,summary,cover_url,tags,metrics,featured,sort_order,created_at")
        .order("sort_order"),
    ),
});
export const articlesQuery = queryOptions({
  queryKey: ["articles", "published"],
  queryFn: () =>
    run(
      supabase
        .from("articles")
        .select("id,title,slug,excerpt,category,cover_url,published_at,reading_minutes,tags,author,published,created_at")
        .eq("published", true)
        .order("published_at", { ascending: false }),
    ),
});
export const articleQuery = (slug: string) =>
  queryOptions({
    queryKey: ["articles", "slug", slug],
    queryFn: async (): Promise<Article | null> => {
      const { data, error } = await supabase
        .from("articles")
        .select("id,title,slug,excerpt,body,category,cover_url,published_at,reading_minutes,tags,author,published,created_at")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();
      if (error) throw new Error(error.message);
      return data;
    },
  });
export const careerRoleCatalogQuery = queryOptions({
  queryKey: ["career-role-catalog"],
  queryFn: () =>
    run(
      supabase
        .from("career_role_catalog")
        .select("id,role_title,department,wing,seniority_level,location,employment_type,salary_min_inr,salary_max_inr,salary_basis,record_type,publication_status,is_actual_vacancy,description,created_at,updated_at")
        .order("department")
        .order("role_title"),
    ),
});

export const globalRecruitmentMarketsQuery = queryOptions({
  queryKey: ["global-recruitment-markets"],
  queryFn: () =>
    run(
      supabase
        .from("global_recruitment_markets")
        .select("id,market_name,country_name,currency_code,approved_positions_min,approved_levels,approval_status,publication_status,approval_document_name,approval_date,authorized_by,salary_data_status,created_at,updated_at")
        .eq("publication_status", "published")
        .eq("approval_status", "approved")
        .order("country_name"),
    ),
});

export const jobsQuery = queryOptions({
  queryKey: ["jobs", "open"],
  queryFn: () =>
    run(
      supabase
        .from("jobs")
        .select("id,title,department,description,level,location,location_type,role_type,is_open,created_at")
        .eq("is_open", true)
        .order("created_at", { ascending: false }),
    ),
});
