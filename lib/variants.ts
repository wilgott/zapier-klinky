export const KLINKY_DEFAULT_BASE_URL = 'https://klinky-api.fly.dev/api/v1';

export type KlinkyVariant = {
  label: string;
  destination_url: string;
  weight: number;
};

export function buildVariantsFromJson(variantsJson: string): KlinkyVariant[] {
  const parsed = JSON.parse(variantsJson) as unknown;
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error('Variants must be a non-empty JSON array.');
  }
  return parsed as KlinkyVariant[];
}

export function buildSingleVariant(destinationUrl: string, label = 'main'): KlinkyVariant[] {
  return [{ label, destination_url: destinationUrl, weight: 100 }];
}
