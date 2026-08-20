import type { ZObject, Bundle } from 'zapier-platform-core';
import { klinkyRequest } from '../lib/klinkyApi.js';
import { buildVariantsFromJson } from '../lib/variants.js';

const updatePerform = async (z: ZObject, bundle: Bundle) => {
  const body: Record<string, unknown> = {};
  if (bundle.inputData.updated_name) body.name = bundle.inputData.updated_name;
  if (typeof bundle.inputData.is_active === 'boolean') body.is_active = bundle.inputData.is_active;
  if (bundle.inputData.conversion_redirect_url) {
    body.conversion_redirect_url = bundle.inputData.conversion_redirect_url;
  }
  if (typeof bundle.inputData.auto_winner === 'boolean') body.auto_winner = bundle.inputData.auto_winner;
  if (bundle.inputData.auto_winner_threshold) {
    body.auto_winner_threshold = bundle.inputData.auto_winner_threshold;
  }
  if (bundle.inputData.geo_rules_json) {
    body.geo_rules = JSON.parse(bundle.inputData.geo_rules_json as string);
  }

  return klinkyRequest(z, bundle, {
    method: 'PUT',
    path: `/public/links/${bundle.inputData.link_id}`,
    body,
  });
};

export default {
  key: 'update_link',
  noun: 'Link',
  display: { label: 'Update Link', description: 'Updates Klinky link metadata.' },
  operation: {
    inputFields: [
      { key: 'link_id', label: 'Link ID', required: true, type: 'string', dynamic: 'list_links.id.name' },
      { key: 'updated_name', label: 'Updated Name', required: false, type: 'string' },
      { key: 'is_active', label: 'Active', required: false, type: 'boolean' },
      { key: 'geo_rules_json', label: 'Geo Rules JSON', required: false, type: 'text' },
      { key: 'conversion_redirect_url', label: 'Conversion Redirect URL', required: false, type: 'string' },
      { key: 'auto_winner', label: 'Auto Winner Review', required: false, type: 'boolean' },
      { key: 'auto_winner_threshold', label: 'Auto Winner Threshold', required: false, type: 'integer' },
    ],
    perform: updatePerform,
    sample: {
      id: '00000000-0000-0000-0000-000000000001',
      slug: 'campaign-link',
      name: 'Campaign Link Updated',
      is_active: true,
    },
  },
};

export const updateVariants = {
  key: 'update_variants',
  noun: 'Link',
  display: { label: 'Update Variants', description: 'Replaces Klinky link variants.' },
  operation: {
    inputFields: [
      { key: 'link_id', label: 'Link ID', required: true, type: 'string', dynamic: 'list_links.id.name' },
      { key: 'variants_json', label: 'Variants JSON', required: true, type: 'text' },
    ],
    perform: async (z: ZObject, bundle: Bundle) =>
      klinkyRequest(z, bundle, {
        method: 'PUT',
        path: `/public/links/${bundle.inputData.link_id}/variants`,
        body: buildVariantsFromJson(bundle.inputData.variants_json as string),
      }),
    sample: {
      id: '00000000-0000-0000-0000-000000000001',
      slug: 'campaign-link',
      name: 'Campaign Link',
      variants: [
        { label: 'control', destination_url: 'https://example.com/a', weight: 50 },
        { label: 'treatment', destination_url: 'https://example.com/b', weight: 50 },
      ],
    },
  },
};

export const deleteLink = {
  key: 'delete_link',
  noun: 'Link',
  display: { label: 'Delete Link', description: 'Deletes a Klinky link.' },
  operation: {
    inputFields: [
      { key: 'link_id', label: 'Link ID', required: true, type: 'string', dynamic: 'list_links.id.name' },
    ],
    perform: async (z: ZObject, bundle: Bundle) =>
      klinkyRequest(z, bundle, {
        method: 'DELETE',
        path: `/public/links/${bundle.inputData.link_id}`,
      }),
    sample: {
      id: '00000000-0000-0000-0000-000000000001',
      deleted: true,
    },
  },
};
