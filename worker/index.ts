/**
 * Worker entry. Static pages are served from ./dist by the assets layer; only /api/* reaches this
 * script (wrangler.jsonc assets.run_worker_first).
 */
import { handleLead, type LeadEnv } from "./lead";

export default {
  async fetch(request: Request, env: LeadEnv): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/lead" || pathname === "/api/lead/") return handleLead(request, env);
    return new Response("Not found", { status: 404 });
  },
};
