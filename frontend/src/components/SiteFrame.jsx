"use client";

import { usePathname } from "next/navigation";

/* The site's chrome (header, <main>, footer, mobile bar) around every page except the CMS's own /admin pages,
   which bring their own shell and <main> (AdminShell). */
export default function SiteFrame({ before, after, children }) {
    const path = usePathname() || "/";
    if (/^\/admin(\/|$)/.test(path)) return children;
    return (
        <>
            {before}
            <main id="main">{children}</main>
            {after}
        </>
    );
}
