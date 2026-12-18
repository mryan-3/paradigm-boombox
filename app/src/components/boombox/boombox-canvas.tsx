"use client";

import dynamic from "next/dynamic";

// Three.js only runs in the browser, and it's heavy, so it loads after the page.
const BoomboxCanvas = dynamic(() => import("./boombox-stage"), {
  ssr: false,
  loading: () => <div className="aspect-video w-full" aria-hidden />,
});

export default BoomboxCanvas;
