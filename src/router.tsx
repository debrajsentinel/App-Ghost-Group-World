import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

function RoutePendingSkeleton() {
  return (
    <main className="min-h-screen animate-pulse bg-background">
      <div className="h-20 border-b border-border/60" />
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="h-3 w-32 rounded bg-muted" />
        <div className="mt-6 h-12 max-w-2xl rounded bg-muted md:h-16" />
        <div className="mt-4 h-4 max-w-xl rounded bg-muted" />
        <div className="mt-2 h-4 max-w-lg rounded bg-muted" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="overflow-hidden rounded-lg border border-border/60">
              <div className="aspect-[16/10] bg-muted" />
              <div className="space-y-3 p-5">
                <div className="h-4 w-2/3 rounded bg-muted" />
                <div className="h-3 w-full rounded bg-muted" />
                <div className="h-3 w-4/5 rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        gcTime: 10 * 60_000,
        retry: 1,
        refetchOnWindowFocus: false,
      },
    },
  });

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
    defaultPendingComponent: RoutePendingSkeleton,
    defaultPendingMs: 300,
    defaultPendingMinMs: 250,
  });

  return router;
};
