import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { getMiddlewareMatchers } from "next/dist/build/analysis/get-page-static-info";
import { getMiddlewareRouteMatcher } from "next/dist/shared/lib/router/utils/middleware-route-matcher";
import { canonicalNetworkPath, config, middleware } from "../../middleware";

describe("canonicalNetworkPath", () => {
  it("lower-cases a Network segment typed in another case", () => {
    expect(canonicalNetworkPath("/HNT/positions")).toBe("/hnt/positions");
    expect(canonicalNetworkPath("/Mobile")).toBe("/mobile");
  });

  it("leaves a lower-case Network path alone", () => {
    expect(canonicalNetworkPath("/hnt/positions")).toBeUndefined();
  });

  it("leaves a path that names no Network alone", () => {
    expect(canonicalNetworkPath("/foo/positions")).toBeUndefined();
    expect(canonicalNetworkPath("/FOO/positions")).toBeUndefined();
    expect(canonicalNetworkPath("/")).toBeUndefined();
  });
});

describe("config.matcher", () => {
  // Compiles the matcher as Next does at build time.
  const matches = getMiddlewareRouteMatcher(
    getMiddlewareMatchers(config.matcher, {})
  );
  const runsOn = (pathname: string) =>
    matches(pathname, { headers: {} } as never, {});

  it("runs on Network pages", () => {
    expect(runsOn("/HNT/positions")).toBe(true);
    expect(runsOn("/Mobile")).toBe(true);
  });

  it("skips Next assets, API routes and files", () => {
    expect(runsOn("/_next/static/x.js")).toBe(false);
    expect(runsOn("/api/x")).toBe(false);
    expect(runsOn("/favicon.ico")).toBe(false);
  });
});

describe("middleware", () => {
  it("redirects a Network in another case to lower case, keeping the query", () => {
    const response = middleware(
      new NextRequest("https://heliumvote.com/HNT/positions?a=1")
    );
    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe(
      "https://heliumvote.com/hnt/positions?a=1"
    );
  });

  it("does not redirect a lower-case Network path", () => {
    const response = middleware(
      new NextRequest("https://heliumvote.com/hnt/positions")
    );
    expect(response.headers.get("location")).toBeNull();
  });
});
