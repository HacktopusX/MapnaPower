const CMS_FETCH_TIMEOUT_MS = 5_000;

export function cmsFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  return fetch(input, {
    ...init,
    signal: init?.signal ?? AbortSignal.timeout(CMS_FETCH_TIMEOUT_MS),
  });
}

/** Network-safe fetch — returns null when Payload is unreachable (e.g. during `next build`). */
export async function cmsFetchOrNull(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response | null> {
  try {
    return await cmsFetch(input, init);
  } catch (error) {
    console.warn("[cms] Fetch failed:", error);
    return null;
  }
}
