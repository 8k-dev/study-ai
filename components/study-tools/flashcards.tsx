"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Layers,
  RotateCcw,
  Shuffle,
  Sparkles,
  ThumbsUp,
  TimerReset,
  Trophy,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ToolDemoNotice } from "@/components/study-tools/tool-demo-notice";
import { demoFlashcards } from "@/lib/demo-data";
import { cn } from "@/lib/utils";
import type { Flashcard } from "@/types";

type Outcome = "known" | "review";

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

const categories = Array.from(new Set(demoFlashcards.map((card) => card.category)));
const cardMap = new Map<string, Flashcard>(demoFlashcards.map((card) => [card.id, card]));

function cardsFor(deck: string) {
  return deck === "All cards"
    ? demoFlashcards
    : demoFlashcards.filter((card) => card.category === deck);
}

function DeckSession({ deck }: { deck: string }) {
  const initialIds = useMemo(() => cardsFor(deck).map((card) => card.id), [deck]);
  const [order, setOrder] = useState<string[]>(initialIds);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [outcomes, setOutcomes] = useState<Record<string, Outcome>>({});
  const [finished, setFinished] = useState(false);

  const current = order[index] ? cardMap.get(order[index]) : undefined;
  const answered = Object.keys(outcomes).length;
  const known = Object.values(outcomes).filter((value) => value === "known").length;
  const review = answered - known;
  const progress = order.length ? (answered / order.length) * 100 : 0;

  const restart = useCallback(
    (shouldShuffle: boolean) => {
      setOrder(shouldShuffle ? shuffle(initialIds) : initialIds);
      setIndex(0);
      setFlipped(false);
      setOutcomes({});
      setFinished(false);
    },
    [initialIds],
  );

  const go = useCallback(
    (direction: 1 | -1) => {
      setIndex((value) => {
        const next = value + direction;
        if (next < 0 || next >= order.length) return value;
        return next;
      });
      setFlipped(false);
    },
    [order.length],
  );

  function mark(outcome: Outcome) {
    if (!current) return;
    setOutcomes((existing) => ({ ...existing, [current.id]: outcome }));
    setFlipped(false);
    if (index + 1 >= order.length) {
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (finished) return;
      if (event.code === "Space") {
        event.preventDefault();
        setFlipped((value) => !value);
      }
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finished, go]);

  return (
    <div className="min-w-0 space-y-4">
      <Card>
        <CardContent className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[13.5px] font-semibold">{deck}</p>
              <p className="mt-0.5 text-[10.5px] text-muted-foreground">
                {finished
                  ? "Session complete"
                  : `Card ${Math.min(index + 1, order.length)} of ${order.length}`}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => restart(true)}
                aria-label="Shuffle this deck"
              >
                <Shuffle className="size-3.5" aria-hidden="true" />
                Shuffle
              </Button>
              <Button variant="ghost" size="sm" onClick={() => restart(false)}>
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Restart
              </Button>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-[10.5px] text-muted-foreground">
              <span>
                {answered} reviewed · {known} known · {review} to revisit
              </span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="mt-1.5 h-1.5" label="Deck progress" />
          </div>
        </CardContent>
      </Card>

      {order.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center text-[12px] text-muted-foreground">
            No cards in this deck yet.
          </CardContent>
        </Card>
      ) : finished ? (
        <Card className="overflow-hidden">
          <CardContent className="flex flex-col items-center px-6 py-14 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-success-soft text-success">
              <Trophy className="size-7" aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-[22px] font-bold tracking-[-0.03em]">
              Deck complete
            </h2>
            <p className="mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-muted-foreground">
              You reviewed all {order.length} cards. Revisit the ones you marked
              for review, or shuffle and go again.
            </p>

            <div className="mt-6 grid w-full max-w-sm grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-border bg-background/60 p-3">
                <p className="font-display text-[20px] font-bold">{order.length}</p>
                <p className="text-[10px] text-muted-foreground">Reviewed</p>
              </div>
              <div className="rounded-xl border border-success/20 bg-success-soft p-3">
                <p className="font-display text-[20px] font-bold text-success">{known}</p>
                <p className="text-[10px] text-success/80">Known</p>
              </div>
              <div className="rounded-xl border border-warning/20 bg-warning-soft p-3">
                <p className="font-display text-[20px] font-bold text-warning">{review}</p>
                <p className="text-[10px] text-warning/80">To revisit</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Button onClick={() => restart(true)}>
                <Shuffle className="size-4" aria-hidden="true" />
                Shuffle &amp; repeat
              </Button>
              <Button variant="outline" onClick={() => restart(false)}>
                <RotateCcw className="size-4" aria-hidden="true" />
                Review in order
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : current ? (
        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <Badge variant="outline">{current.category}</Badge>
            <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
              <Sparkles className="size-3" aria-hidden="true" />
              Press Space to flip · ← → to move
            </span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((value) => !value)}
            aria-label={flipped ? "Show question" : "Show answer"}
            className="relative block min-h-[340px] w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:min-h-[400px]"
            style={{ perspective: "1600px" }}
          >
            <div
              className="relative h-full min-h-[340px] w-full transition-transform duration-500 ease-out sm:min-h-[400px]"
              style={{
                transformStyle: "preserve-3d",
                transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              <div
                className="absolute inset-0 flex flex-col rounded-[26px] border border-border bg-gradient-to-br from-card via-card to-primary-soft/40 p-6 shadow-soft sm:p-8"
                style={{ backfaceVisibility: "hidden" }}
                aria-hidden={flipped}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-[10px] font-semibold text-primary">
                    Question
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {index + 1} / {order.length}
                  </span>
                </div>
                <p className="mt-6 flex-1 text-balance font-display text-[20px] font-semibold leading-snug tracking-[-0.02em] sm:text-[24px]">
                  {current.question}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
                  <TimerReset className="size-3.5" aria-hidden="true" />
                  Tap the card to reveal the answer
                </span>
              </div>

              <div
                className="absolute inset-0 flex flex-col overflow-y-auto rounded-[26px] border border-primary/20 bg-gradient-to-br from-primary-soft via-card to-card p-6 shadow-soft sm:p-8"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                aria-hidden={!flipped}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-1 text-[10px] font-semibold text-primary shadow-soft">
                    Answer
                  </span>
                  <span className="text-[10px] text-muted-foreground">{current.category}</span>
                </div>
                <p className="mt-6 flex-1 text-pretty text-[15px] leading-[1.75] text-foreground sm:text-[16.5px]">
                  {current.answer}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] font-medium text-primary">
                  <Check className="size-3.5" aria-hidden="true" />
                  How did that feel? Mark it below.
                </span>
              </div>
            </div>
          </button>

          <div className="mt-3 flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => go(-1)}
              disabled={index === 0}
              aria-label="Previous card"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setFlipped((value) => !value)}
            >
              {flipped ? "Hide answer" : "Reveal answer"}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => go(1)}
              disabled={index + 1 >= order.length}
              aria-label="Next card"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              onClick={() => mark("review")}
              className="border-warning/25 text-warning hover:bg-warning-soft"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Still learning
            </Button>
            <Button
              onClick={() => mark("known")}
              className="bg-success text-white shadow-none hover:bg-success/90"
            >
              <ThumbsUp className="size-4" aria-hidden="true" />
              I knew it
            </Button>
          </div>

          <p className="mt-3 text-center text-[10px] text-muted-foreground">
            {outcomes[current.id]
              ? `Marked as ${outcomes[current.id] === "known" ? "known" : "still learning"}`
              : "Your progress saves for this session only."}
          </p>
        </div>
      ) : null}
    </div>
  );
}

