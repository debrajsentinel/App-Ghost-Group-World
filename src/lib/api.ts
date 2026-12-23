const API_BASE_URL = (import.meta.env["VITE_API_BASE_URL"] as string | undefined)?.replace(
  /\/+$/,
  "",
);

export async function postJson<T = { ok: true }>(
  path: string,
  payload: Record<string, unknown>,
): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("The backend API URL is not configured.");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as T;
}
