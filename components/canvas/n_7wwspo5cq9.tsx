"use client";

import BuiltScatter from "@/components/originkit/ui/built-scatter/BuiltScatter";

// Built with OriginKit, scattered: each work appears in turn, grows a little while it rests, then fades away.
export default function BuiltZoomIn() {
  return <BuiltScatter zoom="in" minimal />;
}
