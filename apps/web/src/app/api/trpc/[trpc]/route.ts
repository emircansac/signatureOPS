import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "@/server/routers";
import { createTRPCContext } from "@/server/trpc";

const handler = async (req: Request) => {
  try {
    return await fetchRequestHandler({
      endpoint: "/api/trpc",
      req,
      router: appRouter,
      createContext: () => createTRPCContext({ req }),
      onError({ error }) {
        if (process.env.SENTRY_DSN) {
          void import("@sentry/nextjs").then((Sentry) => Sentry.captureException(error));
        } else {
          console.error(error);
        }
      },
    });
  } catch (error) {
    console.error("trpc handler failed", error);
    return Response.json({ error: "TRPC_INTERNAL" }, { status: 500 });
  }
};

export { handler as GET, handler as POST };
