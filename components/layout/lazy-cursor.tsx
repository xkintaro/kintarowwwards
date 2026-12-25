"use client";

import dynamic from "next/dynamic";

// Next.js ships the root not-found's client code with every page, so load the
// cursor (and framer-motion with it) only when the 404 page is really shown.
export const LazyCursor = dynamic(() => import("./standalone-cursor"), { ssr: false });
