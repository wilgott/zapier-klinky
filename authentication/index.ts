import type { ZObject, Bundle } from 'zapier-platform-core';
import { klinkyRequest } from '../lib/klinkyApi.js';

const test = async (z: ZObject, bundle: Bundle) =>
  klinkyRequest(z, bundle, {
    method: 'GET',
    path: '/public/links',
    params: { page: 1, per_page: 1 },
  });

export default {
  type: 'custom' as const,
  fields: [
    {
      key: 'base_url',
      label: 'Base URL',
      type: 'string' as const,
      required: true,
      default: 'https://klinky-api.fly.dev/api/v1',
      helpText:
        'Usually leave as the default. Docs: [Klinky API authentication](https://docs.klinky.io/guide/api/authentication)',
    },
    {
      key: 'api_key',
      label: 'API Key',
      type: 'string' as const,
      required: true,
      helpText:
        'Create a secret key at [Klinky Settings → API Keys](https://klinky.io/dashboard/settings). Use `klinky_sk_...` for write operations. Docs: [authentication](https://docs.klinky.io/guide/api/authentication)',
    },
  ],
  test,
  connectionLabel: '{{base_url}}',
};
