"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function useAnalytics() {
  const pathname = usePathname();
  const reportedPath = useRef<string | null>(null);

  useEffect(() => {
    // Avoid double reporting in development React StrictMode
    if (reportedPath.current === pathname) return;
    reportedPath.current = pathname;

    const recordPageView = async () => {
      try {
        await fetch("/api/analytics/view", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            path: pathname,
            referrer: document.referrer || null,
            userAgent: navigator.userAgent,
          }),
        });
      } catch (err) {
        console.error("Failed to log page view analytics:", err);
      }
    };

    recordPageView();
  }, [pathname]);

  const trackEvent = async (
    type: "download" | "project_view" | "lead_submit"
  ) => {
    try {
      await fetch("/api/analytics/event", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ event: type }),
      });
    } catch (err) {
      console.error("Failed to track analytics event:", err);
    }
  };

  return { trackEvent };
}
