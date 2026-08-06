type QueryParams = Record<string, string | number | boolean | undefined | null>;

export function buildUrl(
  baseUrl: string,
  path: string,
  params?: QueryParams,
): string {
  const url = new URL(path, baseUrl);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
}
