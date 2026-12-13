import { Badge } from "@/components/ui/badge";
import { statusLabels } from "@/content/form-options";
import type { TransferStatusValue } from "@/content/types";

const tones = {
  submitted: "neutral",
  technicalReview: "neutral",
  providerSearch: "neutral",
  scheduled: "neutral",
  inProgress: "sea",
  completed: "sea",
  cancelled: "warning",
} as const;

/** Le statut est toujours écrit en toutes lettres : la couleur n'est qu'un renfort. */
export function StatusBadge({ status }: { status: TransferStatusValue }) {
  return <Badge tone={tones[status]}>{statusLabels[status]}</Badge>;
}
