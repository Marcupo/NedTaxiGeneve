import { useMemo, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import type { NominatimResult } from "../components/pricing/AddressAutocomplete";

/**
 * Barème maximal Genève (RTVTC art. 32)
 * - Prise en charge: 6.30 CHF
 * - Km: Tarif I = 3.20 CHF ; Tarif II = 3.80 CHF
 * - Attente: 60 CHF / heure (≈ 1 CHF / min)
 */

const PICKUP = 6.3;
const PER_KM_T1 = 3.2;
const PER_KM_T2 = 3.8;
const WAIT_PER_MIN = 1; // 60 CHF/h

// Estimation interne du temps d'attente et des arrêts (masquée à l'utilisateur).
// Ajustement dynamique basé sur le contexte (trafic nuit/jour, zone rurale).
function estimateWaitMinutes(
  distanceKm: number,
  isT2: boolean,
  outsideOrCeligny: boolean,
  durationSeconds?: number | null,
): number {
  let stopRatio: number;
  let driveMinutes: number;

  if (durationSeconds) {
    // Si OSRM nous donne la durée, on l'utilise directement
    driveMinutes = durationSeconds / 60;
    
    // Calcul du ratio d'attente dynamique basé sur la vitesse moyenne
    // Vitesse (km/h) = distance (km) / (duration (s) / 3600)
    // Si OSRM renvoie 0 sec (trajet très court), on évite la division par zéro
    const safeDuration = Math.max(1, durationSeconds);
    const avgSpeedKmH = (distanceKm / safeDuration) * 3600;

    // Logique heuristique :
    // - Vitesse lente (< 25 km/h) => Beaucoup de feux/arrêts => Ratio élevé (~30%)
    // - Vitesse rapide (> 90 km/h) => Autoroute/Fluide => Ratio faible (~2-5%)
    // Formule lissée : 
    // Ratio part de 0.32 (à 0 km/h) et descend linéairement
    const dynamicRatio = 0.32 - (avgSpeedKmH / 120) * 0.30;
    
    // Bornes : min 2% (0.02), max 35% (0.35)
    stopRatio = Math.max(0.02, Math.min(0.35, dynamicRatio));

  } else {
    // Fallback: estimation basée sur la distance et une vitesse moyenne
    const avgSpeedKmH = isT2 ? 28 : 23; // nuit + we + férié souvent plus fluide
    driveMinutes = (Math.max(0, distanceKm) / Math.max(1, avgSpeedKmH)) * 60;
    stopRatio = outsideOrCeligny ? 0.1 : isT2 ? 0.15 : 0.28; // part du temps en "arrêts"
  }
  
  return driveMinutes * stopRatio;
}

function roundHalf(n: number): number {
  return Math.round(n * 2) / 2;
}

import { isAddressOutside } from "../utils/pricingUtils";

interface PriceState {
  distanceKm: number;
  durationSeconds: number | null;
  isNightSundayHoliday: boolean;
  isFourOrMore: boolean;
  isOutsideOrCeligny: boolean;
  bags5to30: number;
  bagsOver30: number;
  // États internes pour la détection automatique de zone
  pickupIsOutside: boolean;
  dropoffIsOutside: boolean;
}

type PriceAction =
  | { type: "SET_DISTANCE"; payload: number }
  | { type: "SET_DURATION"; payload: number | null }
  | { type: "SET_NIGHT_SUNDAY_HOLIDAY"; payload: boolean }
  | { type: "SET_FOUR_OR_MORE"; payload: boolean }
  | { type: "SET_OUTSIDE_OR_CELIGNY"; payload: boolean }
  | { type: "SET_BAGS_5_30"; payload: number }
  | { type: "SET_BAGS_OVER_30"; payload: number }
  | { type: "SET_PICKUP_OUTSIDE"; payload: boolean }
  | { type: "SET_DROPOFF_OUTSIDE"; payload: boolean };

const initialState: PriceState = {
  distanceKm: 8,
  durationSeconds: null,
  isNightSundayHoliday: false,
  isFourOrMore: false,
  isOutsideOrCeligny: false,
  bags5to30: 0,
  bagsOver30: 0,
  pickupIsOutside: false,
  dropoffIsOutside: false,
};

function priceReducer(state: PriceState, action: PriceAction): PriceState {
  switch (action.type) {
    case "SET_DISTANCE":
      return { ...state, distanceKm: action.payload, durationSeconds: null };
    case "SET_DURATION":
      return { ...state, durationSeconds: action.payload };
    case "SET_NIGHT_SUNDAY_HOLIDAY":
      return { ...state, isNightSundayHoliday: action.payload };
    case "SET_FOUR_OR_MORE":
      return { ...state, isFourOrMore: action.payload };
    case "SET_OUTSIDE_OR_CELIGNY":
      return { ...state, isOutsideOrCeligny: action.payload };
    case "SET_BAGS_5_30":
      return { ...state, bags5to30: action.payload };
    case "SET_BAGS_OVER_30":
      return { ...state, bagsOver30: action.payload };
    case "SET_PICKUP_OUTSIDE": {
      const newPickupOutside = action.payload;
      return { 
          ...state, 
          pickupIsOutside: newPickupOutside,
          isOutsideOrCeligny: newPickupOutside || state.dropoffIsOutside 
      };
    }
    case "SET_DROPOFF_OUTSIDE": {
      const newDropoffOutside = action.payload;
      return { 
          ...state, 
          dropoffIsOutside: newDropoffOutside,
          isOutsideOrCeligny: state.pickupIsOutside || newDropoffOutside 
      };
    }
    default:
      return state;
  }
}

export function usePriceSimulator(): {
  distanceKm: number;
  setDistanceKm: (val: number | ((prev: number) => number)) => void;
  isNightSundayHoliday: boolean;
  setIsNightSundayHoliday: (val: boolean | ((prev: boolean) => boolean)) => void;
  isFourOrMore: boolean;
  setIsFourOrMore: (val: boolean | ((prev: boolean) => boolean)) => void;
  isOutsideOrCeligny: boolean;
  setIsOutsideOrCeligny: (val: boolean | ((prev: boolean) => boolean)) => void;
  bags5to30: number;
  setBags5to30: (val: number | ((prev: number) => number)) => void;
  bagsOver30: number;
  setBagsOver30: (val: number | ((prev: number) => number)) => void;
  isTariffII: boolean;
  low: number;
  high: number;
  reasons: string[];
  // Extensions pour la gestion des adresses et du calcul d'itinéraire
  pickupAddress: string;
  setPickupAddress: (val: string) => void;
  setPickupLocation: (address: string, coords: [number, number], item?: NominatimResult) => void;
  dropoffAddress: string;
  setDropoffAddress: (val: string) => void;
  setDropoffLocation: (address: string, coords: [number, number], item?: NominatimResult) => void;
  isCalculating: boolean;
  addressError: string | null;
  calculateDistance: () => Promise<void>;
} {
  const { t } = useTranslation();

  const [state, dispatch] = useReducer(priceReducer, initialState);
  
  // État local pour les champs d'adresse
  const [pickupAddress, setPickupAddress] = useState("");
  const [dropoffAddress, setDropoffAddress] = useState("");
  const [pickupCoords, setPickupCoords] = useState<[number, number] | null>(null);
  const [dropoffCoords, setDropoffCoords] = useState<[number, number] | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [addressError, setAddressError] = useState<string | null>(null);



  const {
    distanceKm,
    durationSeconds,
    isNightSundayHoliday,
    isFourOrMore,
    isOutsideOrCeligny,
    bags5to30,
    bagsOver30,
  } = state;



  const isTariffII = useMemo(
    () => isNightSundayHoliday || isFourOrMore || isOutsideOrCeligny,
    [isNightSundayHoliday, isFourOrMore, isOutsideOrCeligny],
  );

  const { low, high, reasons } = useMemo(() => {
    const waitMinutes = estimateWaitMinutes(
      distanceKm,
      isTariffII,
      isOutsideOrCeligny,
      durationSeconds,
    );
    const waitCost = waitMinutes * WAIT_PER_MIN;

    const extras = bags5to30 * 1.5 + bagsOver30 * 3.0;

    const perKm = isTariffII ? PER_KM_T2 : PER_KM_T1;
    const central = PICKUP + distanceKm * perKm + waitCost + extras;

    const baseMargin = isTariffII ? 0.12 : 0.16;
    const contextBump = isOutsideOrCeligny ? 0.02 : 0;
    const margin = baseMargin + contextBump;

    const lowPrice = roundHalf(central * (1 - margin));
    const highPrice = roundHalf(central * (1 + margin));

    const activeReasons: string[] = [];
    if (isNightSundayHoliday) activeReasons.push(t("sim_t2_reason_night"));
    if (isFourOrMore) activeReasons.push(t("sim_t2_reason_4p"));
    if (isOutsideOrCeligny) activeReasons.push(t("sim_t2_reason_outside"));

    return { low: lowPrice, high: highPrice, reasons: activeReasons };
  }, [
    distanceKm,
    durationSeconds,
    isTariffII,
    isOutsideOrCeligny,
    bags5to30,
    bagsOver30,
    isNightSundayHoliday,
    isFourOrMore,
    t,
  ]);

  // Setters de compatibilité (historique)
  const setDistanceKm = (val: number | ((prev: number) => number)): void => {
      // Usage interne principalement, maintenu pour compatibilité avec le reducer.
     dispatch({
      type: "SET_DISTANCE",
      payload: typeof val === "function" ? val(state.distanceKm) : val,
    });
  };

  const setIsNightSundayHoliday = (
    val: boolean | ((prev: boolean) => boolean),
  ): void => {
    dispatch({
      type: "SET_NIGHT_SUNDAY_HOLIDAY",
      payload:
        typeof val === "function" ? val(state.isNightSundayHoliday) : val,
    });
  };

  const setIsFourOrMore = (val: boolean | ((prev: boolean) => boolean)): void => {
    dispatch({
      type: "SET_FOUR_OR_MORE",
      payload: typeof val === "function" ? val(state.isFourOrMore) : val,
    });
  };

  const setIsOutsideOrCeligny = (
    val: boolean | ((prev: boolean) => boolean),
  ): void => {
    dispatch({
      type: "SET_OUTSIDE_OR_CELIGNY",
      payload: typeof val === "function" ? val(state.isOutsideOrCeligny) : val,
    });
  };

  const setBags5to30 = (val: number | ((prev: number) => number)): void => {
    dispatch({
      type: "SET_BAGS_5_30",
      payload: typeof val === "function" ? val(state.bags5to30) : val,
    });
  };

  const setBagsOver30 = (val: number | ((prev: number) => number)): void => {
    dispatch({
      type: "SET_BAGS_OVER_30",
      payload: typeof val === "function" ? val(state.bagsOver30) : val,
    });
  };

  // --- Logique de Géocodage et de Routage (OSRM) ---

  interface OsrmResponse {
    code?: string;
    routes?: { distance: number; duration: number }[];
  }

  // Mises à jour atomiques des coordonnées et détection de zone
  const setPickupLocation = (address: string, coords: [number, number], item?: NominatimResult): void => {
      setPickupAddress(address);
      setPickupCoords(coords);
      const thisIsOutside = isAddressOutside(item);
      dispatch({ type: "SET_PICKUP_OUTSIDE", payload: thisIsOutside });
  };

  const setDropoffLocation = (address: string, coords: [number, number], item?: NominatimResult): void => {
      setDropoffAddress(address);
      setDropoffCoords(coords);
      const thisIsOutside = isAddressOutside(item);
      dispatch({ type: "SET_DROPOFF_OUTSIDE", payload: thisIsOutside });
  };


  const calculateDistance = async (): Promise<void> => {
    // Validation : les coordonnées sont requises pour un calcul précis.
    // Si l'utilisateur a saisi du texte sans sélectionner une suggestion, on rejette pour l'instant.
    
    if (!pickupCoords && !pickupAddress) {
        setAddressError(t("sim_address_missing_start", "Veuillez entrer une adresse de départ."));
        return;
    }
    if (!dropoffCoords && !dropoffAddress) {
        setAddressError(t("sim_address_missing_end", "Veuillez entrer une adresse de destination."));
        return;
    }
    
    setIsCalculating(true);
    setAddressError(null);

    try {
        // Fallback : tentative de géocodage simple si nécessaire (non implémenté pour stricte précision)
        // On suppose ici que l'autocomplétion est la source de vérité.
        
        const start = pickupCoords;
        const end = dropoffCoords;

        if(!start) throw new Error(t("sim_select_pickup", "Veuillez sélectionner une adresse de départ valide dans la liste."));
        if(!end) throw new Error(t("sim_select_dropoff", "Veuillez sélectionner une adresse de destination valide dans la liste."));

        // OSRM
      const osrmUrl = `https://osrm.ned-taxi-geneve.ch/route/v1/driving/${String(start[0])},${String(start[1])};${String(end[0])},${String(end[1])}?overview=false`;
      const res = await fetch(osrmUrl);
      if (!res.ok) throw new Error("Erreur service de routage.");
      
      const data = (await res.json()) as OsrmResponse;
      if (data.code !== "Ok" || !data.routes || data.routes.length === 0) {
          throw new Error("Impossible de calculer l'itinéraire.");
      }

      const route = data.routes[0];
      if (!route) throw new Error("Itinéraire vide.");

      const meters = route.distance;
      const km = meters / 1000;
      // Update distance (keep 1 decimal)
      setDistanceKm(Number(km.toFixed(1)));

      dispatch({ type: "SET_DURATION", payload: route.duration });

    } catch (err: unknown) {
      setAddressError(err instanceof Error ? err.message : "Erreur de calcul.");
    } finally {
      setIsCalculating(false);
    }
  };

  return {
    distanceKm,
    // Attention : setDistanceKm est exposé mais ne devrait pas être utilisé directement par l'UI
    // Conservé pour les tests ou logique interne.
    setDistanceKm, 
    isNightSundayHoliday,
    setIsNightSundayHoliday,
    isFourOrMore,
    setIsFourOrMore,
    isOutsideOrCeligny,
    setIsOutsideOrCeligny,
    bags5to30,
    setBags5to30,
    bagsOver30,
    setBagsOver30,
    isTariffII,
    low,
    high,
    reasons,
    // Exports de la nouvelle API d'adresse
    pickupAddress,
    setPickupAddress, // Setter texte simple (input)
    setPickupLocation, // Setter composite (texte + coords)
    dropoffAddress,
    setDropoffAddress, // Setter texte simple (input)
    setDropoffLocation, // Setter composite (texte + coords)
    isCalculating,
    addressError,
    calculateDistance,
  };
}
