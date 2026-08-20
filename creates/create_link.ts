import type { ZObject, Bundle } from 'zapier-platform-core';
import { klinkyRequest } from '../lib/klinkyApi.js';
import { buildSingleVariant, buildVariantsFromJson } from '../lib/variants.js';

const perform = async (z: ZObject, bundle: Bundle) => {
  const variants = bundle.inputData.variants_json
    ? buildVariantsFromJson(bundle.inputData.variants_json as string)
    : buildSingleVariant(
        bundle.inputData.destination_url as string,
        (bundle.inputData.single_variant_label as string) || 'main',
      );

  const body: Record<string, unknown> = {
    name: bundle.inputData.name,
    variants,
    routing_type: bundle.inputData.routing_type || 'ab_test',
    enable_conversion_tracking: bundle.inputData.enable_conversion_tracking || false,
    auto_winner: bundle.inputData.auto_winner || false,
    auto_winner_threshold: bundle.inputData.auto_winner_threshold || 100,
  };

  if (bundle.inputData.slug) body.slug = bundle.inputData.slug;
  if (bundle.inputData.conversion_redirect_url) {
    body.conversion_redirect_url = bundle.inputData.conversion_redirect_url;
  }
  if (bundle.inputData.geo_rules_json) {
    body.geo_rules = JSON.parse(bundle.inputData.geo_rules_json as string);
  }

  const headers = bundle.inputData.idempotency_key
    ? { 'Idempotency-Key': bundle.inputData.idempotency_key as string }
    : undefined;

  return klinkyRequest(z, bundle, {
    method: 'POST',
    path: '/public/links',
    body,
    headers,
  });
};

export default {
  key: 'create_link',
  noun: 'Link',
  display: {
    label: 'Create Link',
    description: 'Creates a Klinky smart link.',
  },
  operation: {
    inputFields: [
      { key: 'name', label: 'Name', required: true, type: 'string' },
      { key: 'slug', label: 'Slug', required: false, type: 'string' },
      {
        key: 'routing_type',
        label: 'Routing Type',
        required: false,
        choices: { ab_test: 'A/B Test', geo: 'Geo Routing' },
        default: 'ab_test',
      },
      { key: 'destination_url', label: 'Single Destination URL', required: false, type: 'string' },
      { key: 'single_variant_label', label: 'Single Variant Label', required: false, type: 'string' },
      { key: 'variants_json', label: 'Variants JSON', required: false, type: 'text' },
      { key: 'geo_rules_json', label: 'Geo Rules JSON', required: false, type: 'text' },
      {
        key: 'enable_conversion_tracking',
        label: 'Enable Conversion Tracking',
        required: false,
        type: 'boolean',
      },
      { key: 'conversion_redirect_url', label: 'Conversion Redirect URL', required: false, type: 'string' },
      { key: 'auto_winner', label: 'Auto Winner Review', required: false, type: 'boolean' },
      { key: 'auto_winner_threshold', label: 'Auto Winner Threshold', required: false, type: 'integer' },
      { key: 'idempotency_key', label: 'Idempotency Key', required: false, type: 'string' },
    ],
    perform,
    sample: {
      id: '00000000-0000-0000-0000-000000000001',
      slug: 'campaign-link',
      name: 'Campaign Link',
    },
  },
};
