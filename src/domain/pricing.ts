import Decimal from "decimal.js";

export const PRICING_VERSION = "cleaning-v1";

export type PricingInput = {
  propertySqFt: number;
  bedrooms: number;
  bathrooms: number;
  condition: "standard" | "heavy";
  cleaningType: "standard" | "deep" | "move-out";
  frequency: "one-time" | "weekly" | "biweekly";
  workers: number;
  hoursPerWorker: number;
  hourlyWage: number;
  laborBurdenPercent: number;
  supplies: number;
  travel: number;
  equipment: number;
  overhead: number;
  extrasCost: number;
  discountPercent: number;
  taxPercent: number;
  targetMarginPercent: number;
  minimumCharge: number;
};

export type PricingResult = {
  labor: number;
  costs: number;
  targetPrice: number;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  profit: number;
  marginPercent: number | null;
  markupPercent: number | null;
  belowTarget: boolean;
  belowMinimum: boolean;
};

export const defaultPricingInput: PricingInput = {
  propertySqFt: 1600,
  bedrooms: 3,
  bathrooms: 2,
  condition: "standard",
  cleaningType: "standard",
  frequency: "one-time",
  workers: 2,
  hoursPerWorker: 3,
  hourlyWage: 20,
  laborBurdenPercent: 20,
  supplies: 12,
  travel: 15,
  equipment: 5,
  overhead: 18,
  extrasCost: 0,
  discountPercent: 0,
  taxPercent: 0,
  targetMarginPercent: 25,
  minimumCharge: 100
};

function bounded(value: number, minimum: number, maximum: number, name: string) {
  if (!Number.isFinite(value) || value < minimum || value > maximum) {
    throw new Error(`${name} must be between ${minimum} and ${maximum}.`);
  }
  return new Decimal(value);
}

export function calculatePricing(input: PricingInput): PricingResult {
  bounded(input.propertySqFt, 0, 1000000, "Property size");
  bounded(input.bedrooms, 0, 100, "Bedrooms");
  bounded(input.bathrooms, 0, 100, "Bathrooms");
  const workers = bounded(input.workers, 1, 100, "Workers");
  const hours = bounded(input.hoursPerWorker, 0, 1000, "Hours per worker");
  const wage = bounded(input.hourlyWage, 0, 100000, "Hourly wage");
  const burden = bounded(input.laborBurdenPercent, 0, 300, "Labor burden");
  const margin = bounded(input.targetMarginPercent, 0, 99.99, "Target margin");
  const discountRate = bounded(input.discountPercent, 0, 100, "Discount");
  const taxRate = bounded(input.taxPercent, 0, 100, "Tax");
  const minimum = bounded(input.minimumCharge, 0, 10000000, "Minimum charge");
  const expenses = [input.supplies, input.travel, input.equipment, input.overhead, input.extrasCost]
    .map((value, index) => bounded(value, 0, 10000000, ["Supplies", "Travel", "Equipment", "Overhead", "Extras"][index]));
  const labor = workers.mul(hours).mul(wage).mul(new Decimal(1).plus(burden.div(100)));
  const costs = expenses.reduce((total, item) => total.plus(item), labor);
  const targetPrice = costs.div(new Decimal(1).minus(margin.div(100))).toDecimalPlaces(2, Decimal.ROUND_UP);
  const subtotal = Decimal.max(targetPrice, minimum);
  const discount = subtotal.mul(discountRate.div(100)).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
  const net = subtotal.minus(discount);
  const tax = net.mul(taxRate.div(100)).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
  const profit = net.minus(costs).toDecimalPlaces(2, Decimal.ROUND_HALF_UP);
  const actualMargin = net.isZero() ? null : profit.div(net).mul(100).toDecimalPlaces(2).toNumber();
  const markup = costs.isZero() ? null : profit.div(costs).mul(100).toDecimalPlaces(2).toNumber();
  return {
    labor: labor.toDecimalPlaces(2).toNumber(),
    costs: costs.toDecimalPlaces(2).toNumber(),
    targetPrice: targetPrice.toNumber(),
    subtotal: subtotal.toNumber(),
    discount: discount.toNumber(),
    tax: tax.toNumber(),
    total: net.plus(tax).toDecimalPlaces(2).toNumber(),
    profit: profit.toNumber(),
    marginPercent: actualMargin,
    markupPercent: markup,
    belowTarget: actualMargin !== null && actualMargin < input.targetMarginPercent,
    belowMinimum: net.lessThan(minimum)
  };
}

export function money(amount: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
}
