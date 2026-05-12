"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function AdminRightDrawer({
  open,
  onClose,
  title,
  headerAside,
  children,
  footer,
  className,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  headerAside?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] animate-in fade-in duration-200"
        aria-label="Close panel"
        onClick={onClose}
      />
      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-full max-w-[440px] flex-col border-l border-slate-200 bg-white shadow-2xl animate-in slide-in-from-right duration-200",
          className
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-drawer-title"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="min-w-0 flex-1">
            <h2 id="admin-drawer-title" className="text-lg font-bold text-[#0a1628]">
              {title}
            </h2>
            {headerAside ? <div className="mt-2">{headerAside}</div> : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#0052FF] transition hover:bg-sky-50 hover:text-[#0047e0]"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer ? (
          <div className="border-t border-slate-100 bg-slate-50/80 px-5 py-4">{footer}</div>
        ) : null}
      </aside>
    </>
  );
}
