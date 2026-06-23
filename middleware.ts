import { auth } from "@/auth";

export default auth((req) => {
  const { nextUrl, auth: session } = req;
  const isAdminRoute = nextUrl.pathname.startsWith("/admin");
  const isLogin = nextUrl.pathname === "/admin/login";

  if (isAdminRoute && !isLogin && !session) {
    const loginUrl = new URL("/admin/login", nextUrl);
    loginUrl.searchParams.set("callbackUrl", nextUrl.pathname);
    return Response.redirect(loginUrl);
  }
});

export const config = {
  matcher: ["/admin/:path*"]
};
