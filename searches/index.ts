import type { ZObject, Bundle } from 'zapier-platform-core';
import { klinkyRequest } from '../lib/klinkyApi.js';

export const findLink = {
  key: 'find_link',
  noun: 'Link',
  display: { label: 'Find Link', description: 'Finds a Klinky link by ID.' },
  operation: {
    inputFields: [
      { key: 'link_id', label: 'Link ID', required: true, type: 'string', dynamic: 'list_links.id.name' },
    ],
    perform: async (z: ZObject, bundle: Bundle) =>
      klinkyRequest(z, bundle, {
        method: 'GET',
        path: `/public/links/${bundle.inputData.link_id}`,
      }),
    sample: {
      id: '00000000-0000-0000-0000-000000000001',
      slug: 'campaign-link',
      name: 'Campaign Link',
    },
  },
};

export const listLinks = {
  key: 'search_links',
  noun: 'Link',
  display: { label: 'List Links', description: 'Lists Klinky links.' },
  operation: {
    inputFields: [
      { key: 'page', label: 'Page', required: false, type: 'integer', default: '1' },
      { key: 'per_page', label: 'Per Page', required: false, type: 'integer', default: '20' },
    ],
    perform: async (z: ZObject, bundle: Bundle) => {
      const response = await klinkyRequest<{ items: unknown[] }>(z, bundle, {
        method: 'GET',
        path: '/public/links',
        params: {
          page: (bundle.inputData.page as number | undefined) || 1,
          per_page: (bundle.inputData.per_page as number | undefined) || 20,
        },
      });
      return response.items || [];
    },
    sample: {
      id: '00000000-0000-0000-0000-000000000001',
      slug: 'campaign-link',
      name: 'Campaign Link',
    },
  },
};

export const findClicks = {
  key: 'find_clicks',
  noun: 'Click',
  display: { label: 'Find Clicks', description: 'Finds click events for a link.' },
  operation: {
    inputFields: [
      { key: 'link_id', label: 'Link ID', required: true, type: 'string', dynamic: 'list_links.id.name' },
      { key: 'page', label: 'Page', required: false, type: 'integer', default: '1' },
      { key: 'per_page', label: 'Per Page', required: false, type: 'integer', default: '50' },
      { key: 'start_date', label: 'Start Date', required: false, type: 'string' },
      { key: 'end_date', label: 'End Date', required: false, type: 'string' },
    ],
    perform: async (z: ZObject, bundle: Bundle) => {
      const params: Record<string, string | number> = {
        page: (bundle.inputData.page as number | undefined) || 1,
        per_page: (bundle.inputData.per_page as number | undefined) || 50,
      };
      if (bundle.inputData.start_date) params.start_date = bundle.inputData.start_date as string;
      if (bundle.inputData.end_date) params.end_date = bundle.inputData.end_date as string;

      const response = await klinkyRequest<{ items: unknown[] }>(z, bundle, {
        method: 'GET',
        path: `/public/links/${String(bundle.inputData.link_id)}/clicks`,
        params,
      });
      return response.items || [];
    },
    sample: {
      id: '00000000-0000-0000-0000-000000000001',
      link_id: '00000000-0000-0000-0000-000000000001',
      clicked_at: '2024-01-01T00:00:00Z',
      variant_label: 'main',
    },
  },
};
