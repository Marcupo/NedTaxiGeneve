import React from "react";
import { useTranslation } from "react-i18next";
import { useReserveForm } from "../../hooks/useReserveForm";
import {
  SELECTABLE_COUNTS,
  PICKUP_FIELD_NAME,
} from "../../utils/bookingUtils";

const ReserveForm: React.FC = () => {
  const { t } = useTranslation();
  const { state, handleSubmit, refreshPickupMin } = useReserveForm();

  return (
    <form
      id="reserveForm"
      className="max-w-4xl p-6 mx-auto mb-6 bg-white rounded-md shadow-md dark:bg-zinc-900"
      onSubmit={(e) => {
        void handleSubmit(e);
      }}
      aria-label={t("tripBook")}
    >
      <h2 className="text-lg font-semibold text-gray-700 capitalize dark:text-white">
        {t("tripBook")}
      </h2>
      <p className="mt-2 text-sm text-gray-700 dark:text-gray-400">
        {t("secureBookingMessage")}
      </p>

      <div className="grid grid-cols-1 gap-x-6 mt-4 sm:grid-cols-2">
        <div>
          <label htmlFor="prenom" className="text-gray-700 dark:text-gray-200">
            {t("firstName")}
          </label>
          <span className="text-red-500" aria-hidden="true">
            *
          </span>
          <input
            id="prenom"
            name="Prenom"
            type="text"
            placeholder="John"
            autoComplete="given-name"
            required
            aria-required="true"
            className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-zinc-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300/40 dark:focus:border-blue-300 focus:outline-none focus:ring"
          />
        </div>
        <div>
          <label htmlFor="nom" className="text-gray-700 dark:text-gray-200">
            {t("lastName")}
          </label>
          <span className="text-red-500" aria-hidden="true">
            *
          </span>
          <input
            id="nom"
            name="Nom"
            type="text"
            placeholder="Doe"
            autoComplete="family-name"
            required
            aria-required="true"
            className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-zinc-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300/40 dark:focus:border-blue-300 focus:outline-none focus:ring"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="email" className="text-gray-700 dark:text-gray-200">
          {t("emailAdrss")}
        </label>
        <span className="text-red-500" aria-hidden="true">
          *
        </span>
        <div className="relative flex items-center mt-2">
          <span className="absolute">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1"
              stroke="currentColor"
              className="w-6 h-6 mx-3 mt-2 text-gray-700 dark:text-gray-200"
              aria-hidden="true"
              focusable="false"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
              />
            </svg>
          </span>
          <input
            id="email"
            name="Email"
            type="email"
            placeholder="john@example.com"
            autoComplete="on"
            required
            aria-required="true"
            className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md pl-11 dark:bg-zinc-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300/40 dark:focus:border-blue-300 focus:outline-none focus:ring"
          />
        </div>
      </div>

      <div className="mt-4 relative">
        <label htmlFor="tel" className="text-gray-700 dark:text-gray-200">
          {t("phoneNumber")}
        </label>
        <span className="text-red-500" aria-hidden="true">
          *
        </span>
        <div className="relative flex items-center mt-2">
          <span className="absolute">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 256 256"
              strokeWidth="1"
              stroke="currentColor"
              className="w-6 h-6 ml-3 text-gray-700 dark:text-gray-200"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M48.2 9.5a22 22 0 0 1 3.1.1l1.1.2 1.4.2 1.2.3h.2l1 .4c.4 0 .8.2 1.1.3l.2.1.4.2c.3 0 .5.1.8.3l1 .4.3.2.4.2.7.3 1 .6.3.2.5.3.4.2 1.3 1h.1l.6.5.1.1a28 28 0 0 1 2 1.8l23 23 1.8 2 .1.1.5.6.1.2 1 1.2c0 .2 0 .3.2.4l.3.6.1.2.7 1 .2.7.3.4v.3l.6 1c0 .3.2.6.3.8v.4l.2.2.3 1 .3 1.1v.3l.4 1.1.2 1.4.2 1.1.1 1.5v1a29.9 29.9 0 0 1-.6 6.7l-.2.8-.5 1.7-.1.4-.1.3-.7 1.7v.3l-.2.3-1 1.8-.2.4a27.8 27.8 0 0 1-4.3 5.8L74.9 94.7a13.5 13.5 0 0 0 0 19l67 67.1a13.4 13.4 0 0 0 19.2 0l15.5-15.5a27.8 27.8 0 0 1 5.7-4.3l.4-.3 1.8-.8.4-.2.2-.1 1.7-.7h.3l.4-.2 1.8-.5.7-.2 1.6-.3 1-.1a29 29 0 0 1 6.6 0l1.1.1 1.4.2 1.2.3h.2l1 .4c.4 0 .8.2 1.1.3l.2.1.4.1.8.3 1 .5.3.1.4.3.6.3c.4.1.7.4 1 .6l.4.1.5.4.4.2 1.3 1h.1l.6.5h.1a28 28 0 0 1 2 2l23 22.8 1.8 2 .1.2.5.6v.2l1 1.2.3.4.3.5.1.3.6 1 .3.7.3.4v.3c.3.3.4.7.6 1 0 .3.2.5.3.8v.4l.2.2.3 1 .3 1.1.1.3.3 1.1.2 1.3.2 1.2a27.5 27.5 0 0 1-.5 9.2l-.2.8-.5 1.7-.1.4-.1.3-.7 1.7v.2l-.2.4-1 1.8-.2.4a27.8 27.8 0 0 1-4.3 5.7v.1h-.1a64.7 64.7 0 0 1-47.8 18.4c-36.5 0-78.4-22-118.2-62.1-40.3-40-62.4-82.3-62-119a64.4 64.4 0 0 1 18.3-46.8l.1-.1a27.8 27.8 0 0 1 5.8-4.4l.4-.3 1.8-.9.4-.1.2-.1 1.7-.7h.3l.4-.2 1.8-.5.7-.2a28.5 28.5 0 0 1 6-.6m0-8.5a40 40 0 0 0-7.8.9l-1 .2-2.3.6-.9.4-2.2.8-.8.4-2.3 1.1-.6.4-2.3 1.4-.4.3L25 9.3l-2.4 2.2C-9 41.7-11.9 111.8 66.3 189.5c46.4 46.6 90 64.4 124.1 64.4a72.8 72.8 0 0 0 56-23.3 36 36 0 0 0 1.8-2.4l.3-.3 1.4-2.4.4-.6 1.1-2.3.4-.7.8-2.3.4-1a37 37 0 0 0 1.4-15.1c0-.6 0-1-.2-1.6 0-.6-.2-1.1-.3-1.7 0-.6-.2-1-.4-1.6l-.4-1.7-.6-1.6-.6-1.5-.7-1.7-.7-1.4-1-1.7-.8-1.3-1.3-1.8-.8-1-2.3-2.6-23-23-2.6-2.3-1-.8-1.8-1.3-1.3-.8-1.7-1-1.4-.7-1.7-.7-1.5-.6-1.6-.6-1.7-.4-1.6-.4a35 35 0 0 0-1.7-.3l-1.5-.2a34.9 34.9 0 0 0-12 .6l-1 .2-2.3.6-1 .4-2.2.8-.7.4-2.3 1.1-.6.4-2.4 1.4-.3.3-2.4 1.8-2.4 2.2-15.5 15.5a5 5 0 0 1-7.2 0l-67-67a5 5 0 0 1 0-7.3l15.5-15.5a36 36 0 0 0 4-4.8l.2-.3 1.4-2.4.4-.6 1.1-2.3.4-.7.8-2.3.4-1a37 37 0 0 0 1.5-15.2l-.3-1.5c0-.6-.2-1.1-.3-1.7 0-.6-.2-1-.4-1.6l-.4-1.7-.6-1.6-.6-1.5-.7-1.7-.7-1.4-1-1.7-.8-1.3-1.3-1.8-.8-1-2.3-2.6-23-23-2.6-2.3-1-.8L68 7l-1.3-.8-1.7-1-1.4-.7-1.7-.7-1.5-.6-1.6-.6-1.7-.4-1.6-.4a35 35 0 0 0-1.7-.3l-1.5-.2a34.9 34.9 0 0 0-4.1-.3z" />
            </svg>
          </span>
          <input
            id="tel"
            name="tel"
            type="tel"
            pattern="^(?:\+[0-9]{1,4}[ .\-]?)?(?:\([0-9]{1,3}\)[ .\-]?)?([0-9]{1,4}[ .\-]?){1,5}$"
            title={t("inputPhoneTitle")}
            placeholder="+41 76 616 97 74"
            autoComplete="tel"
            required
            aria-required="true"
            className="block w-full px-4 py-2 pl-14 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-zinc-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300/40 dark:focus:border-blue-300 focus:outline-none focus:ring"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-6 mt-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="nbPerson"
            className="text-gray-700 dark:text-gray-200"
          >
            {t("nbPeople")}
          </label>
          <select
            id="nbPerson"
            name="Nombre de Personne"
            defaultValue="1"
            aria-label={t("nbPeople")}
            className="cursor-pointer block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-zinc-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300/40 dark:focus:border-blue-300 focus:outline-none focus:ring"
          >
            {SELECTABLE_COUNTS.map((val) => (
              <option key={val} value={val}>
                {val}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="nbBagage"
            className="text-gray-700 dark:text-gray-200"
          >
            {t("nbBagages")}
          </label>
          <select
            id="nbBagage"
            name="Nombre de bagages"
            aria-label={t("nbBagages")}
            className="cursor-pointer block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-zinc-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300/40 dark:focus:border-blue-300 focus:outline-none focus:ring"
          >
            {SELECTABLE_COUNTS.map((val) => (
              <option key={val} value={val}>
                {val}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="date" className="text-gray-700 dark:text-gray-200">
          {t("pickUpTime")}
        </label>
        <span className="text-red-500" aria-hidden="true">
          *
        </span>
        <input
          id="date"
          name={PICKUP_FIELD_NAME}
          required
          aria-required="true"
          type="datetime-local"
          min={state.pickupMin}
          onFocus={() => {
            refreshPickupMin();
          }}
          className="cursor-pointer text-center block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-zinc-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300/40 dark:focus:border-blue-300 focus:outline-none focus:ring"
        />
      </div>

      <div className="mt-4">
        <label htmlFor="addFirst" className="text-gray-700 dark:text-gray-200">
          {t("adrssPickUp")}
        </label>
        <span className="text-red-500" aria-hidden="true">
          *
        </span>
        <div className="relative flex items-center mt-2">
          <span className="absolute">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
              focusable="false"
              className="w-6 h-6 mx-3 mt-2 text-gray-700 dark:text-gray-200"
            >
              <path
                d="M4 21V18.5C4 15.4624 6.46243 13 9.5 13H13.5M8 21V18M16 6.5C16 8.70914 14.2091 10.5 12 10.5C9.79086 10.5 8 8.70914 8 6.5C8 4.29086 9.79086 2.5 12 2.5C14.2091 2.5 16 4.29086 16 6.5ZM22 15.5C22 17.9853 17.5 22 17.5 22C17.5 22 13 17.9853 13 15.5C13 13.0147 15.0147 11 17.5 11C19.9853 11 22 13.0147 22 15.5ZM19 15.5C19 16.3284 18.3284 17 17.5 17C16.6716 17 16 16.3284 16 15.5C16 14.6716 16.6716 14 17.5 14C18.3284 14 19 14.6716 19 15.5Z"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.4"
              />
            </svg>
          </span>
          <input
            id="addFirst"
            name="Addresse de prise en charge"
            type="text"
            required
            aria-required="true"
            placeholder={t("adrssPickUp")}
            className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md pl-11 dark:bg-zinc-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300/40 dark:focus:border-blue-300 focus:outline-none focus:ring"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="addArrive" className="text-gray-700 dark:text-gray-200">
          {t("adrssDest")}
        </label>
        <span className="text-red-500" aria-hidden="true">
          *
        </span>
        <div className="relative flex items-center mt-2">
          <span className="absolute">
            <svg
              fill="currentColor"
              viewBox="0 0 64 64"
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 mx-3 mt-2 text-gray-700 dark:text-gray-200"
              aria-hidden="true"
              focusable="false"
            >
              <polygon points="51 11 62 7 51 3 51 11"></polygon>
              <polygon points="48 3 48 22 42 22 42 31 56 31 56 22 50 22 50 3 48 3"></polygon>
              <path d="M32.64014,31.76807l6-5a.9996.9996,0,0,0,0-1.53614l-6-5-1.28028,1.53614L35.238,25H28a6,6,0,0,0,0,12H39a9,9,0,0,1,0,18H22v2H39a11,11,0,0,0,0-22H28a4,4,0,0,1,0-8h7.238l-3.87818,3.23193Z"></path>
              <path d="M5.355,39.22284a3.414,3.414,0,0,1,1-2.41419v24.5h4.5v-14h1v14h4.5v-24.5a6.25124,6.25124,0,0,1,1,3.41425v7.08575h3V37.80487a4.49619,4.49619,0,0,0-4.49622-4.49622h-1.8833a4.00006,4.00006,0,1,0-5.241,0H6.8512A4.49619,4.49619,0,0,0,2.355,37.80487v9.50378h3Z"></path>
            </svg>
          </span>
          <input
            id="addArrive"
            name="Destination"
            type="text"
            required
            aria-required="true"
            placeholder={t("adrssDest")}
            className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md pl-11 dark:bg-zinc-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300/40 dark:focus:border-blue-300 focus:outline-none focus:ring"
          />
        </div>
      </div>

      <div className="mt-4 flex items-center">
        <label htmlFor="return" className="text-gray-700 dark:text-gray-200">
          {t("returnToo")}
        </label>
        <input
          id="return"
          name="Avec retour"
          type="checkbox"
          className="ml-2 w-4 h-4 focus:border-blue-400 focus:ring-blue-300/40 dark:focus:border-blue-300 focus:outline-none focus:ring"
        />
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="text-gray-700 dark:text-gray-200">
          {t("additionalDetails")}
        </label>
        <textarea
          id="message"
          name="Message"
          placeholder={t("additionalDetailsPlaceholder")}
          rows={4}
          className="block w-full px-4 py-2 mt-2 bg-white border border-gray-200 rounded-md dark:bg-zinc-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300/40 dark:focus:border-blue-300 focus:outline-none focus:ring"
        ></textarea>
      </div>
      <div
        className="mt-4 flex items-start gap-3 rounded-md border border-blue-200 bg-blue-50 p-4 text-blue-900 dark:border-sky-700/40 dark:bg-sky-900/20 dark:text-sky-100"
        role="note"
        aria-label={t("airportNoteAria")}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mt-0.5 h-5 w-5 shrink-0"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M2 22h20" />
          <path d="M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z" />
        </svg>
        <div>
          <p className="font-medium">{t("airportNoteTitle")}</p>
          <p className="mt-1 text-sm">{t("airportNoteBody")}</p>
        </div>
      </div>
      <div className="mt-4">
        <button
          type="submit"
          className="mt-6 w-full px-4 py-2 tracking-wide text-white bg-blue-700 rounded-md hover:bg-blue-800 focus:outline-none focus:bg-blue-800"
          aria-label={t("submitReserve")}
        >
          🚖 {t("submitReserve")}
        </button>
        {state.successMessage && (
          <div
            className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-900/20 dark:text-emerald-100"
            role="status"
            aria-live="polite"
          >
            <p className="font-medium">{state.successMessage}</p>
            {state.successDetails.length > 0 && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
                {state.successDetails.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </div>
        )}
        {state.error && (
          <div
            className="mt-4 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-100"
            role="alert"
            aria-live="assertive"
          >
            <p className="font-medium">{state.error}</p>
            {state.errorDetails.length > 0 && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
                {state.errorDetails.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </div>
        )}
        <p className="mt-2 text-xs text-gray-600 dark:text-gray-400">
          {t("rgpdNotice")}
        </p>
      </div>
    </form>
  );
};

export default ReserveForm;
