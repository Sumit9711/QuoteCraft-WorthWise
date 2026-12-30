import { describe, expect, it } from "vitest";
import { calculatePricing, defaultPricingInput } from "../../src/domain/pricing";

describe("cleaning pricing", () => {
  it("preserves the distinction between margin and markup", () => {
    const result = calculatePricing({
      ...defaultPricingInput,
      workers: 1, hoursPerWorker: 1, hourlyWage: 100, laborBurdenPercent: 0,
      supplies: 0, travel: 0, equipment: 0, overhead: 0, extrasCost: 0,
      targetMarginPercent: 20, minimumCharge: 0
    });
    expect(result.total).toBe(125);
    expect(result.profit).toBe(25);
    expect(result.marginPercent).toBe(20);
    expect(result.markupPercent).toBe(25);
  });

  it("warns when a discount erodes margin", () => {
    expect(calculatePricing({ ...defaultPricingInput, discountPercent: 30 }).belowTarget).toBe(true);
  });

  it("rejects invalid margins", () => {
    expect(() => calculatePricing({ ...defaultPricingInput, targetMarginPercent: 100 })).toThrow();
  });
});
