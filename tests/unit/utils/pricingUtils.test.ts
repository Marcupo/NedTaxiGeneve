import { describe, it, expect } from 'vitest';
import { isAddressOutside } from '../../../src/utils/pricingUtils';
import type { NominatimResult } from '../../../src/components/pricing/AddressAutocomplete';

// Mock helpers
const createResult = (addressParts: any): NominatimResult => ({
    place_id: 123,
    lat: "0",
    lon: "0",
    display_name: "Mock",
    address: addressParts
});

describe('pricingUtils', () => {
    describe('isAddressOutside', () => {
        it('should return false for Geneva City (Inside)', () => {
            const item = createResult({
                city: "Genève",
                state: "Genève",
                country_code: "ch"
            });
            expect(isAddressOutside(item)).toBe(false);
        });

        it('should return true for Céligny (Outside)', () => {
            const item = createResult({
                village: "Céligny",
                state: "Genève",
                country_code: "ch"
            });
            expect(isAddressOutside(item)).toBe(true);
        });

        it('should return true for Nyon (Outside - Vaud)', () => {
            const item = createResult({
                city: "Nyon",
                state: "Vaud",
                country_code: "ch"
            });
            expect(isAddressOutside(item)).toBe(true);
        });

        it('should return true for Annemasse (Outside - France)', () => {
            const item = createResult({
                city: "Annemasse",
                state: "Auvergne-Rhône-Alpes",
                country_code: "fr"
            });
            expect(isAddressOutside(item)).toBe(true);
        });

        it('should return false for Bernex (Inside - Canton Geneva)', () => {
            const item = createResult({
                village: "Bernex",
                county: "Genève", // sometimes mapped here
                state: "Genève",
                country_code: "ch"
            });
            expect(isAddressOutside(item)).toBe(false);
        });

        it('should return false for Detailed Address with Geneva in County only', () => {
            // This is the key fix: logic must look at county
            const item = createResult({
                town: "Versoix", 
                county: "Genève", // The signal!
                state: "Genève",
                country_code: "ch"
            });
            expect(isAddressOutside(item)).toBe(false);
        });

        it('should return false for address with "Canton de Genève" in County', () => {
             const item = createResult({
                town: "Satigny",
                county: "Canton de Genève", 
                country_code: "ch"
            });
            expect(isAddressOutside(item)).toBe(false);
        });
        
        it('should return false if address object is empty/missing (safeguard)', () => {
            expect(isAddressOutside(undefined)).toBe(false);
        });
    });
});
