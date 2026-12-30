"use client";

import { useEffect } from "react";

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

function runSuspiciousFingerprintCheck() {
  // Only execute when Netlify Edge flagged this session as suspicious (mw_chk=1).
  // Normal users never run any fingerprinting code (0ms overhead).
  if (typeof document === "undefined" || !document.cookie.includes("mw_chk=1")) {
    return;
  }

  const runCheck = () => {
    try {
      let score = 0;
      const win = window as unknown as Record<string, unknown>;

      if (navigator.webdriver === true) score += 2;
      if (
        "__playwright" in win ||
        "__pw_manual" in win ||
        "_phantom" in win ||
        "callPhantom" in win ||
        "__nightmare" in win ||
        "domAutomation" in win ||
        "domAutomationController" in win
      ) {
        score += 2;
      }
      if (!navigator.languages || navigator.languages.length === 0) {
        score += 1;
      }
      if (/HeadlessChrome|PhantomJS|Puppeteer|Playwright/i.test(navigator.userAgent)) {
        score += 2;
      }

      // Lightweight passive canvas entropy check (suspicious traffic only)
      const canvas = document.createElement("canvas");
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        score += 1;
      } else {
        ctx.fillStyle = "#f5a623";
        ctx.fillRect(0, 0, 16, 16);
        const dataUrl = canvas.toDataURL();
        if (!dataUrl || dataUrl.length < 30) score += 1;
      }

      // Clear check cookie so it doesn't re-run unnecessarily
      document.cookie = "mw_chk=; Path=/; Max-Age=0; SameSite=Lax";

      if (score >= 2) {
        document.cookie = "mw_fp_blk=1; Path=/; Max-Age=900; SameSite=Lax";
      }
    } catch {
      // Fail open so normal users are never impacted
    }
  };

  if ("requestIdleCallback" in window) {
    (window as Window & { requestIdleCallback: (cb: () => void) => number }).requestIdleCallback(runCheck);
  } else {
    setTimeout(runCheck, 300);
  }
}

export default function ContentProtection() {
  useEffect(() => {
    runSuspiciousFingerprintCheck();

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
    };

    const handleSelectStart = (e: Event) => {
      if (!isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key?.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      // Block F12
      if (key === "f12" || e.keyCode === 123) {
        e.preventDefault();
        return;
      }

      // Block Ctrl+Shift+I/J/C (and Mac Cmd+Option+I/J/C)
      if (
        ctrlOrMeta &&
        (e.shiftKey || e.altKey) &&
        (key === "i" || key === "j" || key === "c")
      ) {
        e.preventDefault();
        return;
      }

      // Block Ctrl+U (and Mac Cmd+U / Cmd+Option+U)
      if (ctrlOrMeta && key === "u") {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("dragstart", handleDragStart);
    document.addEventListener("selectstart", handleSelectStart);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("dragstart", handleDragStart);
      document.removeEventListener("selectstart", handleSelectStart);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
}
