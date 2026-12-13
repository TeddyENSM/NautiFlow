"use client";

import { Search, Ship } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { ClearDemoDataButton } from "@/components/forms/clear-demo-data-button";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button, LinkButton } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TextField } from "@/components/ui/field";
import { exampleReference } from "@/content/demo-data";
import { flexibilityOptions, formMessages, statusLabels } from "@/content/form-options";
import { demandeTransfert, suivi } from "@/content/site-content";
import { normalizeReference } from "@/lib/reference";
import { loadDemoRequests } from "@/lib/storage/demo-storage";
import { formatDate, labelOf } from "./format";
import { trackingLabels as t } from "./labels";
import {
  getLocalRequestsServerSnapshot,
  getLocalRequestsSnapshot,
  notifyLocalRequests,
  subscribeLocalRequests,
} from "./local-requests-store";
import { findTrackingRecord } from "./records";
import { TrackingTimeline } from "./tracking-timeline";

/** Recherche d'une référence (démo ou demande simulée locale) et frise d'avancement. L'URL (`?ref=`) fait foi. */
export function TrackingLookup() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlRef = normalizeReference(searchParams.get("ref") ?? "");

  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const [error, setError] = useState<string | undefined>();

  const rawLocal = useSyncExternalStore(subscribeLocalRequests, getLocalRequestsSnapshot, getLocalRequestsServerSnapshot);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- rawLocal est la clé d'invalidation du stockage.
  const stored = useMemo(() => loadDemoRequests(), [rawLocal]);
  const record = urlRef ? findTrackingRecord(urlRef, stored) : undefined;

  const focusResult = useRef(false);
  useEffect(() => {
    if (focusResult.current && record) {
      focusResult.current = false;
      resultRef.current?.focus();
    }
  }, [urlRef, record]);

  const go = (reference: string) => {
    const next = normalizeReference(reference);
    if (!next) {
      setError(t.emptyError);
      inputRef.current?.focus();
      return;
    }
    setError(undefined);
    if (next === urlRef) {
      resultRef.current?.focus();
      return;
    }
    focusResult.current = true;
    router.replace(`/suivi?ref=${encodeURIComponent(next)}`, { scroll: false });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    go(inputRef.current?.value ?? "");
  };

  const onExample = () => {
    if (inputRef.current) inputRef.current.value = exampleReference;
    go(exampleReference);
  };

  return (
    <div className="grid gap-8">
      <Card className="p-6 md:p-8">
        <form key={urlRef} onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
          <TextField
            ref={inputRef}
            id="reference"
            label={suivi.inputLabel}
            hint={suivi.inputHelp}
            error={error}
            defaultValue={urlRef}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            className="sm:min-w-0"
          />
          <div className="flex flex-wrap gap-3">
            <Button type="submit">
              <Search aria-hidden className="size-4" />
              {suivi.submitLabel}
            </Button>
            <Button type="button" variant="secondary" onClick={onExample}>
              <Ship aria-hidden className="size-4" />
              {suivi.exampleLabel}
            </Button>
          </div>
        </form>
      </Card>

      {urlRef && !record ? (
        <div className="grid gap-4">
          <Alert kind="info" title={t.notFoundTitle} role="status">
            {suivi.notFound}
          </Alert>
          <div>
            <LinkButton href="/demande-transfert" variant="secondary">
              {t.newRequest}
            </LinkButton>
          </div>
        </div>
      ) : null}

      {record ? (
        <Card className="grid gap-8 p-6 md:p-8" aria-labelledby="mission-titre" role="region">
          <header className="grid gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="mission-titre"
                ref={resultRef}
                tabIndex={-1}
                className="font-display text-2xl font-medium outline-offset-4 md:text-3xl"
              >
                {t.resultTitle} <span className="font-sans text-xl font-bold tabular-nums md:text-2xl">{record.reference}</span>
              </h2>
              {record.source === "example" ? <Badge tone="warning">{suivi.exampleBadge}</Badge> : null}
            </div>
            <p className="text-lg">
              {record.status === "cancelled" ? (
                <strong>{statusLabels.cancelled}</strong>
              ) : (
                <>
                  {t.currentStepPrefix} : <strong>{statusLabels[record.status]}</strong>
                </>
              )}
            </p>
            <p className="text-sm text-muted">
              {record.source === "local" ? formMessages.simulationAfter : record.note ?? ""}
            </p>
          </header>

          {record.status === "cancelled" ? (
            <Alert kind="warning" title={t.cancelledTitle}>
              {t.cancelledText}
            </Alert>
          ) : (
            <TrackingTimeline status={record.status} />
          )}

          <section aria-labelledby="mission-resume">
            <h3 id="mission-resume" className="mb-4 font-display text-xl font-medium">
              {t.summaryTitle}
            </h3>
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {record.customer ? <Item label={t.fields.customer} value={record.customer} /> : null}
              <Item label={t.fields.boat} value={record.boat} />
              <Item label={t.fields.route} value={`${record.departurePort} → ${record.arrivalPort}`} />
              <Item label={t.fields.method} value={record.methodLabel} />
              <Item
                label={t.fields.requestedDate}
                value={`${formatDate(record.requestedDate)}${record.flexibility ? ` (${labelOf(flexibilityOptions, record.flexibility).toLowerCase()})` : ""}`}
              />
              <Item label={t.fields.createdAt} value={formatDate(record.createdAt)} />
            </dl>
          </section>
        </Card>
      ) : null}

      <div className="flex flex-wrap items-start gap-4 border-t border-sea-700/15 pt-6">
        <ClearDemoDataButton variant="ghost" onCleared={notifyLocalRequests} />
        <LinkButton href="/demande-transfert" variant="secondary">
          {demandeTransfert.title}
        </LinkButton>
      </div>
    </div>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-bold uppercase tracking-[0.08em] text-muted">{label}</dt>
      <dd className="mt-1 font-bold">{value}</dd>
    </div>
  );
}
