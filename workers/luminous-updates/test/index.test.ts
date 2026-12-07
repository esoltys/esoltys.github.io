import { describe, expect, it, spyOn } from "bun:test";
import { buildLogEntry, proxyAndLog } from "../src/index";

describe("buildLogEntry", () => {
  it("extracts ua, country, clean pathname, method, and status", () => {
    const req = new Request(
      "https://esoltys.dev/luminous/updates/2026.12.1.md?ref=app",
      {
        method: "GET",
        headers: {
          "user-agent": "Luminous/2026.12.1 (Windows; x64; msix)",
        },
      },
    ) as Request & { cf?: { country?: string } };
    req.cf = { country: "CA" };

    expect(buildLogEntry(req, 200)).toEqual({
      ua: "Luminous/2026.12.1 (Windows; x64; msix)",
      country: "CA",
      path: "/luminous/updates/2026.12.1.md",
      method: "GET",
      status: 200,
    });
  });

  it("normalizes missing User-Agent and cf metadata to null", () => {
    const req = new Request("https://esoltys.dev/luminous/updates/2026.12.0.md");

    expect(buildLogEntry(req, 404)).toEqual({
      ua: null,
      country: null,
      path: "/luminous/updates/2026.12.0.md",
      method: "GET",
      status: 404,
    });
  });
});

describe("proxyAndLog", () => {
  it("logs structured JSON and passes through the upstream response", async () => {
    const logSpy = spyOn(console, "log").mockImplementation(() => {});
    try {
      const upstream = new Response("# Release 2026.12.1", {
        status: 200,
        headers: { "content-type": "text/markdown; charset=utf-8" },
      });
      const fetcher = (async () => upstream) as unknown as typeof fetch;

      const req = new Request(
        "https://esoltys.dev/luminous/updates/2026.12.1.md",
        {
          headers: {
            "user-agent": "Luminous/2026.12.1 (Linux; x64; flatpak)",
          },
        },
      ) as Request & { cf?: { country?: string } };
      req.cf = { country: "DE" };

      const res = await proxyAndLog(req, fetcher);

      expect(res).toBe(upstream);
      expect(res.status).toBe(200);
      expect(await res.text()).toBe("# Release 2026.12.1");
      expect(logSpy).toHaveBeenCalledTimes(1);
      expect(JSON.parse(logSpy.mock.calls[0][0] as string)).toEqual({
        ua: "Luminous/2026.12.1 (Linux; x64; flatpak)",
        country: "DE",
        path: "/luminous/updates/2026.12.1.md",
        method: "GET",
        status: 200,
      });
    } finally {
      logSpy.mockRestore();
    }
  });

  it("logs structured error and returns 502 when upstream fetch throws", async () => {
    const errorSpy = spyOn(console, "error").mockImplementation(() => {});
    try {
      const fetcher = (async () => {
        throw new Error("connection reset");
      }) as unknown as typeof fetch;

      const req = new Request(
        "https://esoltys.dev/luminous/updates/2026.12.1.md",
      );

      const res = await proxyAndLog(req, fetcher);

      expect(res.status).toBe(502);
      expect(await res.text()).toBe("Bad Gateway");
      expect(errorSpy).toHaveBeenCalledTimes(1);
      expect(JSON.parse(errorSpy.mock.calls[0][0] as string)).toEqual({
        message: "upstream fetch failed",
        path: "/luminous/updates/2026.12.1.md",
        method: "GET",
        error: "connection reset",
      });
    } finally {
      errorSpy.mockRestore();
    }
  });
});
