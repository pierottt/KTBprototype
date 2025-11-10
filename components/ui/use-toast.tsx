"use client";

// Shadcn toast primitives
import * as React from "react";

const TOAST_LIMIT = 5;
const TOAST_REMOVE_DELAY = 1000000;

const ToastContext = React.createContext<
  ReturnType<typeof useToastInternal>
>({
  toasts: [],
  toast: () => "",
  dismiss: () => {},
});
ToastContext.displayName = "ToastContext";

let count = 0;
function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER;
  return count.toString();
}

function useToastInternal() {
  const [toasts, setToasts] = React.useState<Toast[]>([]);

  const toast = React.useCallback(
    (props: ToastProps) => {
      const id = genId();
      setToasts((current) => {
        const withToast = [
          ...current,
          {
            ...props,
            id,
          },
        ];
        return withToast.slice(-TOAST_LIMIT);
      });
      return id;
    },
    [setToasts]
  );

  const dismiss = React.useCallback((id?: string) => {
    setToasts((current) =>
      current.map((item) =>
        item.id === id || id === undefined ? { ...item, open: false } : item
      )
    );
    setTimeout(() => {
      setToasts((current) =>
        current.filter((toast) => (id ? toast.id !== id : toast.open !== false))
      );
    }, TOAST_REMOVE_DELAY);
  }, []);

  return {
    toasts,
    toast,
    dismiss,
  };
}

export type ToastProps = {
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  type?: "default" | "destructive";
};

export type Toast = ToastProps & {
  id: string;
  open?: boolean;
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const value = useToastInternal();
  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
