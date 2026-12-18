"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import Wizard from "./Wizard";
import Icon from "./Icon";

const EnquiryContext = createContext(() => {});
export const useEnquire = () => useContext(EnquiryContext);

export function EnquiryProvider({ children }) {
  const dialog = useRef(null);
  const [preset, setPreset] = useState(null);
  const [session, setSession] = useState(0);

  const open = (next) => {
    // Answers are kept when the dialog is reopened from the same context.
    if (JSON.stringify(next) !== JSON.stringify(preset)) {
      setPreset(next);
      setSession((s) => s + 1);
    }
    dialog.current.showModal();
  };

  return (
    <EnquiryContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className="enquiry-dialog"
        aria-label="Enquiry"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <div className="enquiry-dialog-inner">
          <button type="button" className="dialog-close" onClick={() => dialog.current.close()} aria-label="Close enquiry">
            <Icon name="close" />
          </button>
          {preset && <Wizard key={session} {...preset} layout="dialog" autoFocus onNavigate={() => dialog.current.close()} />}
        </div>
      </dialog>
    </EnquiryContext.Provider>
  );
}

// A real link (works without JavaScript, crawlable) that opens the dialog when it can.
export function EnquireButton({ children, className = "btn btn-primary", train, goal, town, service, feeling, onClick, ...rest }) {
  const open = useContext(EnquiryContext);
  const query = new URLSearchParams(Object.entries({ train, goal, town, service }).filter(([, v]) => v)).toString();
  return (
    <Link
      href={query ? `/book?${query}` : "/book"}
      className={className}
      {...rest}
      onClick={(e) => {
        onClick?.();
        if (e.metaKey || e.ctrlKey || e.shiftKey || window.location.pathname === "/book") return;
        e.preventDefault();
        open({ train, goal, town, service, feeling });
      }}
    >
      {children}
    </Link>
  );
}

export function CloseOnNavigate() {
  const pathname = usePathname();
  useEffect(() => {
    document.querySelectorAll("dialog[open]").forEach((d) => d.close());
  }, [pathname]);
  return null;
}
