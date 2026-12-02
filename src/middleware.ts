import { NextRequest, NextResponse } from "next/server";
import type { GovNetwork } from "./lib/constants";

// The Networks, inlined: constants.ts pulls in Solana SDKs the edge runtime
// cannot load. The record type makes the compiler flag a missing Network.
const networks: { [K in GovNetwork]: true } = {
  hnt: true,
  mobile: true,
  iot: true,
};

// Gives the path with its Network segment lower-cased when that segment names a
// Network in another case ("/HNT/positions"), or undefined for any other path.
export const canonicalNetworkPath = (pathname: string): string | undefined => {
  const [, segment, ...rest] = pathname.split("/");
  const lower = segment.toLowerCase();
  if (segment === lower || !Object.hasOwn(networks, lower)) return undefined;
  return ["", lower, ...rest].join("/");
};

export const middleware = (request: NextRequest) => {
  const pathname = canonicalNetworkPath(request.nextUrl.pathname);
  if (pathname === undefined) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.redirect(url, 308);
};

export const config = {
  matcher: "/((?!_next|api|.*\\..*).*)",
};
