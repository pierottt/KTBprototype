import Link from "next/link";
import { Heart, PiggyBank, MessageCircle, Wallet, Home,FileText } from "lucide-react";

const tabs = [
  { href: "/", label: "Home", icon: Home },
  { href: "/family", label: "Family", icon: Heart },
  { href: "/savings", label: "Pocket", icon: PiggyBank },
  { href: "/edocuments", label: "E-Docs", icon: FileText},
  { href: "/chat", label: "Chat", icon: MessageCircle },
];

export function Footer() {
  return (
    <footer className="sticky bottom-0 z-30 w-full border-t border-slate-200 bg-white">
      <nav className="mx-auto flex w-full max-w-md items-center justify-between px-2 py-2">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className="flex flex-1 flex-col items-center gap-1 rounded-xl px-2 py-1 text-sm font-semibold text-slate-500 transition hover:bg-slate-50"
          >
            <tab.icon className="h-5 w-5" />
            {tab.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
