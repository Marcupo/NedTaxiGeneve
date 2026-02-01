export interface DestinationPrice {
  lowPrice: string;
  highPrice: string;
}

export const defaultDestinationPrice: DestinationPrice = {
  lowPrice: "90.00",
  highPrice: "450.00",
};

export const destinationPrices: Record<string, DestinationPrice> = {
  "aire-la-ville": { lowPrice: "31.5", highPrice: "44" },
  "annecy": { lowPrice: "127.3", highPrice: "165.4" },
  "annemasse": { lowPrice: "38.00", highPrice: "50.50" },
  "avoriaz": { lowPrice: "249.2", highPrice: "321.4" },
  "chamonix": { lowPrice: "250.7", highPrice: "323" },
  "chevry": { lowPrice: "46.2", highPrice: "61.4" },
  "collonges": { lowPrice: "58.1", highPrice: "75.8" },
  "courchevel": { lowPrice: "486", highPrice: "624" },
  "crans-montana": { lowPrice: "495.6", highPrice: "636" },
  "crozet": { lowPrice: "56.4", highPrice: "73.8" },
  "dardagny": { lowPrice: "46.2", highPrice: "61.4" },
  "diablerets": { lowPrice: "362.7", highPrice: "466.6" },
  "evian-les-bains": { lowPrice: "153.2", highPrice: "198.4" },
  "farges": { lowPrice: "60.4", highPrice: "78.8" },
  "flaine": { lowPrice: "217.4", highPrice: "281" },
  "grenoble": { lowPrice: "452.1", highPrice: "580.6" },
  "gstaad": { lowPrice: "461.5", highPrice: "592.6" },
  "interlaken": { lowPrice: "618.3", highPrice: "792.6" },
  "la-plagne": { lowPrice: "508.4", highPrice: "652.8" },
  "la-plaine": { lowPrice: "37.5", highPrice: "50.6" },
  "lausanne": { lowPrice: "193.3", highPrice: "249.4" },
  "les-arcs": { lowPrice: "528.2", highPrice: "678.4" },
  "les-deux-alpes": { lowPrice: "574.9", highPrice: "737.8" },
  "les-gets": { lowPrice: "184.8", highPrice: "238.8" },
  "leysin": { lowPrice: "351.4", highPrice: "452" },
  "lyon": { lowPrice: "470.1", highPrice: "603.4" },
  "martigny": { lowPrice: "399.7", highPrice: "513.8" },
  "megeve": { lowPrice: "239.1", highPrice: "308.2" },
  "meribel": { lowPrice: "473.7", highPrice: "608.2" },
  "meyrin": { lowPrice: "22.2", highPrice: "31.4" },
  "morgins": { lowPrice: "271.50", highPrice: "360.00" },
  "morzine": { lowPrice: "208.7", highPrice: "269.8" },
  "nyon": { lowPrice: "74.8", highPrice: "97.6" },
  "ollon": { lowPrice: "334.3", highPrice: "430.6" },
  "peney": { lowPrice: "31.5", highPrice: "44" },
  "peron": { lowPrice: "43.5", highPrice: "58.2" },
  "pougny": { lowPrice: "50.1", highPrice: "66.2" },
  "prevessin-moens": { lowPrice: "32.6", highPrice: "45.4" },
  "russin": { lowPrice: "39.5", highPrice: "53" },
  "saas-fee": { lowPrice: "672.7", highPrice: "862.6" },
  "saint-genis-pouilly": { lowPrice: "39.5", highPrice: "53" },
  "saint-jean-de-gonville": { lowPrice: "51.1", highPrice: "67.4" },
  "samoens": { lowPrice: "194.2", highPrice: "251" },
  "sergy": { lowPrice: "43.5", highPrice: "58.2" },
  "thoiry": { lowPrice: "44.7", highPrice: "59.8" },
  "thonon-les-bains": { lowPrice: "119.3", highPrice: "154.6" },
  "tignes": { lowPrice: "563.8", highPrice: "723.6" },
  "torgon": { lowPrice: "349.3", highPrice: "449.6" },
  "val-d-isere": { lowPrice: "569.8", highPrice: "731.6" },
  "val-thorens": { lowPrice: "528.2", highPrice: "678.4" },
  "valmorel": { lowPrice: "453.7", highPrice: "582.6" },
  "verbier": { lowPrice: "430.7", highPrice: "553.4" },
  "vernier": { lowPrice: "22.2", highPrice: "31.4" },
  "yvoire": { lowPrice: "82.2", highPrice: "106.4" },
  "zermatt": { lowPrice: "672.7", highPrice: "862.6" },
  "zurich": { lowPrice: "810", highPrice: "1038" },
};

export function getDestinationPrice(slug: string): DestinationPrice {
  return destinationPrices[slug] ?? defaultDestinationPrice;
}
