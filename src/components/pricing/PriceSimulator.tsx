import React from "react";
import { useTranslation } from "react-i18next";
import { usePriceSimulator } from "../../hooks/usePriceSimulator";

import { AddressAutocomplete } from "./AddressAutocomplete";

const PriceSimulator: React.FC = () => {
  const { t } = useTranslation();

  const {
    distanceKm,
    // Distance gérée via hook, pas de setter UI exposé
    isNightSundayHoliday,
    setIsNightSundayHoliday,
    isFourOrMore,
    setIsFourOrMore,
    isOutsideOrCeligny,
    // Gestion automatique de la zone extérieure/Céligny
    bags5to30,
    setBags5to30,
    bagsOver30,
    setBagsOver30,
    isTariffII,
    low,
    high,
    reasons,
    // Exports pour la gestion des adresses
    pickupAddress,
    setPickupAddress,
    setPickupLocation,
    dropoffAddress,
    setDropoffAddress,
    setDropoffLocation,
    isCalculating,
    addressError,
    calculateDistance,
  } = usePriceSimulator();

  return (
    <section
      aria-labelledby="simTitle"
      className="mx-auto max-w-3xl rounded-2xl border border-gray-200 dark:border-zinc-700 bg-white/70 dark:bg-zinc-900/70 p-6 shadow-xs"
    >
      <div className="flex items-start justify-between">
        <h2 id="simTitle" className="text-xl font-bold">
          {t("sim_title")}
        </h2>
        <span className="text-xs text-gray-600 dark:text-neutral-200">
          {t("sim_caps_note")}
        </span>
      </div>

       {/* Champs d'adresse avec autocomplétion */}
       <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="relative">
            <AddressAutocomplete 
                id="sim_pickup"
                label={t("sim_pickup_label")}
                placeholder={t("sim_pickup_placeholder")}
                value={pickupAddress}
                onChange={setPickupAddress}
                onSelect={setPickupLocation}
            />
        </div>
        <div className="relative">
            <AddressAutocomplete 
                id="sim_dropoff"
                label={t("sim_dropoff_label")}
                placeholder={t("sim_dropoff_placeholder")}
                value={dropoffAddress}
                onChange={setDropoffAddress}
                onSelect={setDropoffLocation}
            />
        </div>
      </div>

      {addressError && (
        <div className="mt-2 text-sm text-red-600 dark:text-red-400">
          {addressError}
        </div>
      )}



      {/* Affichage de la distance (Lecture seule - Masqué par défaut) */}
      <div className="mt-6 hidden">
        <label className="block text-sm font-medium">
          {t("sim_distanceLabel")}
        </label>
        <div className="mt-2 flex items-center gap-3">
          <div className="w-36 rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm font-semibold dark:bg-zinc-800 dark:border-zinc-700">
            {distanceKm} km
          </div>
        </div>
      </div>

      {/* Indicateurs pour l'application du Tarif II */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <label
          htmlFor="sim_check_night_we_holiday"
          className="flex items-center gap-3 cursor-pointer"
        >
          <input
            id="sim_check_night_we_holiday"
            type="checkbox"
            checked={isNightSundayHoliday}
            onChange={(e) => {
              setIsNightSundayHoliday(e.target.checked);
            }}
            className="h-5 w-5 rounded border-gray-300 accent-sky-600 [color-scheme:light] dark:border-zinc-600 dark:bg-zinc-800 dark:accent-sky-500 dark:[color-scheme:dark]"
          />
          <span className="text-sm">{t("sim_check_night_we_holiday")}</span>
        </label>
        <label
          htmlFor="sim_check_4p"
          className="flex items-center gap-3 cursor-pointer"
        >
          <input
            id="sim_check_4p"
            type="checkbox"
            checked={isFourOrMore}
            onChange={(e) => {
              setIsFourOrMore(e.target.checked);
            }}
            className="h-5 w-5 rounded border-gray-300 accent-sky-600 [color-scheme:light] dark:border-zinc-600 dark:bg-zinc-800 dark:accent-sky-500 dark:[color-scheme:dark]"
          />
          <span className="text-sm">{t("sim_check_4p")}</span>
        </label>
        <label
          htmlFor="sim_check_outside"
          className="flex items-center gap-3 cursor-pointer hidden"
        >
          <input
            id="sim_check_outside"
            type="checkbox"
            checked={isOutsideOrCeligny}
            readOnly // Géré automatiquement par le hook
            className="h-5 w-5 rounded border-gray-300 accent-sky-600 [color-scheme:light] dark:border-zinc-600 dark:bg-zinc-800 dark:accent-sky-500 dark:[color-scheme:dark]"
          />
          <span className="text-sm">{t("sim_check_outside")}</span>
        </label>
      </div>

      {/* Alerte visuelle active si Tarif II */}
      {isTariffII && (
        <div className="mt-4 rounded-xl border border-amber-300 dark:border-amber-600 bg-amber-50 dark:bg-zinc-800 p-4">
          <p className="font-semibold">{t("sim_t2_badge")}</p>
          {reasons.length > 0 && (
            <ul className="mt-2 list-disc pl-5 text-sm">
              {reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          )}
          <p className="mt-2 text-xs opacity-80">{t("sim_t2_explain_short")}</p>
        </div>
      )}

      {/* Gestion des suppléments bagages */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="grid-cols-1">
          <label htmlFor="im_bags_5_30" className="block text-sm">
            {t("sim_bags_5_30")}
            <input
              id="im_bags_5_30"
              type="number"
              min={0}
              value={bags5to30}
              onChange={(e) => {
                setBags5to30(Math.max(0, Number(e.target.value)));
              }}
              className="block mt-1 w-14 rounded-md border border-gray-300 px-2 py-1 [color-scheme:light] dark:bg-zinc-800 dark:border-zinc-700 dark:[color-scheme:dark]"
            />
          </label>
        </div>
        <div className="grid-cols-1">
          <label htmlFor="sim_bags_gt_30" className="block text-sm">
            {t("sim_bags_gt_30")}
          </label>
          <input
            id="sim_bags_gt_30"
            type="number"
            min={0}
            value={bagsOver30}
            onChange={(e: React.ChangeEvent<HTMLInputElement>): void => {
              setBagsOver30(Math.max(0, Number(e.target.value)));
            }}
            className="block mt-1 w-14 rounded-md border border-gray-300 px-2 py-1 [color-scheme:light] dark:bg-zinc-800 dark:border-zinc-700 dark:[color-scheme:dark]"
          />
        </div>
      </div>

      {/* Bouton d'action principal */}
      <div className="mt-8 mb-4">
        <button
          onClick={() => {
            void calculateDistance();
          }}
          disabled={isCalculating}
          type="button"
          className="w-full rounded-md bg-blue-600 px-4 py-3 text-base font-semibold text-white hover:bg-blue-700 disabled:opacity-50 shadow-sm transition-colors"
        >
          {isCalculating ? t("sim_calculating") : t("sim_calculate_btn_price")}
        </button>
      </div>

      {/* Affichage du résultat de l'estimation */}
      <div className="mt-2 rounded-2xl bg-sky-50 dark:bg-sky-900/20 p-5">
        <h3 className="text-2xl font-extrabold">
          {t("sim_range", {
            min: low.toFixed(1).replace(".", ","),
            max: high.toFixed(1).replace(".", ","),
          })}
          <span className="text-base font-normal"> CHF</span>
        </h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-neutral-200">
          {t("sim_range_note")}
        </p>
      </div>

      {/* Informations complémentaires et Call-to-Action */}
      <div className="mt-6 space-y-2 text-sm">
        <details className="mt-2">
          <summary className="cursor-pointer font-medium">
            {t("sim_how_meter_title")}
          </summary>
          <div className="mt-2 space-y-1">
            <p>{t("sim_how_meter_1")}</p>
            <p>{t("sim_how_meter_2")}</p>
            <p className="opacity-80">{t("sim_how_meter_3")}</p>
          </div>
        </details>

        <details className="mt-2">
          <summary className="cursor-pointer font-medium">
            {t("sim_not_included_title")}
          </summary>
          <ul className="mt-2 list-disc pl-6">
            <li>{t("sim_not_included_peages")}</li>
            <li>{t("sim_not_included_parking")}</li>
          </ul>
        </details>

        <p className="pt-2 text-sm">{t("sim_contact_hint")}</p>
      </div>
    </section>
  );
};

export default PriceSimulator;
