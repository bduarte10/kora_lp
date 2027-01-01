"use client";

import { site, whatsappLink } from "@/content/site";
import { pushEvent } from "@/lib/gtm";
import { cn } from "@/lib/utils";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noreferrer"
      onClick={() => pushEvent({ event: "whatsapp_click", label: "WhatsApp", location: "fab" })}
      aria-label={`Conversar com ${site.name} no WhatsApp`}
      className={cn(
        "glass-bar fixed right-5 bottom-5 z-30 inline-flex min-h-12 items-center gap-2.5 rounded-full px-5 text-sm font-medium text-foreground transition-all duration-300",
        "hover:border-white/[0.2] hover:bg-surface-elev",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <MessageCircle size={17} className="text-copper-light" aria-hidden />
      <span>WhatsApp</span>
    </a>
  );
}
