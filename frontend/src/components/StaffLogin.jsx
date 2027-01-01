"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// The CMS entry point for staff (P1): back to the page they were on after signing in.
export default function StaffLogin({ className }) {
    const path = usePathname() || "/";
    const href = path.startsWith("/admin") ? "/admin/login" : `/admin/login?next=${encodeURIComponent(path)}`;
    return (
        <Link href={href} rel="nofollow" prefetch={false} className={className} data-visual-ignore>
            Staff login {/* cms-static: admin entry point */}
        </Link>
    );
}
