export interface UpdateRequestLog {
  ua: string | null;
  country: string | null;
  path: string;
  method: string;
  status: number;
}

/**
 * Extracts structured telemetry fields from an update-notes request and its
 * upstream response status, normalizing missing client metadata to `null`.
 */
export function buildLogEntry(
  request: Request,
  status: number,
): UpdateRequestLog {
  const cf = (request as Request & { cf?: { country?: string } }).cf;
  return {
    ua: request.headers.get("user-agent") ?? null,
    country: cf?.country ?? null,
    path: new URL(request.url).pathname,
    method: request.method,
    status,
  };
}

export default {
  async fetch(request: Request, _env: Env): Promise<Response> {
    try {
      const response = await fetch(request);
      console.log(JSON.stringify(buildLogEntry(request, response.status)));
      return response;
    } catch (error) {
      console.error(
        JSON.stringify({
          ...buildLogEntry(request, 502),
          message: "upstream fetch failed",
          error: error instanceof Error ? error.message : String(error),
        }),
      );
      return new Response("Bad Gateway", { status: 502 });
    }
  },
} satisfies ExportedHandler<Env>;
