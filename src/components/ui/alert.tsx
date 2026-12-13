import { AlertTriangle, Info, OctagonAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Kind = "info" | "warning" | "error";

const styles: Record<Kind, { box: string; Icon: typeof Info; label: string }> = {
  info: { box: "border-sea-700 bg-surface-alt text-ink", Icon: Info, label: "Information" },
  warning: {
    box: "border-warning-text bg-white text-warning-text",
    Icon: AlertTriangle,
    label: "Attention",
  },
  error: { box: "border-danger bg-white text-danger", Icon: OctagonAlert, label: "Erreur" },
};

/** Message : icône + libellé + texte (jamais la couleur seule). */
export function Alert({
  kind = "info",
  title,
  children,
  className,
  ...aria
}: {
  kind?: Kind;
  title?: string;
  children: ReactNode;
  className?: string;
  role?: "alert" | "status";
  id?: string;
  tabIndex?: number;
}) {
  const { box, Icon, label } = styles[kind];
  return (
    <div
      className={cn("flex gap-3 rounded-md border-l-4 p-4", box, className)}
      {...aria}
    >
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0" />
      <div className="min-w-0">
        <p className="font-bold">
          <span className="sr-only">{label} : </span>
          {title}
        </p>
        <div className={cn(title && "mt-1", "text-ink")}>{children}</div>
      </div>
    </div>
  );
}
