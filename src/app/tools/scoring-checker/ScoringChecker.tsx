"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  canAwardRally,
  checkBadmintonScore,
  defaultScoringFormat,
  parseScoringCheckerQuery,
  scoringCheckerQueryString,
  serviceCourtForScore,
  servingScore,
  type GameNumber,
  type ScoringCheckerQuery,
  type ScoringFormat,
  type ServingSide,
} from "@/lib/scoring-checker";

type CheckerState = ScoringCheckerQuery;

export function ScoringCheckerFallback() {
  return (
    <ScoringCheckerForm
      initial={{
        format: defaultScoringFormat(),
        game: 1,
        scoreA: 0,
        scoreB: 0,
        servingSide: null,
      }}
      syncUrl={false}
    />
  );
}

export function ScoringChecker() {
  const searchParams = useSearchParams();
  return (
    <ScoringCheckerForm
      initial={parseScoringCheckerQuery(searchParams)}
      syncUrl
    />
  );
}

function ScoringCheckerForm({
  initial,
  syncUrl,
}: {
  initial: CheckerState;
  syncUrl: boolean;
}) {
  const [format, setFormat] = useState<ScoringFormat>(initial.format);
  const [game, setGame] = useState<GameNumber>(initial.game);
  const [scoreA, setScoreA] = useState(initial.scoreA);
  const [scoreB, setScoreB] = useState(initial.scoreB);
  const [servingSide, setServingSide] = useState<ServingSide | null>(
    initial.servingSide
  );
  const [history, setHistory] = useState<CheckerState[]>([]);
  const [copied, setCopied] = useState(false);

  const result = useMemo(
    () => checkBadmintonScore({ format, game, scoreA, scoreB }),
    [format, game, scoreA, scoreB]
  );

  useEffect(() => {
    if (!syncUrl) return;
    const query = scoringCheckerQueryString({
      format,
      game,
      scoreA,
      scoreB,
      servingSide,
    });
    const next = `${window.location.pathname}?${query}`;
    if (`${window.location.pathname}${window.location.search}` !== next) {
      window.history.replaceState(null, "", next);
    }
  }, [syncUrl, format, game, scoreA, scoreB, servingSide]);

  function snapshot(): CheckerState {
    return { format, game, scoreA, scoreB, servingSide };
  }

  function restore(state: CheckerState) {
    setFormat(state.format);
    setGame(state.game);
    setScoreA(state.scoreA);
    setScoreB(state.scoreB);
    setServingSide(state.servingSide);
  }

  function remember() {
    setHistory((rows) => [...rows, snapshot()]);
  }

  function awardRally(winner: ServingSide) {
    if (!canAwardRally(format, scoreA, scoreB, winner)) return;
    remember();
    if (winner === "A") setScoreA(scoreA + 1);
    else setScoreB(scoreB + 1);
    setServingSide(winner);
  }

  function undo() {
    const previous = history[history.length - 1];
    if (!previous) return;
    setHistory((rows) => rows.slice(0, -1));
    restore(previous);
  }

  function resetScore() {
    remember();
    setScoreA(0);
    setScoreB(0);
  }

  async function copyLink() {
    const query = scoringCheckerQueryString({
      format,
      game,
      scoreA,
      scoreB,
      servingSide,
    });
    const url = `${window.location.origin}${window.location.pathname}?${query}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const courtHint =
    servingSide && result.ok && !result.gameOver
      ? `Side ${servingSide} is serving. The serving side's score is ${servingScore(servingSide, scoreA, scoreB)}, so the serve starts in the ${serviceCourtForScore(servingScore(servingSide, scoreA, scoreB))} service court.`
      : null;

  return (
    <div className="space-y-6">
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-[var(--text)]">
          Scoring format
        </legend>
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["21", "Games to 21"],
              ["15", "Games to 15"],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                remember();
                setFormat(value);
              }}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium ${
                format === value
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                  : "border-[color:var(--line)] text-[var(--color-muted)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="text-sm text-[var(--color-muted)]">
          Until 3 January 2027 the standard game is still to 21. From 4 January
          2027 the standard game is to 15. A club can still agree the other
          format in advance.
        </p>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-[var(--text)]">Game</legend>
        <div className="flex flex-wrap gap-2">
          {([1, 2, 3] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                remember();
                setGame(value);
              }}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium ${
                game === value
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                  : "border-[color:var(--line)] text-[var(--color-muted)]"
              }`}
            >
              Game {value}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <ScoreField
          label="Side A"
          value={scoreA}
          onChange={(value) => {
            remember();
            setScoreA(value);
          }}
        />
        <ScoreField
          label="Side B"
          value={scoreB}
          onChange={(value) => {
            remember();
            setScoreB(value);
          }}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => awardRally("A")}
          disabled={!canAwardRally(format, scoreA, scoreB, "A")}
          className="min-h-11 rounded-full border border-[color:var(--line)] px-3 py-1.5 text-sm font-medium text-[var(--text)] disabled:opacity-40"
        >
          Point to A
        </button>
        <button
          type="button"
          onClick={() => awardRally("B")}
          disabled={!canAwardRally(format, scoreA, scoreB, "B")}
          className="min-h-11 rounded-full border border-[color:var(--line)] px-3 py-1.5 text-sm font-medium text-[var(--text)] disabled:opacity-40"
        >
          Point to B
        </button>
        <button
          type="button"
          onClick={undo}
          disabled={history.length === 0}
          className="min-h-11 rounded-full border border-[color:var(--line)] px-3 py-1.5 text-sm font-medium text-[var(--color-muted)] disabled:opacity-40"
        >
          Undo
        </button>
        <button
          type="button"
          onClick={resetScore}
          className="min-h-11 rounded-full border border-[color:var(--line)] px-3 py-1.5 text-sm font-medium text-[var(--color-muted)]"
        >
          Reset score
        </button>
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-[var(--text)]">
          Who is serving
        </legend>
        <div className="flex flex-wrap gap-2">
          {(["A", "B"] as const).map((side) => (
            <button
              key={side}
              type="button"
              onClick={() => {
                remember();
                setServingSide(side);
              }}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium ${
                servingSide === side
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white"
                  : "border-[color:var(--line)] text-[var(--color-muted)]"
              }`}
            >
              Side {side} serving
            </button>
          ))}
        </div>
        <p className="text-sm text-[var(--color-muted)]">
          After a rally, the side that won it serves next. An even serving
          score, including 0, starts in the right service court. An odd score
          starts in the left court.
        </p>
      </fieldset>

      <section className="card p-5" aria-live="polite">
        <h2 className="text-lg font-semibold text-[var(--text)]">
          {result.ok ? "What this score means" : "Check the score"}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
          {result.summary}
        </p>
        {courtHint ? (
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
            {courtHint}
          </p>
        ) : null}
        <button
          type="button"
          onClick={copyLink}
          className="mt-4 text-sm font-medium text-[var(--color-accent)] underline"
        >
          {copied ? "Link copied" : "Copy a link to this score"}
        </button>
      </section>
    </div>
  );
}

function ScoreField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-[var(--text)]">{label}</span>
      <input
        type="number"
        min={0}
        max={30}
        inputMode="numeric"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-2 w-full rounded-xl border border-[color:var(--line)] bg-white px-4 py-2.5 text-sm text-[var(--text)] focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/20"
      />
    </label>
  );
}
