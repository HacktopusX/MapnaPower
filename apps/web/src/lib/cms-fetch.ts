const CMS_FETCH_TIMEOUT_MS = 5_000;

export function cmsFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  return fetch(input, {
    ...init,
    signal: init?.signal ?? AbortSignal.timeout(CMS_FETCH_TIMEOUT_MS),
  });
}
