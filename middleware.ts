import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
      console.log("Middleware triggered:", request.nextUrl.pathname);
  const token = request.cookies.get("token")?.value;
  const isAuth = !!token;

  const protectedPaths = ["/tasks", "/dashboard", "/profile"];
  const isProtected = protectedPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  );

  if (isProtected && !isAuth) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/tasks/:path*", "/dashboard/:path*", "/profile/:path*"],
};
