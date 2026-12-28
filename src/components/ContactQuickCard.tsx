"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Props = {
  email?: string;
  phoneNumber?: string;
};

export default function ContactQuickCard({
  email = "contact@syetalabs.org",
  phoneNumber = "+94113613377",
}: Props) {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const options = [
    { href: "/contact", title: "Send a message", sub: "Tell us what you need" },
    { href: `mailto:${email}`, title: "Email", sub: email },
    { href: `tel:${phoneNumber}`, title: "Call", sub: phoneNumber },
  ];

  // The talent pages have forms where this button would cover the fields.
  if (pathname.startsWith("/talent")) return null;

  return (
    <div className="fixed right-5 bottom-5 z-50" ref={cardRef}>
      {open && (
        <div
          className="absolute right-0 bottom-14 w-64 rounded-lg border border-line bg-white p-2 shadow-xl"
          role="dialog"
          aria-label="Ways to reach us"
        >
          {options.map((o) => (
            <a
              key={o.title}
              href={o.href}
              className="block rounded-md px-3 py-2.5 hover:bg-paper-deep"
            >
              <span className="block text-sm font-medium text-ink">{o.title}</span>
              <span className="block text-xs text-ink-soft">{o.sub}</span>
            </a>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full bg-night px-4 py-2.5 text-sm font-medium text-white shadow-lg ring-1 ring-white/15 transition hover:bg-moss"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
        </svg>
        {open ? "Close" : "Contact us"}
      </button>
    </div>
  );
}
