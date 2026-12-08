import type { ApiError } from '../shared/api';
import { fetchApi } from './api-transport';

export class RequestFailed extends Error {
  constructor(
    message: string,
    readonly code: string
  ) {
    super(message);
  }
}

const once = async <T>(path: string, body?: unknown): Promise<T> => {
  let res: Response;
  try {
    res = await fetchApi(path, {
      signal: AbortSignal.timeout(12_000),
      ...(body === undefined
        ? {}
        : {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(body),
          }),
    });
  } catch {
    throw new RequestFailed(
      'The line went dead. Check your connection and try again.',
      'network'
    );
  }
  const data: unknown = await res.json().catch(() => null);
  if (!res.ok || data === null) {
    const e = data as Partial<ApiError> | null;
    throw new RequestFailed(
      e?.error ?? 'Something went wrong. Try again.',
      e?.code ?? 'server'
    );
  }
  return data as T;
};

/** Retries once when the previous move is still being filed. */
export const request = async <T>(path: string, body?: unknown): Promise<T> => {
  try {
    return await once<T>(path, body);
  } catch (error) {
    if (!(error instanceof RequestFailed) || error.code !== 'busy') throw error;
    await new Promise((r) => setTimeout(r, 450));
    return once<T>(path, body);
  }
};

export const message = (error: unknown) =>
  error instanceof Error ? error.message : 'Something went wrong. Try again.';
