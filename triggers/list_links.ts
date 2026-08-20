import type { ZObject, Bundle } from 'zapier-platform-core';
import { klinkyRequest } from '../lib/klinkyApi.js';

/** Hidden polling trigger used only for dynamic Link ID dropdowns. */
export const listLinksTrigger = {
  key: 'list_links',
  noun: 'Link',
  display: {
    label: 'New Link',
    description: 'Triggers when a new Klinky link is available (used for dropdowns).',
    hidden: true,
  },
  operation: {
    type: 'polling' as const,
    perform: async (z: ZObject, bundle: Bundle) => {
      const response = await klinkyRequest<{ items: Array<{ id: string; name?: string; slug?: string }> }>(
        z,
        bundle,
        {
          method: 'GET',
          path: '/public/links',
          params: { page: 1, per_page: 50 },
        },
      );
      return (response.items || []).map((link) => ({
        id: link.id,
        name: link.name || link.slug || link.id,
      }));
    },
    sample: {
      id: '00000000-0000-0000-0000-000000000001',
      name: 'Campaign Link',
    },
  },
};
