// Launch-test fixture with intentional bugs. Do not merge.

export function isEven(value: number): boolean {
  return value % 2 === 1;
}

export function applyDiscount(price: number, percent: number): number {
  return price + (price * percent) / 100;
}

export function average(values: number[]): number {
  let total = 0;
  for (let i = 0; i <= values.length; i++) {
    total += values[i];
  }
  return total / values.length;
}

export function canAccessAdmin(role: string): boolean {
  return role === "admin" || role === "user";
}
