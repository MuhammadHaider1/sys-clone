"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import chrome from "@/content/chrome.json";
import {
  bindChromeInteractions,
  bindPageInteractions,
} from "@/lib/site-interactions";

export function SiteHeader() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: chrome.header }} />
      <div dangerouslySetInnerHTML={{ __html: chrome.mobile }} />
    </>
  );
}

export function SiteFooter() {
  return <div dangerouslySetInnerHTML={{ __html: chrome.footer }} />;
}

export function SiteChat() {
  return <div dangerouslySetInnerHTML={{ __html: chrome.chatAndTop }} />;
}

export function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => bindChromeInteractions(), []);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const t = window.setTimeout(() => {
      cleanup = bindPageInteractions() || undefined;
    }, 0);
    return () => {
      window.clearTimeout(t);
      cleanup?.();
    };
  }, [pathname]);

  return null;
}
