"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useContext } from "react";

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

export function CloseOnNavigate() { return null; }
