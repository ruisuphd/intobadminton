"use client";

import { useMemo, useState } from "react";
import {
  checkBadmintonScore,
  defaultScoringFormat,
  type GameNumber,
  type ScoringFormat,
} from "@/lib/scoring-checker";

export function ScoringChecker() {
  const [format, setFormat] = useState<ScoringFormat>(defaultScoringFormat());
  const [game, setGame] = useState<GameNumber>(1);
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);

  const result = useMemo(
    () => checkBadmintonScore({ format, game, scoreA, scoreB }),
    [format, game, scoreA, scoreB]
  );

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
              onClick={() => setFormat(value)}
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
              onClick={() => setGame(value)}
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
          onChange={setScoreA}
        />
        <ScoreField
          label="Side B"
          value={scoreB}
          onChange={setScoreB}
        />
      </div>

      <section
        className="card p-5"
        aria-live="polite"
      >
        <h2 className="text-lg font-semibold text-[var(--text)]">
          {result.ok ? "What this score means" : "Check the score"}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
          {result.summary}
        </p>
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
