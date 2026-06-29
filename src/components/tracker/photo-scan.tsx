"use client";

import { useEffect, useRef, useState } from "react";

import { Emoji } from "@/components/emoji";
import {
  foodById,
  recognizePhoto,
  type Recognition,
} from "@/lib/tracker-data";

/**
 * Gramo Vision: the user snaps or uploads a meal photo, the AI "recognizes"
 * the dish and estimates calories and protein from the foods it sees.
 */
export function PhotoScan({
  mealLabel,
  onLog,
}: {
  mealLabel: string;
  onLog: (foodIds: string[]) => void;
}) {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<Recognition | null>(null);
  const [logged, setLogged] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const urlRef = useRef<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    const url = URL.createObjectURL(file);
    urlRef.current = url;
    setPhotoUrl(url);
    setResult(null);
    setLogged(false);
    setScanning(true);

    const seed = file.name.length + file.size;
    if (timer.current) clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setResult(recognizePhoto(seed));
      setScanning(false);
    }, 1500);
    e.target.value = "";
  }

  function reset() {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
    setPhotoUrl(null);
    setResult(null);
    setScanning(false);
    setLogged(false);
  }

  return (
    <div className="flex flex-col gap-3">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={onFile}
        className="hidden"
      />

      {!photoUrl ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-input bg-muted/40 px-4 py-9 text-center transition hover:border-foreground hover:bg-muted active:scale-[0.99]"
        >
          <Emoji symbol="📷" className="text-3xl" />
          <span className="text-sm font-semibold text-foreground">
            Snap or upload a meal photo
          </span>
          <span className="text-xs text-muted-foreground">
            Gramo AI reads the plate and estimates the calories
          </span>
        </button>
      ) : (
        <>
          <div className="relative overflow-hidden rounded-xl border border-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoUrl}
              alt="Your meal"
              className="h-44 w-full object-cover"
            />
            {scanning ? (
              <>
                <div className="absolute inset-0 bg-foreground/15" />
                <div className="animate-scan absolute inset-x-0 h-0.5 bg-brand shadow-[0_0_14px_3px_var(--brand)]" />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-foreground/75 px-3 py-2 text-xs font-medium text-background">
                  <Emoji symbol="✨" className="animate-pulse-soft text-xs" />
                  Looking at your plate...
                </div>
              </>
            ) : null}
          </div>

          {result && !scanning ? (
            <div className="animate-entry flex flex-col gap-3">
              <div className="rounded-xl border border-border bg-card p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-foreground">
                    {result.name}
                  </span>
                  <span className="shrink-0 rounded-full bg-brand/15 px-2 py-0.5 text-[11px] font-semibold text-brand-strong">
                    {result.confidence}% match
                  </span>
                </div>
                <div className="mt-2 flex items-baseline gap-3">
                  <div>
                    <span className="text-2xl font-bold tabular-nums text-foreground">
                      {Math.round(result.calories)}
                    </span>
                    <span className="ml-1 text-xs text-muted-foreground">
                      kcal
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span className="font-semibold tabular-nums text-foreground">
                      {Math.round(result.protein)}g
                    </span>{" "}
                    protein
                  </div>
                </div>
                <ul className="mt-3 flex flex-col gap-1.5 border-t border-border pt-2.5">
                  {result.foodIds.map((id) => {
                    const f = foodById.get(id)!;
                    return (
                      <li
                        key={id}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="truncate text-foreground">{f.name}</span>
                        <span className="shrink-0 tabular-nums text-muted-foreground">
                          {f.protein}g · {f.calories} kcal
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {logged ? (
                <div className="flex items-center justify-center gap-2 rounded-lg bg-brand/15 py-2.5 text-sm font-semibold text-brand-strong">
                  <Emoji symbol="✅" className="text-sm" />
                  Added to {mealLabel}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onLog(result.foodIds);
                    setLogged(true);
                  }}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition hover:brightness-95 active:scale-[0.98]"
                >
                  <Emoji symbol="➕" className="text-xs" />
                  Log to {mealLabel}
                </button>
              )}
              <button
                type="button"
                onClick={reset}
                className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Try another photo
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
