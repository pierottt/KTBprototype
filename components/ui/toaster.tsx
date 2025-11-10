"use client";

import { ToastProvider as RadixToastProvider } from "@/components/ui/toast";
import {
  Toast,
  ToastDescription,
  ToastIcon,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast";
import { useToast } from "@/components/ui/use-toast";

export function Toaster() {
  const { toasts } = useToast();
  return (
    <RadixToastProvider swipeDirection="right">
      <ToastViewport />
      {toasts.map((toast) => (
        <Toast key={toast.id} open>
          <ToastTitle>
            <ToastIcon type={toast.type} />
            {toast.title ?? "Action completed"}
          </ToastTitle>
          {toast.description && <ToastDescription>{toast.description}</ToastDescription>}
        </Toast>
      ))}
    </RadixToastProvider>
  );
}

export { useToast } from "@/components/ui/use-toast";
