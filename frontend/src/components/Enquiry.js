"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useLayoutEffect } from "react";

// Booking is a page (/book), not a popup. `useEnquire()` returns a function that goes there with a head start.
const EnquiryContext = createContext(() => {});
export const useEnquire = () => useContext(EnquiryContext);

const bookHref = ({ train, goal, town, service, feeling } = {}) => {
  const query = new URLSearchParams(Object.entries({ train, goal, town, service, feeling }).filter(([, v]) => v)).toString();
  return query ? `/book?${query}` : "/book";
};

export function EnquiryProvider({ children }) {
  const router = useRouter();
  return <EnquiryContext.Provider value={(preset) => router.push(bookHref(preset))}>{children}</EnquiryContext.Provider>;
}

// A real link to the booking page.
export function EnquireButton({ children, className = "btn btn-primary", train, goal, town, service, feeling, ...rest }) {
  return <Link href={bookHref({ train, goal, town, service, feeling })} className={className} {...rest}>{children}</Link>;
}

// Every new page opens at the top, whatever the scroll position was on the page before.
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;
export function CloseOnNavigate() {
  const pathname = usePathname();
  useIso(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const t = setTimeout(() => window.scrollTo({ top: 0, left: 0, behavior: "instant" }), 60); // after the new page's stack has measured itself
    return () => clearTimeout(t);
  }, [pathname]);
  // A link to the page you are already on (footer, header, logo) glides back to the top instead of doing nothing.
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      const u = new URL(a.href, window.location.href);
      if (u.origin === window.location.origin && u.pathname === window.location.pathname && !u.hash && u.search === window.location.search) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
