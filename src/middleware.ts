import { getSessionCookie } from "better-auth/cookies";
import { NextRequest, NextResponse } from "next/server";

const DASHBOARD_PATH = "/dashboard";
const LOGIN_PATH = "/";

export async function middleware(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);
  const { pathname } = request.nextUrl;
  const isLoggedIn = !!sessionCookie;

  const isDashboardPath = pathname.startsWith(DASHBOARD_PATH);

  if (isDashboardPath && !isLoggedIn) {
    return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  }

  if (pathname === LOGIN_PATH && isLoggedIn) {
    return NextResponse.redirect(new URL(DASHBOARD_PATH, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [`${DASHBOARD_PATH}/:path*`, LOGIN_PATH],
};
