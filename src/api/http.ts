const API_BASE = import.meta.env.VITE_API_BASE as string | undefined;

export class ApiError extends Error {
  status: number;
  code: string;
  details?: Array<{ field: string; message: string }>;

  constructor(
    status: number,
    code: string,
    details?: Array<{ field: string; message: string }>,
  ) {
    super(`API Error: ${code} (${status})`);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

interface ApiSuccessResponse<T> {
  success: true;
  data: T;
}

interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Array<{ field: string; message: string }>;
  };
}

type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isApiResponse<T>(body: unknown): body is ApiResponse<T> {
  if (!isObject(body) || typeof body.success !== "boolean") {
    return false;
  }

  if (body.success === true) {
    return "data" in body;
  }

  return isObject(body.error) && typeof body.error.code === "string";
}

export async function fetchJson<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  if (!API_BASE) {
    throw new ApiError(500, "MISSING_API_BASE");
  }

  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  const body: unknown = await res.json().catch(() => null);

  if (!isApiResponse<T>(body)) {
    throw new ApiError(res.status, "INVALID_RESPONSE_FORMAT");
  }

  if (!res.ok || !body.success) {
    throw new ApiError(
      res.status,
      body.success ? "HTTP_ERROR" : body.error.code,
      body.success ? undefined : body.error.details,
    );
  }

  return body.data;
}
