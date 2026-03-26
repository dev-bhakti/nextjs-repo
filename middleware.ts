import { NextResponse } from 'next/server';

export function middleware(request) {
    const userCookie = request.cookies.get('user');
    const { pathname } = request.nextUrl;

    // Protected routes
    const adminRoutes = ['/admin'];
    const ownerRoutes = ['/owners'];
    const tenantRoutes = ['/appointments'];

    const isAdminRoute = adminRoutes.some(route => pathname.startsWith(route));
    const isOwnerRoute = ownerRoutes.some(route => pathname.startsWith(route));
    const isTenantRoute = tenantRoutes.some(route => pathname.startsWith(route));

    if (isAdminRoute || isOwnerRoute || isTenantRoute) {
        if (!userCookie) {
            return NextResponse.redirect(new URL('/login', request.url));
        }

        try {
            const user = JSON.parse(userCookie.value);

            if (isAdminRoute && user.role !== 'admin') {
                return NextResponse.redirect(new URL('/', request.url));
            }
            if (isOwnerRoute && user.role !== 'owner') {
                return NextResponse.redirect(new URL('/', request.url));
            }
            if (isTenantRoute && user.role !== 'tenant') {
                return NextResponse.redirect(new URL('/', request.url));
            }
        } catch {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    // Logging
    console.log(`[Middleware] ${request.method} ${pathname} at ${new Date().toISOString()}`);

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*', '/owners/:path*', '/appointments/:path*'],
};
