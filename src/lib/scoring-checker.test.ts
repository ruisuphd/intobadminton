import { describe, expect, it } from "vitest";
import {
  canAwardRally,
  checkBadmintonScore,
  defaultScoringFormat,
  isLegalScore,
  parseScoringCheckerQuery,
  scoringCheckerQueryString,
  serviceCourtForScore,
} from "@/lib/scoring-checker";

describe("scoring-checker", () => {
  it("defaults to 21 before 4 January 2027 and 15 from that date", () => {
    expect(defaultScoringFormat(new Date("2026-12-27T00:00:00Z"))).toBe("21");
    expect(defaultScoringFormat(new Date("2027-01-04T00:00:00Z"))).toBe("15");
  });

  it("accepts in-play and finishing scores for games to 21", () => {
    expect(isLegalScore("21", 20, 20)).toBe(true);
    expect(isLegalScore("21", 21, 19)).toBe(true);
    expect(isLegalScore("21", 30, 29)).toBe(true);
    expect(isLegalScore("21", 21, 20)).toBe(true);
    expect(isLegalScore("21", 30, 28)).toBe(false);
    expect(isLegalScore("21", 22, 19)).toBe(false);
  });

  it("accepts in-play and finishing scores for games to 15", () => {
    expect(isLegalScore("15", 14, 14)).toBe(true);
    expect(isLegalScore("15", 15, 13)).toBe(true);
    expect(isLegalScore("15", 16, 14)).toBe(true);
    expect(isLegalScore("15", 21, 20)).toBe(true);
    expect(isLegalScore("15", 15, 14)).toBe(true);
    expect(isLegalScore("15", 21, 19)).toBe(false);
    expect(isLegalScore("15", 16, 13)).toBe(false);
  });

  it("flags interval and third-game ends at 11 under 3×21", () => {
    const mid = checkBadmintonScore({
      format: "21",
      game: 1,
      scoreA: 11,
      scoreB: 8,
    });
    expect(mid.ok).toBe(true);
    expect(mid.intervalDue).toBe(true);
    expect(mid.changeEnds).toBe(false);

    const third = checkBadmintonScore({
      format: "21",
      game: 3,
      scoreA: 11,
      scoreB: 9,
    });
    expect(third.changeEnds).toBe(true);
  });

  it("flags interval and third-game ends at 8 under 3×15", () => {
    const result = checkBadmintonScore({
      format: "15",
      game: 3,
      scoreA: 8,
      scoreB: 6,
    });
    expect(result.ok).toBe(true);
    expect(result.intervalDue).toBe(true);
    expect(result.changeEnds).toBe(true);
    expect(result.gameOver).toBe(false);
  });

  it("does not mention the interval after the game is already over", () => {
    const result = checkBadmintonScore({
      format: "21",
      game: 1,
      scoreA: 21,
      scoreB: 19,
    });
    expect(result.gameOver).toBe(true);
    expect(result.summary).not.toMatch(/interval/i);
  });

  it("reads a shareable score from the query string", () => {
    const parsed = parseScoringCheckerQuery(
      new URLSearchParams("format=15&game=3&a=14&b=14"),
      new Date("2026-12-30T00:00:00Z")
    );
    expect(parsed).toEqual({
      format: "15",
      game: 3,
      scoreA: 14,
      scoreB: 14,
      servingSide: null,
    });
    expect(scoringCheckerQueryString(parsed)).toBe(
      "format=15&game=3&a=14&b=14"
    );
  });

  it("keeps the serving side on a shared score link", () => {
    const parsed = parseScoringCheckerQuery(
      new URLSearchParams("format=15&game=1&a=8&b=7&serve=B"),
      new Date("2027-01-04T00:00:00Z")
    );
    expect(parsed.servingSide).toBe("B");
    expect(scoringCheckerQueryString(parsed)).toBe(
      "format=15&game=1&a=8&b=7&serve=B"
    );
  });

  it("falls back to the dated default when the query is incomplete", () => {
    const parsed = parseScoringCheckerQuery(
      new URLSearchParams("a=nope&game=9"),
      new Date("2026-12-30T00:00:00Z")
    );
    expect(parsed).toEqual({
      format: "21",
      game: 1,
      scoreA: 0,
      scoreB: 0,
      servingSide: null,
    });
  });

  it("puts an even serving score on the right court and an odd score on the left", () => {
    expect(serviceCourtForScore(0)).toBe("right");
    expect(serviceCourtForScore(8)).toBe("right");
    expect(serviceCourtForScore(7)).toBe("left");
  });

  it("refuses a rally after the game is already over", () => {
    expect(canAwardRally("15", 15, 13, "A")).toBe(false);
    expect(canAwardRally("15", 14, 14, "A")).toBe(true);
  });

  it("does not end a 15-point game at 15–14", () => {
    const result = checkBadmintonScore({
      format: "15",
      game: 2,
      scoreA: 15,
      scoreB: 14,
    });
    expect(result.gameOver).toBe(false);
    expect(result.deuce).toBe(false);
    expect(result.summary).toMatch(/not by two/i);
  });
});
