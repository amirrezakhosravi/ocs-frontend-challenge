import type { ReactNode } from "react";

type IconName = "home" | "phone" | "login" | "mail" | "pin" | "send" | "instagram" | "whatsapp" | "telegram";

const paths: Record<IconName, ReactNode> = {
  home: <><path d="m3.5 10 8.5-7 8.5 7" /><path d="M5.5 9.2v11h13v-11M9.5 20v-6h5v6" /></>,
  phone: <path d="M7.1 3.8 4.5 5.1c-.9.5-1.3 1.5-.9 2.5 2 5.4 6.4 9.8 11.8 11.8 1 .4 2 0 2.5-.9l1.3-2.6-4.1-2.1-1.6 1.7a15.4 15.4 0 0 1-5.5-5.5l1.7-1.6-2.6-4.6Z" />,
  login: <><path d="M13.5 4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5" /><path d="M3.5 12h11m-4-4 4 4-4 4" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.1" /></>,
  send: <path d="m3.5 11.5 16.8-7-6.2 15-3.4-6.1-7.2-1.9Zm7.2 1.9 9.6-8.9" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.7h.01" /></>,
  whatsapp: <><path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.6Z" /><path d="M9 8.3c.4 2.7 2 4.3 4.7 4.7l1.2-1.2 1.7.9c-.2 1.4-1.1 2.1-2.7 2.1-3.1-.5-5.5-2.9-6-6-.1-1.6.7-2.5 2.1-2.7l.9 1.7L9 8.3Z" /></>,
  telegram: <path d="m3 11.7 17-7-5.8 15-3.6-6.1L3 11.7Zm7.6 1.9L20 4.7" />,
};

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
