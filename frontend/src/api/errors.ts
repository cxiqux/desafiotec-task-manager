import { AxiosError } from 'axios';

interface ProblemDetails {
  title?: string;
  detail?: string;
  errors?: Record<string, string[]>;
}

// Extrai a mensagem mais útil do ProblemDetails retornado pela API.
export function getErrorMessage(error: unknown, fallback = 'Algo deu errado. Tente novamente.'): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data as ProblemDetails | undefined;

    const firstFieldError = data?.errors ? Object.values(data.errors).flat()[0] : undefined;
    return firstFieldError ?? data?.detail ?? data?.title ?? error.message ?? fallback;
  }

  return fallback;
}
