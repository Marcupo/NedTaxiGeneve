import { useReducer, useCallback } from "react";
import { useTranslation } from "react-i18next";
import {
  getPickupMinDate,
  parsePickupDate,
  formatDateTimeLocal,
  extractFormspreeDetails,
  normalizeDetails,
  PICKUP_FIELD_NAME,
} from "../utils/bookingUtils";
import { useFormspree } from "./useFormspree";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xeolykdq";

// Définitions de l'état du formulaire (State Machine)
export interface ReserveFormState {
  status: "idle" | "submitting" | "success" | "error";
  error: string | null;
  errorDetails: string[];
  successMessage: string | null;
  successDetails: string[];
  pickupMin: string;
}

// Actions du Reducer
type ReserveFormAction =
  | { type: "SUBMIT_START" }
  | {
      type: "SUBMIT_SUCCESS";
      payload: { message: string; details: string[] };
    }
  | {
      type: "SUBMIT_ERROR";
      payload: { error: string; details: string[] };
    }
  | { type: "RESET_FORM" }
  | { type: "REFRESH_PICKUP_MIN" };

// Reducer
const initialState: ReserveFormState = {
  status: "idle",
  error: null,
  errorDetails: [],
  successMessage: null,
  successDetails: [],
  pickupMin: formatDateTimeLocal(getPickupMinDate()),
};

function reserveFormReducer(
  state: ReserveFormState,
  action: ReserveFormAction,
): ReserveFormState {
  switch (action.type) {
    case "SUBMIT_START":
      return {
        ...state,
        status: "submitting",
        error: null,
        errorDetails: [],
        successMessage: null,
        successDetails: [],
      };
    case "SUBMIT_SUCCESS":
      return {
        ...state,
        status: "success",
        successMessage: action.payload.message,
        successDetails: action.payload.details,
        pickupMin: formatDateTimeLocal(getPickupMinDate()), // Réinitialisation de la date min au succès
      };
    case "SUBMIT_ERROR":
      return {
        ...state,
        status: "error",
        error: action.payload.error,
        errorDetails: action.payload.details,
      };
    case "RESET_FORM":
      return {
        ...initialState,
        pickupMin: formatDateTimeLocal(getPickupMinDate()),
      };
    case "REFRESH_PICKUP_MIN":
      return {
        ...state,
        pickupMin: formatDateTimeLocal(getPickupMinDate()),
      };
    default:
      return state;
  }
}

interface FormspreePayload {
  ok?: boolean;
  message?: string;
  errors?: unknown[];
}

export function useReserveForm(): {
  state: ReserveFormState;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
  refreshPickupMin: () => void;
} {
  const { t, i18n } = useTranslation();
  const [state, dispatch] = useReducer(reserveFormReducer, initialState);
  const { handleSubmit: submitForm } = useFormspree(FORMSPREE_ENDPOINT);

  const refreshPickupMin = useCallback((): void => {
    dispatch({ type: "REFRESH_PICKUP_MIN" });
  }, []);

  const handleSubmit = useCallback(async (
    e: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    e.preventDefault();
    dispatch({ type: "SUBMIT_START" });
    refreshPickupMin();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const pickupValue = formData.get(PICKUP_FIELD_NAME);
    const pickupDate = parsePickupDate(pickupValue);

    // Précédence des messages : Traductions > Fallbacks
    const fallbackSummary = t("formSubmissionErrorSummary");
    const fallbackSupport = t("formSubmissionErrorSupport");
    const fallbackSuccessSummary = t("formSubmissionSuccessSummary");
    const fallbackSuccessSupport = t("formSubmissionSuccessSupport");
    const pickupInvalidSummary = t("formPickupDateInvalidSummary");
    const pickupInvalidSupport = t("formPickupDateInvalidSupport");

    if (!pickupDate) {
      dispatch({
        type: "SUBMIT_ERROR",
        payload: {
          error: pickupInvalidSummary,
          details: normalizeDetails([pickupInvalidSupport]),
        },
      });
      form.querySelector<HTMLInputElement>("#date")?.focus();
      return;
    }

    const minPickupDate = getPickupMinDate();
    if (pickupDate.getTime() < minPickupDate.getTime()) {
      const localizedMin = new Intl.DateTimeFormat(i18n.language, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(minPickupDate);

      dispatch({
        type: "SUBMIT_ERROR",
        payload: {
          error: pickupInvalidSummary,
          details: normalizeDetails([
            t("formPickupDatePastSupport", { minTime: localizedMin }),
          ]),
        },
      });
      form.querySelector<HTMLInputElement>("#date")?.focus();
      return;
    }

    const { success, data, error: networkError } = await submitForm(formData);

    if (success && data) {
        const payload = data as FormspreePayload;
        // Succès : extraction et normalisation du message de retour
        // On vérifie la présence d'un message spécifique ou on utilise le défaut.
        
        const successSummary =
        payload.message !== undefined
          ? (normalizeDetails([payload.message])[0] ?? fallbackSuccessSummary)
          : fallbackSuccessSummary;
        const successDetailList = normalizeDetails([fallbackSuccessSupport]);

        form.reset();
        dispatch({
            type: "SUBMIT_SUCCESS",
            payload: { message: successSummary, details: successDetailList },
        });

    } else {
        if (data) {
             const payload = data as FormspreePayload;
             const summary =
                payload.message !== undefined
                    ? (normalizeDetails([payload.message])[0] ?? fallbackSummary)
                    : fallbackSummary;
            const details = extractFormspreeDetails(payload);
            const detailList =
                details.length > 0 ? details : normalizeDetails([fallbackSupport]);

            dispatch({
                type: "SUBMIT_ERROR",
                payload: { error: summary, details: detailList },
            });
        } else {
            // Erreur réseau ou inconnue générique
             const detailList = networkError
                ? normalizeDetails([networkError, fallbackSupport])
                : normalizeDetails([fallbackSupport]);

             dispatch({
                 type: "SUBMIT_ERROR",
                 payload: { error: fallbackSummary, details: detailList },
             });
        }
    }
  }, [dispatch, refreshPickupMin, submitForm, t, i18n.language]);

  return {
    state,
    handleSubmit,
    refreshPickupMin,
  };
}
