import { LinkButton } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export function CtaBand({
  title,
  cta,
  note,
}: {
  title: string;
  cta: { label: string; href: string };
  note?: string;
}) {
  return (
    <Section tone="dark" className="py-14 md:py-20">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-medium leading-tight md:text-4xl">{title}</h2>
          {note ? <p className="mt-3 text-surface/80">{note}</p> : null}
        </div>
        <LinkButton href={cta.href}>{cta.label}</LinkButton>
      </div>
    </Section>
  );
}
