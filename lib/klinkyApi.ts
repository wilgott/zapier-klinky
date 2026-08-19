import type { ZObject, Bundle } from 'zapier-platform-core';

type AuthData = {
  base_url: string;
  api_key: string;
};

export async function klinkyRequest<T = unknown>(
  z: ZObject,
  bundle: Bundle,
  options: {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    path: string;
    body?: Record<string, unknown> | unknown[];
    params?: Record<string, string | number | boolean | undefined>;
    headers?: Record<string, string>;
  },
): Promise<T> {
  const auth = bundle.authData as AuthData;
  const baseUrl = auth.base_url || 'https://klinky-api.fly.dev/api/v1';

  const response = await z.request({
    method: options.method,
    url: `${baseUrl}${options.path}`,
    headers: {
      'X-API-Key': auth.api_key,
      'Content-Type': 'application/json',
      ...options.headers,
    },
    body: options.body as Record<string, any> | undefined,
    params: options.params,
  });

  return response.data as T;
}