export function Flashcards() {
  const [deck, setDeck] = useState("Cell Biology");

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[280px_minmax(0,1fr)]">
      <Card className="xl:sticky xl:top-[88px]">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Layers className="size-4 text-primary" aria-hidden="true" />
            Your decks
          </CardTitle>
          <CardDescription>Sample decks for this demo.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-1.5">
          {["All cards", ...categories].map((category) => {
            const count = cardsFor(category).length;
            const selected = deck === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setDeck(category)}
                aria-pressed={selected}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors",
                  selected
                    ? "border-primary/25 bg-primary-soft"
                    : "border-transparent hover:bg-muted",
                )}
              >
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-lg text-[11px] font-bold",
                    selected ? "bg-card text-primary" : "bg-muted text-muted-foreground",
                  )}
                >
                  {count}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block truncate text-[12px] font-semibold",
                      selected ? "text-primary" : "text-foreground",
                    )}
                  >
                    {category}
                  </span>
                  <span className="block text-[10px] text-muted-foreground">
                    {count} card{count === 1 ? "" : "s"}
                  </span>
                </span>
                {selected ? <Check className="size-3.5 text-primary" aria-hidden="true" /> : null}
              </button>
            );
          })}

          <div className="pt-2">
            <ToolDemoNotice>
              This deck review is a demo. Cards are pre-written and your results
              stay in this browser session.
            </ToolDemoNotice>
          </div>
        </CardContent>
      </Card>

      <DeckSession key={deck} deck={deck} />
    </div>
  );
}
