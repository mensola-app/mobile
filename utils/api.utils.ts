import { ApiResponse } from "@/types/api";

export function isApiError(err: unknown): err is ApiResponse {
    return (
        typeof err === "object" && err !== null && "success" in err && (err as { success: boolean }).success === false
    );
}

/** Extracts a user-facing message from ApiError, standard Error, or unknown failure. */
export function getErrorMessage(err: unknown, fallback = "Sunucuya bağlanılamadı."): string {
    if (isApiError(err)) {
        return err.error?.message || err.message || fallback;
    }
    if (err instanceof Error && err.message) {
        return err.message;
    }
    return fallback;
}
