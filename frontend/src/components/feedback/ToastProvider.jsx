import { createContext, useContext } from "react";
import { Toaster, toast as sonnerToast } from "sonner";

const ToastContext = createContext(null);

const toast = {
  success: (message, options) => sonnerToast.success(message, options),
  error: (message, options) => sonnerToast.error(message, options),
  warning: (message, options) => sonnerToast.warning(message, options),
  info: (message, options) => sonnerToast.info(message, options),
  loading: (message, options) => sonnerToast.loading(message, options),
  dismiss: (id) => sonnerToast.dismiss(id),
};

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside ToastProvider");
  }

  return context;
}

export default function ToastProvider({ children }) {
  return (
    <ToastContext.Provider value={toast}>
      {children}

      <Toaster
        position="top-right"
        richColors
        closeButton
        duration={3500}
        theme="system"
        toastOptions={{
          classNames: {
            toast: "jobsprint-toast",
          },
        }}
      />
    </ToastContext.Provider>
  );
}