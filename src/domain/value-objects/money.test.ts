import { describe, expect, it } from "vitest";
import { Money } from "./money";

describe("Money", () => {
  it("adds two amounts in the same currency", () => {
    const a = Money.fromMinorUnits(1000, "usd");
    const b = Money.fromMinorUnits(250, "USD");

    expect(a.add(b).toMinorUnits()).toBe(1250);
  });

  it("normalizes currency codes to uppercase", () => {
    expect(Money.fromMinorUnits(0, "usd").getCurrency()).toBe("USD");
  });

  it("throws when combining different currencies", () => {
    const usd = Money.fromMinorUnits(1000, "USD");
    const eur = Money.fromMinorUnits(1000, "EUR");

    expect(() => usd.add(eur)).toThrow(/currency mismatch/i);
  });

  it("rejects non-integer minor units", () => {
    expect(() => Money.fromMinorUnits(10.5, "USD")).toThrow();
  });
});
