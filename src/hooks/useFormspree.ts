import { useState, useCallback } from "react";

export interface FormspreeState {
  submitting: boolean;
  succeeded: boolean;
  errors: FormspreeError[];
  message: string | null;
}

export interface FormspreeError {
  code?: string;
  field?: string;
  message: string;
}

interface FormspreeResponse {
  ok?: boolean;
  next?: string;
  error?: string;
  errors?: FormspreeError[];
  message?: string;
}

export function useFormspree(formEndpoint: string): {
  state: FormspreeState;
  handleSubmit: (
    formData: FormData,
  ) => Promise<{ success: boolean; data?: FormspreeResponse; error?: string }>;
  reset: () => void;
} {
  const [state, setState] = useState<FormspreeState>({
    submitting: false,
    succeeded: false,
    errors: [],
    message: null,
  });

  const handleSubmit = useCallback(
    async (
      formData: FormData,
    ): Promise<{
      success: boolean;
      data?: FormspreeResponse;
      error?: string;
    }> => {
      setState((prev) => ({
        ...prev,
        submitting: true,
        errors: [],
        message: null,
      }));

      try {
        const response = await fetch(formEndpoint, {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        });

        const contentType = response.headers.get("Content-Type") ?? "";
        if (!contentType.includes("application/json")) {
          throw new Error(`Invalid response type: ${contentType}`);
        }

        const data = (await response.json()) as FormspreeResponse;

        if (response.ok) {
          setState({
            submitting: false,
            succeeded: true,
            errors: [],
            message: data.message ?? "Form submitted successfully",
          });
          return { success: true, data };
        } else {
          // Gestion spécifique de la structure d'erreur Formspree
          const errors = data.errors ?? [];
          if (data.error) {
            errors.push({ message: data.error });
          }
          if (errors.length === 0 && data.message) {
            errors.push({ message: data.message });
          }

          setState({
            submitting: false,
            succeeded: false,
            errors: errors,
            message: data.message ?? "Error submitting form",
          });
          return { success: false, data };
        }
      } catch (error) {
        const msg = error instanceof Error ? error.message : "Unknown error";
        setState({
          submitting: false,
          succeeded: false,
          errors: [{ message: msg }],
          message: "Network error",
        });
        return { success: false, error: msg };
      }
    },
    [formEndpoint]
  );

  const reset = useCallback((): void => {
     setState({
        submitting: false,
        succeeded: false,
        errors: [],
        message: null,
      });
  }, [])

  return { state, handleSubmit, reset };
}
