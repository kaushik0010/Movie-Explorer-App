import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(Request: NextRequest) {
    const {pathname} = Request.nextUrl;

    const authRoutes = ['/login', '/register'];

    const isMatching = (pathname: string, routes: string[]) => 
    routes.some((route) => pathname === route || pathname.startsWith(`${route}/`))
  
    const isAuthPage = isMatching(pathname, authRoutes);

    const token = await getToken({req: Request, secret: process.env.NEXTAUTH_SECRET});

    if(token && isAuthPage) {
      return NextResponse.redirect(new URL('/favorites', Request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/login',
        '/register',
        '/favorites',
        '/movies/movie/:path*'
    ]
}