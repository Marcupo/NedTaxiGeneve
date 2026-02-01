import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  padNumber,
  formatDateTimeLocal,
  getPickupMinDate,
  parsePickupDate,
  normalizeDetails,
  extractFormspreeDetails,
} from "@/utils/bookingUtils";

describe("ReserveForm Utils", () => {
  describe("padNumber", () => {
    it("should pad single digit numbers", () => {
      expect(padNumber(5)).toBe("05");
    });

    it("should not pad double digit numbers", () => {
      expect(padNumber(12)).toBe("12");
    });
  });

  describe("formatDateTimeLocal", () => {
    it("should format date correctly", () => {
      const date = new Date("2023-05-15T10:30:00");
      expect(formatDateTimeLocal(date)).toBe("2023-05-15T10:30");
    });
  });

  describe("getPickupMinDate", () => {
    beforeEach(() => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2023-01-01T10:00:00"));
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it("should return date 5 minutes in the future", () => {
      const minDate = getPickupMinDate();
      const now = new Date();
      // Difference should be exactly 5 minutes
      expect(minDate.getTime() - now.getTime()).toBe(5 * 60 * 1000);
    });
  });

  describe("parsePickupDate", () => {
    it("should return null for non-string values", () => {
      expect(parsePickupDate(null)).toBeNull();
    });

    it("should return null for invalid date strings", () => {
      expect(parsePickupDate("invalid-date")).toBeNull();
    });

    it("should return Date object for valid date string", () => {
      const dateStr = "2023-05-15T10:30";
      const result = parsePickupDate(dateStr);
      expect(result).toBeInstanceOf(Date);
      expect(result?.toISOString()).toContain("2023-05-15");
    });
  });

  describe("normalizeDetails", () => {
    it("should filter out empty or null values and trim strings", () => {
      const input = ["  valid  ", null, undefined, "", "  "];
      expect(normalizeDetails(input)).toEqual(["valid"]);
    });

    it("should remove duplicates", () => {
      const input = ["test", "test", "other"];
      expect(normalizeDetails(input)).toEqual(["test", "other"]);
    });
  });

  describe("extractFormspreeDetails", () => {
    it("should return empty array for invalid payload", () => {
      expect(extractFormspreeDetails(null)).toEqual([]);
      expect(extractFormspreeDetails({})).toEqual([]);
    });

    it("should extract message from simple payload", () => {
      const payload = { message: "Simple error" };
      expect(extractFormspreeDetails(payload)).toEqual(["Simple error"]);
    });

    it("should extract errors array", () => {
      const payload = {
        errors: [
          { field: "email", message: "Invalid email" },
          { message: "Generic error" },
        ],
      };
      expect(extractFormspreeDetails(payload)).toEqual([
        "Invalid email (email)",
        "Generic error",
      ]);
    });
  });
});
