"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppState } from "@/lib/store";
import { CheckCircle, AlertCircle, Info, X } from "lucide-react";

export function ToastContainer() {
  const { toasts, removeToast } = useAppState();

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          const isSuccess = toast.type === "success";
          const isError = toast.type === "error";

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              layout
              className="pointer-events-auto flex items-center justify-between gap-3 p-4 rounded-xl glass shadow-lg border"
              style={{
                borderColor: isSuccess
                  ? "rgba(34, 197, 94, 0.2)"
                  : isError
                  ? "rgba(239, 68, 68, 0.2)"
                  : "var(--border)",
              }}
            >
              <div className="flex items-center gap-3">
                {isSuccess && <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />}
                {isError && <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />}
                {!isSuccess && !isError && <Info className="w-5 h-5 text-indigo-500 shrink-0" />}
                
                <span className="text-sm font-medium text-foreground">{toast.message}</span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-muted-foreground hover:text-foreground transition-colors p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
