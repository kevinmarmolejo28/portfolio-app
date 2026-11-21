import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";

// Technology chip: muted, monospace; used in Skills and Projects.
export function TechBadge({ children }: { children: ReactNode }) {
  return (
    <Badge variant="muted" className="font-mono text-[0.78rem]">
      {children}
    </Badge>
  );
}
