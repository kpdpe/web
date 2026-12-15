import type { PodQuote } from './store-pod-publishing';

export const usStates = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
let zipIndex: Promise<Record<string, [string, string]>> | undefined;
export async function shippingLocality(zip: string): Promise<[string, string] | undefined> {
  if (!/^\d{5}(-\d{4})?$/.test(zip)) return;
  // Fetch the same static file for every destination. The ZIP never leaves the browser for lookup.
  zipIndex ??= fetch('/us-zip-localities-v1.json').then(response => {
    if (!response.ok) throw new Error();
    return response.json();
  });
  try {
    return (await zipIndex)[zip.slice(0, 5)];
  } catch {
    zipIndex = undefined;
    return;
  }
}

export function minimumMargin(quote: PodQuote): number {
  return Math.min(...quote.variants.map(line => line.estimated_proceeds)) * 100 / quote.selling_price;
}

export function validTarget(value: number | null): value is number {
  return value != null && value >= 0 && value < 100 && Number(value.toFixed(2)) === value;
}
