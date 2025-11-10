"use client";

import Link from "next/link";
import { MessageCircle, PhoneCall, ShieldCheck, Waves } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-md items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
            <Waves className="h-6 w-6" />
          </div>
          <div>
            <p className="text-base font-semibold text-slate-900">CloudPocket+</p>
            <p className="text-xs text-slate-500">Mobile companion</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/chat"
            className="flex items-center gap-1 rounded-2xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600"
          >
            <MessageCircle className="h-4 w-4" />
            Chat
          </Link>
          <Button asChild size="sm" className="gap-1 text-sm">
            <a href="tel:+6621110000">
              <PhoneCall className="h-4 w-4" />
              Call
            </a>
          </Button>
          <Button variant="outline" size="sm" className="text-sm">
            <ShieldCheck className="mr-1 h-4 w-4" />
            Tips
          </Button>
        </div>
      </div>
    </header>
  );
}
