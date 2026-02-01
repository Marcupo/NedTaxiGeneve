import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { usePriceSimulator } from "../../../src/hooks/usePriceSimulator";
import type { NominatimResult } from "../../../src/components/pricing/AddressAutocomplete";

// Mock react-i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, defaultValue?: string) => defaultValue || key,
  }),
}));

describe("usePriceSimulator", () => {
  it("should return initial state", () => {
    const { result } = renderHook(() => usePriceSimulator());
    
    expect(result.current.distanceKm).toBe(8);
    expect(result.current.isNightSundayHoliday).toBe(false);

    // 8km * 3.2 (T1) + 6.3 (Pickup) + waiting... approx calculation check
    // low/high should be numbers
    expect(typeof result.current.low).toBe("number");
    expect(typeof result.current.high).toBe("number");
    expect(result.current.reasons).toEqual([]);
    expect(result.current.isTariffII).toBe(false);
  });

  it("should update distance", () => {
    const { result } = renderHook(() => usePriceSimulator());

    act(() => {
      result.current.setDistanceKm(10);
    });

    expect(result.current.distanceKm).toBe(10);
  });

  it("should update distance with function", () => {
    const { result } = renderHook(() => usePriceSimulator());

    act(() => {
      result.current.setDistanceKm((prev) => prev + 2);
    });

    expect(result.current.distanceKm).toBe(10);
  });


  it("should trigger Tariff II for Night/Sunday", () => {
    const { result } = renderHook(() => usePriceSimulator());

    act(() => {
      result.current.setIsNightSundayHoliday(true);
    });

    expect(result.current.isNightSundayHoliday).toBe(true);
    expect(result.current.isTariffII).toBe(true);
    expect(result.current.reasons).toContain("sim_t2_reason_night");
  });

  it("should trigger Tariff II for 4+ people", () => {
    const { result } = renderHook(() => usePriceSimulator());

    act(() => {
      result.current.setIsFourOrMore(true);
    });

    expect(result.current.isFourOrMore).toBe(true);
    expect(result.current.isTariffII).toBe(true);
    expect(result.current.reasons).toContain("sim_t2_reason_4p");
  });




  it("should update bag counts", () => {
    const { result } = renderHook(() => usePriceSimulator());

    act(() => {
      result.current.setBags5to30(2);
      result.current.setBagsOver30(1);
    });

    expect(result.current.bags5to30).toBe(2);
    expect(result.current.bagsOver30).toBe(1);
  });
  
  it("should calculate higher price for longer distance", () => {
       const { result } = renderHook(() => usePriceSimulator());
       const initialLow = result.current.low;
       
       act(() => {
         result.current.setDistanceKm(20);
       });
       
       
       expect(result.current.low).toBeGreaterThan(initialLow);
  });

  // --- New Tests for Address / Calculation ---

  it("should update address state", () => {
    const { result } = renderHook(() => usePriceSimulator());

    act(() => {
      result.current.setPickupAddress("Gare Cornavin");
      result.current.setDropoffAddress("Aéroport Genève");
    });

    expect(result.current.pickupAddress).toBe("Gare Cornavin");
    expect(result.current.dropoffAddress).toBe("Aéroport Genève");
  });

  it("should calculate distance from addresses (mock fetch)", async () => {
    const { result } = renderHook(() => usePriceSimulator());

    // Mock OSRM only (1 call) - Coords are passed directly
    const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          code: "Ok",
          routes: [{ distance: 5500, duration: 600 }], // 5.5 km, 10 min
        }),
    });

    global.fetch = fetchMock;

    act(() => {
      // Simulate selection from Autocomplete
      result.current.setPickupLocation("Start", [6.14, 46.21]);
      result.current.setDropoffLocation("End", [6.10, 46.23]);
    });

    await act(async () => {
      await result.current.calculateDistance();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    // 5500m -> 5.5km
    expect(result.current.distanceKm).toBe(5.5);
    expect(result.current.addressError).toBeNull();
  });





  it("should NOT trigger outside tariff for Geneva center", () => {
    const { result } = renderHook(() => usePriceSimulator());
    
    const genevaItem: NominatimResult = {
        place_id: 1, lat: "0", lon: "0", display_name: "Genève",
        address: { city: "Genève", state: "Genève", country_code: "ch" }
    };

    act(() => {
        result.current.setPickupLocation("Genève", [1,1], genevaItem);
        result.current.setDropoffLocation("Genève", [2,2], genevaItem);
    });

    expect(result.current.isOutsideOrCeligny).toBe(false);
  });


  it.skip("should calculate lower price for faster avg speed (dynamic ratio)", async () => {
    const { result } = renderHook(() => usePriceSimulator());

    // Mock fetch for High Speed (Highway) vs Low Speed (City)
    const fetchMock = vi.fn();
    global.fetch = fetchMock;

    // SCENARIO 1: SLOW (City) -> 10km in 40min (15km/h)
    // Ratio should be high (~0.30)
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        code: "Ok",
        routes: [{ distance: 10000, duration: 2400 }],
      }),
    });

    await act(async () => {
        result.current.setPickupLocation("A", [1,1]);
        result.current.setDropoffLocation("B", [2,2]);
        await result.current.calculateDistance();
    });
    


    const slowPrice = result.current.low;

    // SCENARIO 2: FAST (Highway) 
    // New hook instance to ensure clean state and fresh mock usage
    const { result: resultFast } = renderHook(() => usePriceSimulator());
    
    fetchMock.mockReset();
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        code: "Ok",
        routes: [{ distance: 10000, duration: 360 }], 
      }),
    });

    await act(async () => {
         resultFast.current.setPickupLocation("A", [1,1]);
         resultFast.current.setDropoffLocation("B", [2,2]);
         await resultFast.current.calculateDistance();
    });

    const fastPrice = resultFast.current.low;

    // Faster trip -> Less wait time -> Cheaper
    expect(fastPrice).toBeLessThan(slowPrice);
  });


});


