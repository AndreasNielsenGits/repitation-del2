import { cookies } from "next/headers"
import { NextResponse } from "next/server";

export default async function middleware(request){
    const cookieStore = await cookies();
    const tokenCookie = cookieStore.get("id_token");

    if (!tokenCookie) return NextResponse.redirect(new URL("/login", request.url));

    if (request.nextUrl.pathname === "/kalender/deltagerliste") {
        if (cookieStore.get("ld_token").value !== "instructor") return NextResponse.redirect(new URL("/kalender", request.url));
    }
}

export const config = {
    matcher: ["/kalender/:path*"]
}