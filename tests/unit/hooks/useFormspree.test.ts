import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach, type Mock } from "vitest";
import { useFormspree } from "../../../src/hooks/useFormspree";

// Mock fetch global
const globalFetch = global.fetch;

// Helper to type the mock response
const createFetchResponse = (ok: boolean, data: unknown): Response => {
  return {
    ok,
    headers: {
      get: (key: string) => (key === "Content-Type" ? "application/json" : null),
    } as Headers,
    json: () => Promise.resolve(data),
  } as unknown as Response;
};

// Typed mock var
let mockFetch: Mock;


describe("useFormspree", () => {
  beforeEach(() => {
    mockFetch = vi.fn();
    global.fetch = mockFetch;
  });

  afterEach(() => {
    global.fetch = globalFetch;
    vi.clearAllMocks();
  });

  it("should initialize with default state", () => {
    const { result } = renderHook(() => useFormspree("https://formspree.io/f/test"));
    expect(result.current.state).toEqual({
      submitting: false,
      succeeded: false,
      errors: [],
      message: null,
    });
  });

  it("should handle successful submission", async () => {
    mockFetch.mockResolvedValue(
      createFetchResponse(true, { ok: true, message: "Success" }),
    );

    const { result } = renderHook(() => useFormspree("https://formspree.io/f/test"));
    const formData = new FormData();

    await act(async () => {
      await result.current.handleSubmit(formData);
    });

    expect(result.current.state).toEqual({
      submitting: false,
      succeeded: true,
      errors: [],
      message: "Success",
    });
  });

  it("should handle error response", async () => {
    mockFetch.mockResolvedValue(
      createFetchResponse(false, {
        ok: false,
        errors: [{ message: "Invalid email" }],
      }),
    );

    const { result } = renderHook(() => useFormspree("https://formspree.io/f/test"));
    const formData = new FormData();

    await act(async () => {
      await result.current.handleSubmit(formData);
    });

    expect(result.current.state.succeeded).toBe(false);
    expect(result.current.state.errors).toHaveLength(1);
    expect(result.current.state.errors[0]?.message).toBe("Invalid email");
  });

  it("should handle network error", async () => {
    mockFetch.mockRejectedValue(new Error("Network Error"));

    const { result } = renderHook(() => useFormspree("https://formspree.io/f/test"));
    const formData = new FormData();

    await act(async () => {
      await result.current.handleSubmit(formData);
    });

    expect(result.current.state.succeeded).toBe(false);
    expect(result.current.state.errors[0]?.message).toBe("Network Error");
  });
});
