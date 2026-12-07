export interface UpdateRequestLog {
  ua: string | null;
  country: string | null;
  path: string;
  method: string;
  status: number;
}

type RequestWithCf = Request & {
  cf?: {
    country?: string;
  };
};

/**
 * Extracts structured telemetry fields from an update-notes request and its
 * upstream response status, normalizing missing client metadata to `null`.
 */
export function buildLogEntry(
  request: RequestWithCf,
  status: number,
): UpdateRequestLog {
  return {
    ua: request.headers.get("user-agent") ?? null,
    country: request.cf?.country ?? null,
    path: new URL(request.url).pathname,
    method: request.method,
    status,
  };
}

/**
 * Forwards an update-notes request to the origin (GitHub Pages), emits a
 * single structured JSON log line, and streams the origin response back.
 */
export async function proxyAndLog(
  request: RequestWithCf,
  fetcher: typeof fetch = fetch,
): Promise<Response> {
  try {
    const response = await fetcher(request);
    console.log(JSON.stringify(buildLogEntry(request, response.status)));
    return response;
  } catch (error) {
    console.error(
      JSON.stringify({
        message: "upstream fetch failed",
        path: new URL(request.url).pathname,
        method: request.method,
        error: error instanceof Error ? error.message : String(error),
      }),
    );
    return new Response("Bad Gateway", { status: 502 });
  }
}

export default {
  async fetch(request: Request, _env: Env): Promise<Response> {
    return proxyAndLog(request);
  },
} satisfies ExportedHandler<Env>;
