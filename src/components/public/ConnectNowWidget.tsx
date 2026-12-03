"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, ExternalLink } from "lucide-react";

const DEFAULT_MESSAGE =
  "Hello EuroSwift, I would like to request roadside assistance.";

const WHATSAPP_NUMBER = "971558966404";

export function ConnectNowWidget({
  whatsappNumber,
}: {
  whatsappNumber?: string | null;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const cleanWa = (whatsappNumber || WHATSAPP_NUMBER)
    .replace(/[^0-9]/g, "")
    .replace(/^9710/, "971");

  const whatsappUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;
  const facebookUrl = `https://www.facebook.com/`;
  const instagramUrl = `https://www.instagram.com/`;

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event: MouseEvent | TouchEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 left-5 z-50 flex flex-col items-start gap-2.5"
    >
      {open && (
        <div
          id="connect-now-menu"
          role="menu"
          aria-label="Social and messaging channels"
          className="w-64 rounded-md border border-[#D0D7DE] bg-[#FFFFFF] p-2 shadow-lg"
        >
          <div className="px-2.5 py-1.5 border-b border-[#D0D7DE] mb-1.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0B2046]">
              Connect with EuroSwift
            </div>
            <div className="text-[11px] text-[#8A95A5]">
              Fast roadside support
            </div>
          </div>

          <a
            role="menuitem"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-[#0B2046] hover:bg-[#F4F6F9] hover:text-[#0072C6] transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white text-xs font-bold">
                WA
              </span>
              <span>WhatsApp</span>
            </span>
            <ExternalLink className="h-3.5 w-3.5 text-[#8A95A5]" />
          </a>

          <a
            role="menuitem"
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-[#0B2046] hover:bg-[#F4F6F9] hover:text-[#0072C6] transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1877F2] text-white text-xs font-bold">
                f
              </span>
              <span>Facebook</span>
            </span>
            <ExternalLink className="h-3.5 w-3.5 text-[#8A95A5]" />
          </a>

          <a
            role="menuitem"
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-semibold text-[#0B2046] hover:bg-[#F4F6F9] hover:text-[#0072C6] transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E4405F] text-white text-xs font-bold">
                IG
              </span>
              <span>Instagram</span>
            </span>
            <ExternalLink className="h-3.5 w-3.5 text-[#8A95A5]" />
          </a>
        </div>
      )}

      <button
        type="button"
        aria-expanded={open}
        aria-controls="connect-now-menu"
        aria-label={open ? "Close Connect Now menu" : "Open Connect Now menu"}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-full bg-[#0B2046] border-2 border-[#FF8000] px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-[#1D3D73] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8000]"
      >
        {open ? (
          <X className="h-4 w-4 text-[#FF8000]" />
        ) : (
          <MessageCircle className="h-4 w-4 text-[#FF8000]" />
        )}
        <span>Connect Now</span>
      </button>
    </div>
  );
}
