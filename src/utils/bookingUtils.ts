export const PICKUP_MIN_LEAD_MINUTES = 5;
export const PICKUP_FIELD_NAME = "Date et heure";
export const SELECTABLE_COUNTS = ["0", "1", "2", "3", "4", "5", "6", "7", "8+"];

export const padNumber = (value: number): string =>
  value.toString().padStart(2, "0");

export const formatDateTimeLocal = (date: Date): string => {
  const year = date.getFullYear();
  const month = padNumber(date.getMonth() + 1);
  const day = padNumber(date.getDate());
  const hours = padNumber(date.getHours());
  const minutes = padNumber(date.getMinutes());

  return `${year.toString()}-${month}-${day}T${hours}:${minutes}`;
};

export const getPickupLeadTimeMs = (): number =>
  PICKUP_MIN_LEAD_MINUTES * 60 * 1000;

export const getPickupMinDate = (): Date =>
  new Date(Date.now() + getPickupLeadTimeMs());

export const parsePickupDate = (
  value: FormDataEntryValue | null,
): Date | null => {
  if (typeof value !== "string") {
    return null;
  }

  const parsed = new Date(value);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

export const normalizeDetails = (
  items: (string | null | undefined)[],
): string[] => {
  const trimmed = items
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter((item) => item.length > 0);

  return Array.from(new Set(trimmed));
};

interface FormspreeError {
  field?: string;
  message?: string;
}

export const extractFormspreeDetails = (payload: unknown): string[] => {
  if (!payload || typeof payload !== "object") {
    return [];
  }

  const { errors, message } = payload as {
    errors?: unknown;
    message?: unknown;
  };

  if (Array.isArray(errors)) {
    return normalizeDetails(
      errors.map((entry) => {
        if (!entry || typeof entry !== "object") {
          return null;
        }

        const errorMessage =
          typeof (entry as FormspreeError).message === "string"
            ? (entry as FormspreeError).message
            : "";
        const fieldName =
          typeof (entry as FormspreeError).field === "string"
            ? (entry as FormspreeError).field
            : "";

        if (errorMessage && fieldName) {
          return `${errorMessage} (${fieldName})`;
        }

        return errorMessage ?? fieldName ?? null;
      }),
    );
  }

  return normalizeDetails([typeof message === "string" ? message : ""]);
};
