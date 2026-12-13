"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { pages } from "@/content/site-content";
import { clearAllDemoData } from "@/lib/storage/demo-storage";

/** Efface brouillon (sessionStorage) et demandes simulées (localStorage) de cet appareil. */
export function ClearDemoDataButton({
  onCleared,
  variant = "secondary",
}: {
  onCleared?: () => void;
  variant?: "secondary" | "ghost";
}) {
  const [done, setDone] = useState(false);
  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        variant={variant}
        onClick={() => {
          clearAllDemoData();
          setDone(true);
          onCleared?.();
        }}
      >
        <Trash2 aria-hidden className="size-4" />
        {pages.demandeTransfert.clearLabel}
      </Button>
      <p role="status" className="text-sm text-muted">
        {done ? pages.demandeTransfert.clearDone : ""}
      </p>
    </div>
  );
}
