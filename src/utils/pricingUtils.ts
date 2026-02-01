import type { NominatimResult } from "../components/pricing/AddressAutocomplete";

// Utilitaire de vérification de zone tarifaire (Hors Genève / Céligny)
export function isAddressOutside(item?: NominatimResult): boolean {
    if(!item?.address) return false;
    const { address } = item;
    
    // Exception spécifique pour Céligny (enclave genevoise considérée comme zone spéciale)
    if (address.village === "Céligny" || address.city === "Céligny" || address.town === "Céligny") {
        return true;
    }

    const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    // Détection du contexte "Genève" dans les champs administratifs (Canton/Comté)
    // Nominatim peut retourner "Canton de Genève" de manière variable.
    let isGeneva = false;

    if (address.state && normalize(address.state).includes("geneve")) {
        isGeneva = true;
    }
    if (address.county && normalize(address.county).includes("geneve")) {
        isGeneva = true;
    }

    // Si "Genève" est détecté, l'adresse est considérée INTRA-muros (sauf si Céligny, traité en amont).
    if (isGeneva) return false;
    
    // Si des données de localisation existent mais ne mentionnent pas Genève -> EXTRA-muros.
    if (address.state || address.county) {
        return true;
    }
    
    // Fallback : vérification basée sur le code pays (Hors CH -> EXTRA-muros)
    if(address.country_code && address.country_code.toLowerCase() !== "ch") {
        return true;
    }

    // Par défaut : en l'absence de données probantes, on présume INTRA-muros (comportement historique).
    return false;
}
