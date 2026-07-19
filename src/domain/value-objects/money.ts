// Represents a monetary amount as integer minor units (e.g. cents) to avoid
// floating-point rounding errors inherent to representing currency as a
// JS `number` in dollars (e.g. 0.1 + 0.2 !== 0.3).
export class Money {
  private constructor(
    private readonly minorUnits: number,
    private readonly currency: string,
  ) {}

  static fromMinorUnits(minorUnits: number, currency: string): Money {
    if (!Number.isInteger(minorUnits)) {
      throw new Error("Money must be created from an integer minor-unit amount");
    }
    return new Money(minorUnits, currency.toUpperCase());
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.minorUnits + other.minorUnits, this.currency);
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.minorUnits - other.minorUnits, this.currency);
  }

  equals(other: Money): boolean {
    return this.minorUnits === other.minorUnits && this.currency === other.currency;
  }

  toMinorUnits(): number {
    return this.minorUnits;
  }

  getCurrency(): string {
    return this.currency;
  }

  private assertSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new Error(
        `Currency mismatch: cannot operate on ${this.currency} and ${other.currency}`,
      );
    }
  }
}
