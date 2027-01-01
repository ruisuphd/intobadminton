export type ScoringFormat = "21" | "15";
export type GameNumber = 1 | 2 | 3;
export type ServingSide = "A" | "B";
export type ServiceCourt = "right" | "left";

export type ScoreCheckInput = {
  format: ScoringFormat;
  game: GameNumber;
  scoreA: number;
  scoreB: number;
};

export type ScoreCheckResult = {
  ok: boolean;
  error?: string;
  format: ScoringFormat;
  game: GameNumber;
  scoreA: number;
  scoreB: number;
  gameOver: boolean;
  winner: "A" | "B" | null;
  intervalDue: boolean;
  changeEnds: boolean;
  deuce: boolean;
  atCap: boolean;
  summary: string;
};

const RULES = {
  "21": { target: 21, cap: 30, intervalAt: 11, changeEndsAt: 11 },
  "15": { target: 15, cap: 21, intervalAt: 8, changeEndsAt: 8 },
} as const;

export const SCORING_CHANGE_DATE = "2027-01-04";

export function defaultScoringFormat(today = new Date()): ScoringFormat {
  const iso = today.toISOString().slice(0, 10);
  return iso >= SCORING_CHANGE_DATE ? "15" : "21";
}

export type ScoringCheckerQuery = {
  format: ScoringFormat;
  game: GameNumber;
  scoreA: number;
  scoreB: number;
  servingSide: ServingSide | null;
};

function parseScoreValue(raw: string | null): number | null {
  if (raw == null || raw === "") return null;
  if (!/^\d+$/.test(raw)) return null;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 0 || value > 30) return null;
  return value;
}

export function parseScoringCheckerQuery(
  params: URLSearchParams,
  today = new Date()
): ScoringCheckerQuery {
  const formatRaw = params.get("format");
  const gameRaw = params.get("game");
  const format: ScoringFormat =
    formatRaw === "15" || formatRaw === "21"
      ? formatRaw
      : defaultScoringFormat(today);
  const game: GameNumber =
    gameRaw === "2" || gameRaw === "3" ? Number(gameRaw) as GameNumber : 1;
  const serveRaw = params.get("serve");
  return {
    format,
    game,
    scoreA: parseScoreValue(params.get("a")) ?? 0,
    scoreB: parseScoreValue(params.get("b")) ?? 0,
    servingSide: serveRaw === "A" || serveRaw === "B" ? serveRaw : null,
  };
}

export function scoringCheckerQueryString(query: ScoringCheckerQuery): string {
  const params = new URLSearchParams();
  params.set("format", query.format);
  params.set("game", String(query.game));
  params.set("a", String(query.scoreA));
  params.set("b", String(query.scoreB));
  if (query.servingSide) params.set("serve", query.servingSide);
  return params.toString();
}

/** Laws 10.1 and 11.1: even score, including 0, serves from the right court. */
export function serviceCourtForScore(score: number): ServiceCourt {
  return score % 2 === 0 ? "right" : "left";
}

export function servingScore(
  servingSide: ServingSide,
  scoreA: number,
  scoreB: number
): number {
  return servingSide === "A" ? scoreA : scoreB;
}

export function canAwardRally(
  format: ScoringFormat,
  scoreA: number,
  scoreB: number,
  winner: ServingSide
): boolean {
  if (isGameOver(format, scoreA, scoreB)) return false;
  const nextA = winner === "A" ? scoreA + 1 : scoreA;
  const nextB = winner === "B" ? scoreB + 1 : scoreB;
  return isLegalScore(format, nextA, nextB);
}

function rulesFor(format: ScoringFormat) {
  return RULES[format];
}

export function isGameOver(
  format: ScoringFormat,
  scoreA: number,
  scoreB: number
): boolean {
  const { target, cap } = rulesFor(format);
  const max = Math.max(scoreA, scoreB);
  const min = Math.min(scoreA, scoreB);
  if (max === cap) return min === cap - 1;
  return max >= target && max - min >= 2 && max < cap;
}

export function isLegalScore(
  format: ScoringFormat,
  scoreA: number,
  scoreB: number
): boolean {
  if (!Number.isInteger(scoreA) || !Number.isInteger(scoreB)) return false;
  if (scoreA < 0 || scoreB < 0) return false;
  const { target, cap } = rulesFor(format);
  if (scoreA > cap || scoreB > cap) return false;

  const max = Math.max(scoreA, scoreB);
  const min = Math.min(scoreA, scoreB);

  if (max < target) return true;
  if (max === cap) return min === cap - 1;
  if (max - min >= 2) {
    return !isGameOver(format, max - 1, min);
  }
  return max - min <= 1;
}

export function checkBadmintonScore(input: ScoreCheckInput): ScoreCheckResult {
  const { format, game, scoreA, scoreB } = input;
  const base = { format, game, scoreA, scoreB };

  if (game !== 1 && game !== 2 && game !== 3) {
    return {
      ...base,
      ok: false,
      error: "Game must be 1, 2, or 3.",
      gameOver: false,
      winner: null,
      intervalDue: false,
      changeEnds: false,
      deuce: false,
      atCap: false,
      summary: "Game must be 1, 2, or 3.",
    };
  }

  if (!isLegalScore(format, scoreA, scoreB)) {
    return {
      ...base,
      ok: false,
      error: "That score cannot occur under this format.",
      gameOver: false,
      winner: null,
      intervalDue: false,
      changeEnds: false,
      deuce: false,
      atCap: false,
      summary: "That score cannot occur under this format.",
    };
  }

  const { target, cap, intervalAt, changeEndsAt } = rulesFor(format);
  const max = Math.max(scoreA, scoreB);
  const gameOver = isGameOver(format, scoreA, scoreB);
  const winner = gameOver ? (scoreA > scoreB ? "A" : "B") : null;
  const intervalDue = max >= intervalAt;
  const changeEnds = game === 3 && max >= changeEndsAt;
  const deuce = !gameOver && scoreA === scoreB && scoreA >= target - 1;
  const atCap = max === cap;

  const parts: string[] = [];
  if (gameOver && winner) {
    parts.push(`Game over. Side ${winner} wins ${Math.max(scoreA, scoreB)}–${Math.min(scoreA, scoreB)}.`);
  } else if (deuce) {
    parts.push(`Deuce at ${scoreA}–${scoreB}. A side needs a two-point lead, unless the cap is reached.`);
  } else if (max >= target) {
    parts.push(`Still in play at ${scoreA}–${scoreB}. One side is ahead, but not by two.`);
  } else {
    parts.push(`Game still in play at ${scoreA}–${scoreB}. First to ${target}, win by two until the cap at ${cap}.`);
  }

  if (!gameOver && intervalDue) {
    parts.push(`The leading score has reached ${intervalAt}, so an interval of not more than 60 seconds is allowed.`);
  }
  if (!gameOver && changeEnds) {
    parts.push(`This is the third game and a side has reached ${changeEndsAt}, so the players change ends.`);
  } else if (!gameOver && game === 3) {
    parts.push(`In the third game, players change ends when a side first scores ${changeEndsAt}.`);
  }

  return {
    ...base,
    ok: true,
    gameOver,
    winner,
    intervalDue,
    changeEnds,
    deuce,
    atCap,
    summary: parts.join(" "),
  };
}
