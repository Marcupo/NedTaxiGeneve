import React, { useState, useEffect, useRef } from "react";


export interface NominatimResult {
  place_id: number;
  lat: string;
  lon: string;
  display_name: string;
  address?: {
      village?: string;
      town?: string;
      city?: string;
      county?: string;
      state?: string;
      country?: string;
      country_code?: string;
      [key: string]: string | undefined;
  };
}

interface AddressAutocompleteProps {
  label: string;
  id?: string;
  placeholder?: string;
  value: string; // The current text
  onChange: (val: string) => void; // Standard text update
  onSelect: (val: string, coords: [number, number], item: NominatimResult) => void; // Selection with coords and full item
}

export const AddressAutocomplete: React.FC<AddressAutocompleteProps> = ({
  label,
  id,
  placeholder,
  value,
  onChange,
  onSelect,
}) => {
  // useTranslation supprimé pour éviter les dépendances circulaires ou inutiles ici.
  const [suggestions, setSuggestions] = useState<NominatimResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Gestion du débouncing pour limiter les appels API
  // Réinitialisation des suggestions si l'entrée est trop courte
  useEffect(() => {
    if (value.length < 3) {

      // eslint-disable-next-line
      setSuggestions((prev) => (prev.length > 0 ? [] : prev));
    }
  }, [value]);

  // Récupération asynchrone des suggestions via Nominatim
  useEffect(() => {
    if (value.length < 3) return;

    // Temporisation de 500ms avant déclenchement de la requête
    const timer = setTimeout(() => {
      fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          value
        )}&addressdetails=1&limit=5&countrycodes=CH,FR,IT,DE,MC,LU`
      )
        .then((res) => {
            if(!res.ok) throw new Error("Network response was not ok");
            return res.json();
        })
        .then((data: NominatimResult[]) => {
          setSuggestions(data);
          setIsOpen(true);
        })
        .catch(() => {
          setSuggestions([]);
        });
    }, 500);

    return () => { clearTimeout(timer); };
  }, [value]);

  // Gestion de la fermeture du menu au clic extérieur (Click Outside)
  useEffect(() => {
    function handleClickOutside(event: MouseEvent): void {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => { document.removeEventListener("mousedown", handleClickOutside); };
  }, []);

  const handleSelect = (item: NominatimResult): void => {
    // Propagation de la sélection vers le parent (texte + coordonnées)
    onSelect(item.display_name, [parseFloat(item.lon), parseFloat(item.lat)], item);
    setIsOpen(false);
  };

  const handleBlur = (e: React.FocusEvent): void => {
    // Si le nouveau focus n'est pas à l'intérieur du wrapper, on ferme le menu
    if (!wrapperRef.current?.contains(e.relatedTarget as Node)) {
      setIsOpen(false);
    }
  };

  return (
    <div className="relative" ref={wrapperRef} onBlur={handleBlur}>
      <label htmlFor={id} className="block text-sm font-medium mb-1">{label}</label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => { onChange(e.target.value); }}
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm [color-scheme:light] dark:bg-zinc-800 dark:border-zinc-700 dark:[color-scheme:dark]"
        placeholder={placeholder}
        // Activation automatique du menu au focus si des suggestions existent
        onFocus={() => {
            if(suggestions.length > 0) setIsOpen(true);
        }}
      />
      {isOpen && suggestions.length > 0 && (
        <ul className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5 focus:outline-hidden dark:bg-zinc-800 dark:ring-white/10">
          {suggestions.map((item) => (
            <li key={item.place_id}>
              <button
                type="button"
                className="w-full text-left px-4 py-2 text-sm hover:font-bold bg-white hover:bg-sky-50 dark:bg-zinc-800 dark:hover:bg-zinc-700 cursor-pointer"
                onClick={() => {
                  handleSelect(item);
                }}
              >
                {item.display_name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
