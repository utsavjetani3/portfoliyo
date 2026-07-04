"use client";

import { useEffect } from "react";
import { signOut } from "next-auth/react";

const LOCAL_STORAGE_KEY = "active_admin_tabs";
const SESSION_STORAGE_TAB_ID = "admin_tab_id";
const SESSION_STORAGE_JUST_LOGGED_IN = "just_logged_in";

export function AdminSessionTracker() {
  useEffect(() => {
    // Helper to generate a unique tab identifier
    const generateId = () => Math.random().toString(36).substring(2, 11);

    const getActiveTabs = (): string[] => {
      try {
        const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
      } catch {
        return [];
      }
    };

    const setActiveTabs = (tabs: string[]) => {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tabs));
      } catch (e) {
        console.error("Error writing to localStorage", e);
      }
    };

    let tabId = sessionStorage.getItem(SESSION_STORAGE_TAB_ID);
    const justLoggedIn = sessionStorage.getItem(SESSION_STORAGE_JUST_LOGGED_IN) === "true";
    let activeTabs = getActiveTabs();

    if (justLoggedIn) {
      // Clear the temporary login flag
      sessionStorage.removeItem(SESSION_STORAGE_JUST_LOGGED_IN);
      
      // Assign a new tab ID
      tabId = generateId();
      sessionStorage.setItem(SESSION_STORAGE_TAB_ID, tabId);
      
      // Register this tab in the active tabs list
      if (!activeTabs.includes(tabId)) {
        activeTabs.push(tabId);
        setActiveTabs(activeTabs);
      }
    } else if (tabId) {
      // User is in a tab that was already registered (page refresh / internal routing)
      // Ensure the tab is still registered in the active list
      if (!activeTabs.includes(tabId)) {
        activeTabs.push(tabId);
        setActiveTabs(activeTabs);
      }
    } else {
      // No tab ID, and didn't just log in (new tab/window opened directly)
      if (activeTabs.length > 0) {
        // Other admin panel tabs are currently open, so the session is still active.
        // We register this new tab.
        tabId = generateId();
        sessionStorage.setItem(SESSION_STORAGE_TAB_ID, tabId);
        activeTabs.push(tabId);
        setActiveTabs(activeTabs);
      } else {
        // No other admin panel tabs are active!
        // This indicates the user has closed all admin pages and is now accessing `/admin` anew.
        // We trigger an automatic sign out.
        console.log("No active admin tabs detected. Performing automatic logout.");
        signOut({ redirectTo: "/" });
      }
    }

    // Set up cleanup when this specific tab is closed or navigated away
    const handleUnload = () => {
      if (tabId) {
        const currentTabs = getActiveTabs();
        const updatedTabs = currentTabs.filter((id) => id !== tabId);
        setActiveTabs(updatedTabs);
      }
    };

    window.addEventListener("beforeunload", handleUnload);
    return () => {
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, []);

  return null;
}
