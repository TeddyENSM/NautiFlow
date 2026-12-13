import { ProcessDiagram } from "@/components/brand";
import type { ProcessStep } from "@/content/types";

export function ProcessSteps({
  steps,
  tone = "light",
}: {
  steps: readonly ProcessStep[];
  tone?: "light" | "dark";
}) {
  return (
    <ProcessDiagram
      tone={tone}
      steps={steps.map((s) => ({ title: s.title, description: s.text }))}
    />
  );
}
